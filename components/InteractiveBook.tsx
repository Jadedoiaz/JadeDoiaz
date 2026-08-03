"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Side = {
  chapter: string;
  title: string;
  body: string;
  note?: string;
};

type Leaf = { front: Side; back: Side };

type Guide = {
  title?: string;
  subtitle?: string;
  description?: string;
  chapters?: Array<{ _key?: string; title?: string; bodyText?: string; reflectionPrompt?: string }>;
};

const fallbackSides: Side[] = [
  {
    chapter: "Opening",
    title: "The Architecture of Intimacy",
    body: "A practical field guide to agency, communication, trust, and the agreements that make closeness possible.",
    note: "Jade Doiaz · Educational Edition"
  },
  {
    chapter: "Orientation",
    title: "Begin with agency.",
    body: "Healthy intimacy starts with the continuing ability to choose. Agency includes the freedom to ask, decline, pause, renegotiate, and leave without retaliation.",
    note: "Principle 01 · Choice must remain available"
  },
  {
    chapter: "Chapter One",
    title: "Consent is a process, not a receipt.",
    body: "A single yes cannot carry every future moment. Consent is specific to what is happening now, informed by context, freely given, and open to revision.",
    note: "Reflection: What conditions make a choice feel genuinely free?"
  },
  {
    chapter: "Practice",
    title: "Use language that leaves room.",
    body: "Questions such as “How does this feel?” and “Would you like to continue?” invite information without demanding enthusiasm or certainty.",
    note: "Clear questions make honest answers easier"
  },
  {
    chapter: "Chapter Two",
    title: "Boundaries describe access.",
    body: "A boundary identifies what you will participate in, what you need to protect, and what action you will take when a limit is crossed. It is not a tool for controlling another person.",
    note: "Boundary = limit + communicated response"
  },
  {
    chapter: "Language",
    title: "Specificity reduces ambiguity.",
    body: "Name the behavior, context, duration, and check-in signal. Specific agreements are easier to remember, revise, and respect than broad promises built on assumptions.",
    note: "Precision can remain warm, playful, and humane"
  },
  {
    chapter: "Chapter Three",
    title: "Responsiveness creates closeness.",
    body: "People tend to feel safer disclosing needs when they experience the other person as attentive, understanding, and caring. Intimacy grows through how information is received, not disclosure alone.",
    note: "Listen for meaning before preparing a defense"
  },
  {
    chapter: "Repair",
    title: "Trust returns through evidence.",
    body: "An apology can begin repair, but changed behavior sustains it. A useful repair names the impact, accepts responsibility, makes a concrete adjustment, and respects the injured person’s pace.",
    note: "Repair is demonstrated, not declared"
  },
  {
    chapter: "Chapter Four",
    title: "Intensity is not the same as coercion.",
    body: "An experience may be emotionally or physically intense while remaining consensual. Coercion appears when choice is constrained through pressure, fear, deception, retaliation, isolation, or the inability to stop.",
    note: "The decisive question is whether agency remains real"
  },
  {
    chapter: "Closing Reflection",
    title: "Closeness without disappearance.",
    body: "The goal is not to become boundaryless. It is to remain fully present as yourself while making meaningful, informed room for another person.",
    note: "Knowledge · Agency · Connection"
  }
];

function pairSides(sides: Side[]): Leaf[] {
  const safeSides = sides.length >= 2 ? sides : fallbackSides;
  const leaves: Leaf[] = [];
  for (let index = 0; index < safeSides.length; index += 2) {
    leaves.push({
      front: safeSides[index],
      back: safeSides[index + 1] ?? {
        chapter: "Closing",
        title: "Continue the reflection.",
        body: "Return to the ideas that challenged an assumption, clarified a boundary, or gave you language for a conversation you need to have.",
        note: "The guide remains open for revision"
      }
    });
  }
  return leaves;
}

export function InteractiveBook({ guide }: { guide?: Guide | null }) {
  const sides = useMemo<Side[]>(() => {
    const chapters = guide?.chapters?.filter((chapter) => chapter.title && chapter.bodyText);
    if (!chapters?.length) return fallbackSides;
    return chapters.map((chapter, index) => ({
      chapter: index === 0 ? "Opening" : `Chapter ${index}`,
      title: chapter.title ?? "Untitled chapter",
      body: chapter.bodyText ?? "",
      note: chapter.reflectionPrompt
    }));
  }, [guide]);

  const leaves = useMemo(() => pairSides(sides), [sides]);
  const [flipped, setFlipped] = useState(0);
  const totalSides = leaves.length * 2;
  const currentSide = Math.min(flipped * 2 + 1, totalSides);

  useEffect(() => setFlipped(0), [leaves.length]);

  const next = useCallback(() => setFlipped((value) => Math.min(leaves.length, value + 1)), [leaves.length]);
  const previous = useCallback(() => setFlipped((value) => Math.max(0, value - 1)), []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "PageDown") next();
      if (event.key === "ArrowLeft" || event.key === "PageUp") previous();
      if (event.key === "Home") setFlipped(0);
      if (event.key === "End") setFlipped(leaves.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [leaves.length, next, previous]);

  const progress = useMemo(() => (flipped / leaves.length) * 100, [flipped, leaves.length]);
  const title = guide?.title ?? "The Architecture of Intimacy";

  return (
    <section className="simulator" aria-label="Interactive educational guide">
      <div className="book-toolbar">
        <div>
          <p className="kicker">Interactive educational edition</p>
          <h1>{title}</h1>
          {guide?.subtitle ? <p>{guide.subtitle}</p> : null}
        </div>
        <div className="book-status" aria-live="polite">
          <span>Leaf {Math.min(flipped + 1, leaves.length)} of {leaves.length}</span>
          <span>Reading side {currentSide} of {totalSides}</span>
        </div>
      </div>

      <div className="stage-wrap">
        <button type="button" className="page-zone zone-left" onClick={previous} disabled={flipped === 0} aria-label="Previous page" />
        <div className="book-stage">
          <div className="book-shadow" />
          <div className="book-base">
            <div className="book-left-fixed">
              <span className="fixed-number">JADE DOIAZ</span>
              <blockquote>“Education should make choice clearer, communication easier, and shame less useful.”</blockquote>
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
                    <div className="leaf-face leaf-front"><PageContent {...leaf.front} pageNumber={index * 2 + 1} /></div>
                    <div className="leaf-face leaf-back"><PageContent {...leaf.back} pageNumber={index * 2 + 2} /></div>
                  </article>
                );
              })}
            </div>
            <div className="book-spine" />
          </div>
        </div>
        <button type="button" className="page-zone zone-right" onClick={next} disabled={flipped === leaves.length} aria-label="Next page" />
      </div>

      <div className="book-controls">
        <button type="button" onClick={previous} disabled={flipped === 0}>← Previous</button>
        <div className="progress-track" aria-label={`${Math.round(progress)}% complete`}><span style={{ width: `${progress}%` }} /></div>
        <button type="button" onClick={next} disabled={flipped === leaves.length}>Next →</button>
      </div>
      <p className="keyboard-tip">Use ← → keys, click the page edges, or use the controls.</p>
    </section>
  );
}

function PageContent({ chapter, title, body, note, pageNumber }: Side & { pageNumber: number }) {
  return (
    <div className="page-content">
      <div className="page-topline"><span>{chapter}</span><span>{String(pageNumber).padStart(2, "0")}</span></div>
      <div className="page-body"><h2>{title}</h2><p>{body}</p></div>
      {note ? <div className="page-note"><span className="mini-mark">J</span><p>{note}</p></div> : null}
    </div>
  );
}
