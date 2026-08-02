"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Leaf = {
  front: { chapter: string; title: string; body: string; note?: string };
  back: { chapter: string; title: string; body: string; note?: string };
};

const leaves: Leaf[] = [
  {
    front: {
      chapter: "Opening",
      title: "The Architecture of Intimacy",
      body: "A field guide to agency, communication, trust, and the agreements that make closeness possible.",
      note: "Jade Doiaz · Educational Edition"
    },
    back: {
      chapter: "Orientation",
      title: "Begin with agency.",
      body: "Healthy intimacy starts with the continuing ability to choose. Agency includes the freedom to ask, decline, pause, renegotiate, and leave without retaliation.",
      note: "Principle 01"
    }
  },
  {
    front: {
      chapter: "Chapter One",
      title: "Consent is a process, not a receipt.",
      body: "A single yes cannot carry every future moment. Consent is specific, informed, voluntary, reversible, and responsive to context.",
      note: "Reflection: What conditions make a choice feel genuinely free?"
    },
    back: {
      chapter: "Practice",
      title: "Use language that leaves room.",
      body: "Try questions that welcome more than one answer: ‘How does this feel?’ ‘Would you like to continue?’ ‘What would make this more comfortable?’",
      note: "Language can create permission to be honest."
    }
  },
  {
    front: {
      chapter: "Chapter Two",
      title: "Boundaries describe access.",
      body: "A boundary is not a tool for controlling another person. It states what you will participate in, what you will protect, and what action you will take when a limit is crossed.",
      note: "Boundary = limit + communicated response"
    },
    back: {
      chapter: "Research Note",
      title: "Specificity reduces ambiguity.",
      body: "Clear agreements are easier to remember, revise, and respect. Name the behavior, the context, the duration, and the signal that means stop or check in.",
      note: "APA reference objects can render here from Sanity."
    }
  },
  {
    front: {
      chapter: "Chapter Three",
      title: "Trust grows through repair.",
      body: "Reliability matters, but rupture is inevitable. Trust deepens when people can acknowledge impact, regulate defensiveness, make amends, and change repeated behavior.",
      note: "Repair is demonstrated, not declared."
    },
    back: {
      chapter: "Closing",
      title: "Closeness without disappearance.",
      body: "The goal is not to become boundaryless. It is to remain fully present as yourself while making meaningful room for another person.",
      note: "Knowledge · Agency · Connection"
    }
  }
];

export function InteractiveBook() {
  const [flipped, setFlipped] = useState(0);
  const totalSides = leaves.length * 2;
  const currentSide = Math.min(flipped * 2 + 1, totalSides);

  const next = useCallback(() => setFlipped((value: number) => Math.min(leaves.length, value + 1)), []);
  const previous = useCallback(() => setFlipped((value: number) => Math.max(0, value - 1)), []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "PageDown") next();
      if (event.key === "ArrowLeft" || event.key === "PageUp") previous();
      if (event.key === "Home") setFlipped(0);
      if (event.key === "End") setFlipped(leaves.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous]);

  const progress = useMemo(() => (flipped / leaves.length) * 100, [flipped]);

  return (
    <section className="simulator" aria-label="Interactive digital book simulator">
      <div className="book-toolbar">
        <div>
          <p className="kicker">Interactive edition</p>
          <h1>The Architecture of Intimacy</h1>
        </div>
        <div className="book-status" aria-live="polite">
          <span>Leaf {Math.min(flipped + 1, leaves.length)} of {leaves.length}</span>
          <span>Reading side {currentSide} of {totalSides}</span>
        </div>
      </div>

      <div className="stage-wrap">
        <button
          type="button"
          className="page-zone zone-left"
          onClick={previous}
          disabled={flipped === 0}
          aria-label="Previous page"
        />
        <div className="book-stage">
          <div className="book-shadow" />
          <div className="book-base">
            <div className="book-left-fixed">
              <span className="fixed-number">JADE DOIAZ</span>
              <blockquote>
                “Education should make choice clearer, communication easier, and shame less useful.”
              </blockquote>
              <span className="fixed-footer">A living guide for thoughtful adults</span>
            </div>

            <div className="leaf-stack" role="group" aria-label="Book pages">
              {leaves.map((leaf, index) => {
                const isFlipped = index < flipped;
                return (
                  <article
                    className={`book-leaf ${isFlipped ? "is-flipped" : ""}`}
                    key={`${leaf.front.title}-${leaf.back.title}`}
                    style={{ zIndex: isFlipped ? index + 1 : leaves.length - index + 10 }}
                    aria-hidden={index !== flipped && index !== flipped - 1}
                  >
                    <div className="leaf-face leaf-front">
                      <PageContent {...leaf.front} pageNumber={index * 2 + 1} />
                    </div>
                    <div className="leaf-face leaf-back">
                      <PageContent {...leaf.back} pageNumber={index * 2 + 2} />
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="book-spine" />
          </div>
        </div>
        <button
          type="button"
          className="page-zone zone-right"
          onClick={next}
          disabled={flipped === leaves.length}
          aria-label="Next page"
        />
      </div>

      <div className="book-controls">
        <button type="button" onClick={previous} disabled={flipped === 0}>
          ← Previous
        </button>
        <div className="progress-track" aria-label={`${Math.round(progress)}% complete`}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <button type="button" onClick={next} disabled={flipped === leaves.length}>
          Next →
        </button>
      </div>
      <p className="keyboard-tip">Use ← → keys, click the page edges, or use the controls.</p>
    </section>
  );
}

function PageContent({
  chapter,
  title,
  body,
  note,
  pageNumber
}: {
  chapter: string;
  title: string;
  body: string;
  note?: string;
  pageNumber: number;
}) {
  return (
    <div className="page-content">
      <div className="page-topline">
        <span>{chapter}</span>
        <span>{String(pageNumber).padStart(2, "0")}</span>
      </div>
      <div className="page-body">
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="page-note">
        <span className="mini-mark">J</span>
        <p>{note}</p>
      </div>
    </div>
  );
}
