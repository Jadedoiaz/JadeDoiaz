"use server";

import { revalidatePath } from "next/cache";
import { consentCommunicationChallenge, rewardForScore, scoreChallenge } from "@/lib/challenges";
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
  if (!question || !/^[0-9a-f-]{36}$/i.test(runId)) return { error: "That hint is not available." };
  const admin = createAdminClient();
  const { error } = await admin.rpc("purchase_challenge_hint", { p_profile_id: user.id, p_run_id: runId });
  if (error) return { error: error.message };
  return { hint: question.hint, wallet: await walletFor(supabase, user.id) };
}

export async function completeChallengeAction(runId: string, answers: number[]) {
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Sign in to complete the challenge." };
  const questions = consentCommunicationChallenge.questions;
  if (!/^[0-9a-f-]{36}$/i.test(runId) || !Array.isArray(answers) || answers.length !== questions.length || answers.some((answer) => !Number.isInteger(answer))) {
    return { error: "The challenge answers are incomplete." };
  }
  const { data: run } = await supabase.from("challenge_runs").select("id,status").eq("id", runId).eq("profile_id", user.id).single();
  if (!run || run.status !== "STARTED") return { error: "This challenge is missing or already completed." };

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
