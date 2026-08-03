"use client";

import { useMemo, useState } from "react";
import { completeVisualGameAction, startVisualGameAction } from "@/app/lab/actions";
import type { PublicVisualLabGame } from "@/lib/labGames";

type Wallet = { credits: number; tokens: number };
type GameReview = { correct: boolean; label: string; correctAnswer: string; explanation: string };
type GameResult = { score: number; total: number; reward: number; review: GameReview[] };

export function VisualLabArcade({ games, initialWallet }: { games: PublicVisualLabGame[]; initialWallet: Wallet }) {
  const [wallet, setWallet] = useState(initialWallet);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [runId, setRunId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<GameResult | null>(null);

  const activeGame = useMemo(() => games.find((game) => game.key === activeKey) ?? null, [activeKey, games]);

  async function start(game: PublicVisualLabGame) {
    setBusy(true);
    setMessage("");
    setResult(null);
    const response = await startVisualGameAction(game.key);
    if (response.error || !response.runId) {
      setMessage(response.error ?? "The game could not begin.");
      setBusy(false);
      return;
    }

    setActiveKey(game.key);
    setRunId(response.runId);
    setAnswers(game.type === "sequence" ? game.cards.map((card) => card.id) : Array(game.cards.length).fill(""));
    if (response.wallet) setWallet(response.wallet);
    setBusy(false);
  }

  function placeCard(index: number, zoneId: string) {
    setAnswers((current) => {
      const next = [...current];
      next[index] = zoneId;
      return next;
    });
  }

  function moveCard(index: number, direction: -1 | 1) {
    setAnswers((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function scoreGame() {
    if (!activeGame || !runId) return;
    setBusy(true);
    setMessage("");
    const response = await completeVisualGameAction(activeGame.key, runId, answers);
    if (response.error || response.score === undefined || !response.review) {
      setMessage(response.error ?? "The game could not be scored.");
      setBusy(false);
      return;
    }

    setResult({
      score: response.score,
      total: response.total ?? answers.length,
      reward: response.reward ?? 0,
      review: response.review
    });
    if (response.wallet) setWallet(response.wallet);
    setRunId(null);
    setBusy(false);
  }

  function returnToArcade() {
    setActiveKey(null);
    setRunId(null);
    setAnswers([]);
    setResult(null);
    setMessage("");
  }

  if (activeGame && result) {
    return (
      <section className={`arcade-stage arcade-${activeGame.accent}`} aria-live="polite">
        <div className="arcade-stage-head">
          <div>
            <p className="eyebrow">Round complete</p>
            <h2>{activeGame.title}</h2>
          </div>
          <div className="arcade-score-orb"><strong>{result.score}/{result.total}</strong><span>+{result.reward} Credits</span></div>
        </div>
        <p className="arcade-result-copy">Your wallet has been updated. Review the cards, then choose another format or replay this one.</p>
        <div className="arcade-review-grid">
          {result.review.map((item) => (
            <article className={item.correct ? "arcade-review-correct" : "arcade-review-missed"} key={item.label}>
              <span>{item.correct ? "✓" : "↺"}</span>
              <div><strong>{item.label}</strong>{!item.correct && <small>Best placement: {item.correctAnswer}</small>}<p>{item.explanation}</p></div>
            </article>
          ))}
        </div>
        <div className="arcade-footer-actions">
          <button className="button" type="button" onClick={() => void start(activeGame)} disabled={busy || wallet.tokens < activeGame.tokenCost}>Replay for 1 Token</button>
          <button className="button button-outline" type="button" onClick={returnToArcade}>Choose another game</button>
          <div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} Credits</span><span className="wallet-chip">{wallet.tokens} Tokens</span></div>
        </div>
        {wallet.tokens < 1 && <p className="form-status">You are out of Tokens. Refill your wallet below to keep playing.</p>}
        {message && <p className="form-status" role="status">{message}</p>}
      </section>
    );
  }

  if (activeGame && runId) {
    const complete = activeGame.type === "sequence" || answers.every(Boolean);
    return (
      <section className={`arcade-stage arcade-${activeGame.accent}`}>
        <div className="arcade-stage-head">
          <div><p className="eyebrow">Lab Arcade</p><h2><span aria-hidden="true">{activeGame.symbol}</span> {activeGame.title}</h2><p>{activeGame.deck}</p></div>
          <div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} Credits</span><span className="wallet-chip">{wallet.tokens} Tokens</span></div>
        </div>

        {activeGame.type === "sort" ? (
          <div className="sort-game-board">
            <div className="sort-zones" aria-label="Game zones">
              {(activeGame.zones ?? []).map((zone) => (
                <div className="sort-zone-key" key={zone.id}><span>{zone.symbol}</span><strong>{zone.title}</strong><small>{zone.description}</small></div>
              ))}
            </div>
            <div className="sort-card-grid">
              {activeGame.cards.map((card, index) => (
                <article className={`visual-game-card ${answers[index] ? "placed" : ""}`} key={card.id}>
                  <div className="visual-card-symbol" aria-hidden="true">{card.symbol}</div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <div className="visual-zone-buttons" aria-label={`Place ${card.title}`}>
                    {(activeGame.zones ?? []).map((zone) => (
                      <button
                        type="button"
                        key={zone.id}
                        className={answers[index] === zone.id ? "selected" : ""}
                        onClick={() => placeCard(index, zone.id)}
                        aria-pressed={answers[index] === zone.id}
                      >
                        <span aria-hidden="true">{zone.symbol}</span>{zone.title}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="sequence-game-board">
            <div className="sequence-line" aria-hidden="true" />
            {answers.map((cardId, index) => {
              const card = activeGame.cards.find((item) => item.id === cardId)!;
              return (
                <article className="sequence-card" key={card.id}>
                  <div className="sequence-number">{index + 1}</div>
                  <div className="sequence-copy"><span className="visual-card-symbol" aria-hidden="true">{card.symbol}</span><h3>{card.title}</h3><p>{card.description}</p></div>
                  <div className="sequence-controls" aria-label={`Move ${card.title}`}>
                    <button type="button" onClick={() => moveCard(index, -1)} disabled={index === 0} aria-label={`Move ${card.title} earlier`}>↑</button>
                    <button type="button" onClick={() => moveCard(index, 1)} disabled={index === answers.length - 1} aria-label={`Move ${card.title} later`}>↓</button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="arcade-footer-actions">
          <button className="button button-outline" type="button" onClick={returnToArcade} disabled={busy}>Leave round</button>
          <button className="button" type="button" onClick={() => void scoreGame()} disabled={busy || !complete}>{busy ? "Scoring the board…" : "Lock in my board"}</button>
        </div>
        {message && <p className="form-status" role="status">{message}</p>}
      </section>
    );
  }

  return (
    <section className="lab-arcade-shell">
      <div className="arcade-intro">
        <div><p className="eyebrow">New · Lab Arcade</p><h2>Learn with your hands, not only your memory.</h2><p>Sort signals, build conversation pathways, and map boundaries through visual game boards. Each round costs 1 Token and awards 2–20 Credits.</p></div>
        <div className="challenge-wallet"><span className="wallet-chip">{wallet.credits} Credits</span><span className="wallet-chip">{wallet.tokens} Tokens</span></div>
      </div>
      <div className="arcade-game-grid">
        {games.map((game, index) => (
          <article className={`arcade-game-tile arcade-${game.accent}`} key={game.key}>
            <div className="arcade-tile-number">0{index + 1}</div>
            <div className="arcade-tile-symbol" aria-hidden="true">{game.symbol}</div>
            <p className="eyebrow">{game.type === "sort" ? "Visual sorting" : "Sequence puzzle"}</p>
            <h3>{game.title}</h3>
            <p>{game.deck}</p>
            <div className="arcade-tile-meta"><span>1 Token</span><span>Up to 20 Credits</span><span>{game.cards.length} cards</span></div>
            <button className="button" type="button" onClick={() => void start(game)} disabled={busy || wallet.tokens < game.tokenCost}>{busy ? "Opening Arcade…" : "Play this game"}</button>
          </article>
        ))}
      </div>
      {wallet.tokens < 1 && <p className="form-status">Your Token balance is empty. <a href="#wallet-store">Choose a wallet pack to continue.</a></p>}
      {message && <p className="form-status" role="status">{message}</p>}
    </section>
  );
}
