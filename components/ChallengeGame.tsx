"use client";

import { useRef, useState } from "react";
import { buyHintAction, completeChallengeAction, startChallengeAction } from "@/app/lab/actions";

type PublicQuestion = { prompt: string; options: string[] };
type Review = { correct: boolean; correctAnswer: string; explanation: string };
type Wallet = { credits: number; tokens: number };

function ProgressMeter({ current, total, detail }: { current: number; total: number; detail: string }) {
  const percentage = Math.min(100, Math.max(0, Math.round((current / total) * 100)));
  return (
    <div className="game-progress" aria-label={`Challenge progress: ${percentage}% complete`}>
      <div className="game-progress-copy"><span>Challenge progress</span><strong>{percentage}%</strong></div>
      <div className="game-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}><span style={{ width: `${percentage}%` }} /></div>
      <small>{detail}</small>
    </div>
  );
}

export function ChallengeGame({ title, deck, questions, initialWallet }: { title: string; deck: string; questions: PublicQuestion[]; initialWallet: Wallet }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [wallet, setWallet] = useState(initialWallet);
  const [runId, setRunId] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [hint, setHint] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number; reward: number; review: Review[] } | null>(null);

  function focusStage() {
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const stage = stageRef.current;
      if (!stage) return;
      const top = stage.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }));
  }

  async function start() {
    setBusy(true); setMessage(""); setResult(null);
    const response = await startChallengeAction();
    if (response.error || !response.runId) setMessage(response.error ?? "The challenge could not begin.");
    else {
      setRunId(response.runId);
      if (response.wallet) setWallet(response.wallet);
      setCurrent(0); setAnswers([]); setSelected(null); setHint("");
    }
    setBusy(false);
    focusStage();
  }

  async function unlockHint() {
    if (!runId) return;
    setBusy(true); setMessage("");
    const response = await buyHintAction(runId, current);
    if (response.error) setMessage(response.error);
    else {
      setHint(response.hint ?? "");
      if (response.wallet) setWallet(response.wallet);
    }
    setBusy(false);
    focusStage();
  }

  async function next() {
    if (selected === null || !runId) return;
    const nextAnswers = [...answers];
    nextAnswers[current] = selected;
    if (current < questions.length - 1) {
      setAnswers(nextAnswers); setCurrent((value) => value + 1); setSelected(null); setHint(""); setMessage("");
      focusStage();
      return;
    }
    setBusy(true); setMessage("");
    const response = await completeChallengeAction(runId, nextAnswers);
    if (response.error || response.score === undefined || !response.review) setMessage(response.error ?? "The round could not be scored.");
    else {
      setResult({ score: response.score, total: response.total ?? questions.length, reward: response.reward ?? 0, review: response.review });
      if (response.wallet) setWallet(response.wallet);
      setRunId(null);
    }
    setBusy(false);
    focusStage();
  }

  if (result) {
    return (
      <div ref={stageRef} className="challenge-board" tabIndex={-1}>
        <ProgressMeter current={questions.length} total={questions.length} detail="Round scored and complete" />
        <div className="challenge-scoreline"><div><p className="eyebrow">Round complete</p><h2>{result.score} of {result.total} correct</h2></div><div className="wallet-chip">+{result.reward} credits</div></div>
        <p>You earned a completion reward. Review the reasoning below, then return for another randomized challenge collection as the Lab expands.</p>
        <div className="challenge-review">{result.review.map((item, index) => <article className={item.correct ? "correct" : "incorrect"} key={index}><strong>{item.correct ? "Correct" : `Best answer: ${item.correctAnswer}`}</strong><p>{item.explanation}</p></article>)}</div>
        <div className="challenge-actions"><button className="button" type="button" onClick={start} disabled={busy || wallet.tokens < 1}>Play another round</button><div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} credits</span><span className="wallet-chip">{wallet.tokens} tokens</span></div></div>
        {message && <p className="form-status" role="status">{message}</p>}
      </div>
    );
  }

  if (!runId) {
    return (
      <div ref={stageRef} className="challenge-board" tabIndex={-1}>
        <div className="challenge-topline"><div><p className="eyebrow">Featured challenge</p><h2>{title}</h2></div><div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} credits</span><span className="wallet-chip">{wallet.tokens} tokens</span></div></div>
        <p>{deck}</p>
        <ul><li>Five scenario questions</li><li>1 token per round</li><li>3 credits for an optional scholar hint</li><li>Earn 3–25 credits based on your score</li></ul>
        <button className="button" type="button" onClick={start} disabled={busy || wallet.tokens < 1}>{busy ? "Preparing challenge…" : "Begin for 1 token"}</button>
        {wallet.tokens < 1 && <p>Purchase a token pack below to continue playing.</p>}
        {message && <p className="form-status" role="status">{message}</p>}
      </div>
    );
  }

  const question = questions[current];
  return (
    <div ref={stageRef} className="challenge-board" tabIndex={-1}>
      <ProgressMeter current={current + 1} total={questions.length} detail={`Question ${current + 1} of ${questions.length}`} />
      <div className="challenge-topline"><p className="eyebrow">Question {current + 1} of {questions.length}</p><div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} credits</span><span className="wallet-chip">{wallet.tokens} tokens</span></div></div>
      <h2 className="challenge-question">{question.prompt}</h2>
      <div className="challenge-options">{question.options.map((option, index) => <button key={option} type="button" className={`challenge-option ${selected === index ? "selected" : ""}`} onClick={() => setSelected(index)} disabled={busy}>{option}</button>)}</div>
      {hint && <p className="challenge-hint"><strong>Scholar hint:</strong> {hint}</p>}
      <div className="challenge-actions"><button className="button button-outline" type="button" onClick={unlockHint} disabled={busy || Boolean(hint) || wallet.credits < 3}>{hint ? "Hint unlocked" : "Unlock hint · 3 credits"}</button><button className="button" type="button" onClick={next} disabled={busy || selected === null}>{busy ? "Scoring…" : current === questions.length - 1 ? "Complete round" : "Next question"}</button></div>
      {message && <p className="form-status" role="status">{message}</p>}
    </div>
  );
}
