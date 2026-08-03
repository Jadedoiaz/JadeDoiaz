"use client";

import Link from "next/link";
import { useState } from "react";

type PreviewQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export function LabPreviewGame({ questions }: { questions: PreviewQuestion[] }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);

  const question = questions[current];

  function revealAnswer() {
    if (selected === null || revealed) return;
    if (selected === question.answer) setScore((value) => value + 1);
    setRevealed(true);
  }

  function nextQuestion() {
    if (current >= questions.length - 1) {
      setComplete(true);
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
    setRevealed(false);
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore(0);
    setComplete(false);
  }

  if (complete) {
    return (
      <div className="challenge-board">
        <p className="eyebrow">Guest preview complete</p>
        <h2>{score} of {questions.length} strong choices</h2>
        <p>The member Lab expands this into full five-question rounds, scholar hints, scoring history, Credits, Tokens, and new scenario collections.</p>
        <div className="challenge-actions">
          <button className="button button-outline" type="button" onClick={restart}>Replay preview</button>
          <Link className="button" href="/join-vibe">Join Vibe</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="challenge-board">
      <div className="challenge-topline">
        <div>
          <p className="eyebrow">Playable guest preview</p>
          <h2>Consent &amp; Communication</h2>
        </div>
        <span className="wallet-chip">Question {current + 1}/{questions.length}</span>
      </div>
      <h3 className="challenge-question">{question.prompt}</h3>
      <div className="challenge-options">
        {question.options.map((option, index) => {
          const isCorrect = revealed && index === question.answer;
          const isIncorrect = revealed && selected === index && index !== question.answer;
          return (
            <button
              key={option}
              type="button"
              className={`challenge-option ${selected === index ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isIncorrect ? "incorrect" : ""}`}
              onClick={() => !revealed && setSelected(index)}
              disabled={revealed}
            >
              {option}
            </button>
          );
        })}
      </div>
      {revealed ? (
        <div className="challenge-hint" role="status">
          <strong>{selected === question.answer ? "Strong choice." : "Consider the stronger response."}</strong> {question.explanation}
        </div>
      ) : null}
      <div className="challenge-actions">
        {!revealed ? (
          <button className="button" type="button" onClick={revealAnswer} disabled={selected === null}>Check my answer</button>
        ) : (
          <button className="button" type="button" onClick={nextQuestion}>{current === questions.length - 1 ? "See preview result" : "Next scenario"}</button>
        )}
        <Link className="text-link" href="/membership">See membership details →</Link>
      </div>
    </div>
  );
}
