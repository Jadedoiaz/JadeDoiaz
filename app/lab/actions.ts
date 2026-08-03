"use server";

import { revalidatePath } from "next/cache";
import { consentCommunicationChallenge, rewardForScore, scoreChallenge } from "@/lib/challenges";
import { evaluateVisualLabGame, getVisualLabGame, visualGameReward } from "@/lib/labGames";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

async function currentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user };
}

async function walletFor(supabase: Awaited<ReturnType<typeof createClient>>, profileId: string) {
  const { data } = await supabase.from("wallets").select("credit_balance,token_balance").eq("profile_id", profileId).single();
  return { credits: data?.credit_balance ?? 0, tokens: data?.token_balance ?? 0 };
}

function validRunId(value: string) {
  return /^[0-9a-f-]{36}$/i.test(value);
}

export async function startChallengeAction() {
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to begin a challenge." };
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("start_challenge", { p_profile_id: user.id, p_challenge_key: consentCommunicationChallenge.key });
  if (error || typeof data !== "string") return { error: error?.message ?? "The challenge could not be started." };
  return { runId: data, wallet: await walletFor(supabase, user.id) };
}

export async function buyHintAction(runId: string, questionIndex: number) {
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to unlock a hint." };
  const question = consentCommunicationChallenge.questions[questionIndex];
  if (!question || !validRunId(runId)) return { error: "That hint is not available." };
  const admin = createAdminClient();
  const { error } = await admin.rpc("purchase_challenge_hint", { p_profile_id: user.id, p_run_id: runId });
  if (error) return { error: error.message };
  return { hint: question.hint, wallet: await walletFor(supabase, user.id) };
}

export async function completeChallengeAction(runId: string, answers: number[]) {
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to complete the challenge." };
  const questions = consentCommunicationChallenge.questions;
  if (!validRunId(runId) || !Array.isArray(answers) || answers.length !== questions.length || answers.some((answer) => !Number.isInteger(answer))) {
    return { error: "The challenge answers are incomplete." };
  }
  const { data: run } = await supabase.from("challenge_runs").select("id,status,challenge_key").eq("id", runId).eq("profile_id", user.id).single();
  if (!run || run.status !== "STARTED" || run.challenge_key !== consentCommunicationChallenge.key) return { error: "This challenge is missing or already completed." };

  const score = scoreChallenge(answers);
  const reward = rewardForScore(score, questions.length);
  const admin = createAdminClient();
  const { error } = await admin.rpc("complete_challenge_run", {
    p_run_id: runId,
    p_profile_id: user.id,
    p_score: score,
    p_total: questions.length,
    p_reward: reward
  });
  if (error) return { error: error.message };

  revalidatePath("/lab");
  revalidatePath("/account");
  return {
    score,
    total: questions.length,
    reward,
    wallet: await walletFor(supabase, user.id),
    review: questions.map((question, index) => ({
      correct: answers[index] === question.answer,
      correctAnswer: question.options[question.answer],
      explanation: question.explanation
    }))
  };
}

export async function startVisualGameAction(gameKey: string) {
  const game = getVisualLabGame(gameKey);
  if (!game) return { error: "That Lab game is not available." };
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to enter the Lab Arcade." };

  const admin = createAdminClient();
  const { data, error } = await admin.rpc("start_challenge", {
    p_profile_id: user.id,
    p_challenge_key: game.key
  });
  if (error || typeof data !== "string") return { error: error?.message ?? "The game could not be started." };
  return { runId: data, wallet: await walletFor(supabase, user.id) };
}

export async function completeVisualGameAction(gameKey: string, runId: string, answers: string[]) {
  const game = getVisualLabGame(gameKey);
  if (!game) return { error: "That Lab game is not available." };
  if (!validRunId(runId) || !Array.isArray(answers) || answers.some((answer) => typeof answer !== "string")) {
    return { error: "The game board is incomplete." };
  }

  const expectedLength = game.type === "sequence" ? (game.answerOrder?.length ?? 0) : game.cards.length;
  if (answers.length !== expectedLength || answers.some((answer) => !answer)) return { error: "Complete every card before scoring the game." };

  if (game.type === "sequence") {
    const validIds = new Set(game.cards.map((card) => card.id));
    if (new Set(answers).size !== answers.length || answers.some((answer) => !validIds.has(answer))) return { error: "The sequence contains an invalid card." };
  } else {
    const validZones = new Set((game.zones ?? []).map((zone) => zone.id));
    if (answers.some((answer) => !validZones.has(answer))) return { error: "One of the cards is outside the game board." };
  }

  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to complete the Lab game." };
  const { data: run } = await supabase
    .from("challenge_runs")
    .select("id,status,challenge_key")
    .eq("id", runId)
    .eq("profile_id", user.id)
    .single();
  if (!run || run.status !== "STARTED" || run.challenge_key !== game.key) return { error: "This game is missing or already completed." };

  const evaluation = evaluateVisualLabGame(game, answers);
  const reward = visualGameReward(evaluation.score, evaluation.total);
  const admin = createAdminClient();
  const { error } = await admin.rpc("complete_challenge_run", {
    p_run_id: runId,
    p_profile_id: user.id,
    p_score: evaluation.score,
    p_total: evaluation.total,
    p_reward: reward
  });
  if (error) return { error: error.message };

  revalidatePath("/lab");
  revalidatePath("/account");
  return {
    score: evaluation.score,
    total: evaluation.total,
    reward,
    review: evaluation.review,
    wallet: await walletFor(supabase, user.id)
  };
}
