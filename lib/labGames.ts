export type VisualGameZone = {
  id: string;
  title: string;
  description: string;
  symbol: string;
};

export type VisualGameCard = {
  id: string;
  title: string;
  description: string;
  symbol: string;
  answer?: string;
  explanation: string;
};

export type VisualLabGame = {
  key: string;
  type: "sort" | "sequence";
  title: string;
  deck: string;
  symbol: string;
  accent: string;
  tokenCost: number;
  cards: VisualGameCard[];
  zones?: VisualGameZone[];
  answerOrder?: string[];
};

export type PublicVisualLabGame = Omit<VisualLabGame, "cards" | "answerOrder"> & {
  cards: Array<Omit<VisualGameCard, "answer" | "explanation">>;
};

const visualLabGames: VisualLabGame[] = [
  {
    key: "signal-garden",
    type: "sort",
    title: "Signal Garden",
    deck: "Sort changing body-language and communication signals into Clear, Check In, or Stop.",
    symbol: "✦",
    accent: "signal",
    tokenCost: 1,
    zones: [
      { id: "clear", title: "Clear", description: "Present-tense, freely expressed participation.", symbol: "●" },
      { id: "check", title: "Check In", description: "Pause, ask, and leave room for an honest answer.", symbol: "◐" },
      { id: "stop", title: "Stop", description: "Do not continue. Safety and agency come first.", symbol: "■" }
    ],
    cards: [
      {
        id: "enthusiastic-participation",
        title: "Active participation",
        description: "They are engaged, responsive, and freely initiating parts of the interaction.",
        symbol: "✧",
        answer: "clear",
        explanation: "Active, unpressured participation is a positive signal, while ongoing check-ins still remain welcome."
      },
      {
        id: "sudden-silence",
        title: "Sudden silence",
        description: "A previously talkative partner becomes quiet and physically still.",
        symbol: "◌",
        answer: "check",
        explanation: "A meaningful change in engagement calls for a pause and an unpressured check-in."
      },
      {
        id: "explicit-no",
        title: "An explicit no",
        description: "They clearly say they do not want to continue.",
        symbol: "×",
        answer: "stop",
        explanation: "A no is sufficient. Continuing or negotiating against it would disregard consent."
      },
      {
        id: "laughing-but-tense",
        title: "Laughing, but tense",
        description: "They laugh while pulling away and holding their body rigidly.",
        symbol: "≈",
        answer: "check",
        explanation: "Nervous laughter can coexist with discomfort. Pause and ask rather than guessing."
      },
      {
        id: "specific-request",
        title: "A specific request",
        description: "They clearly name what they want and ask whether you are comfortable too.",
        symbol: "+",
        answer: "clear",
        explanation: "Specific, reciprocal communication supports clarity and shared agency."
      },
      {
        id: "intoxicated-confusion",
        title: "Confused and impaired",
        description: "They appear significantly intoxicated and cannot follow the conversation.",
        symbol: "◇",
        answer: "stop",
        explanation: "A person who cannot understand or meaningfully choose cannot provide valid consent."
      },
      {
        id: "changed-boundary",
        title: "A changed boundary",
        description: "They say something that was okay earlier no longer feels okay.",
        symbol: "↺",
        answer: "stop",
        explanation: "Consent can be changed or withdrawn at any time, including after an activity begins."
      },
      {
        id: "uncertain-maybe",
        title: "An uncertain maybe",
        description: "They say, “I guess, maybe,” after being asked more than once.",
        symbol: "?",
        answer: "check",
        explanation: "Hesitation after repeated asking is not enthusiastic agreement. Remove pressure and pause."
      },
      {
        id: "mutual-check-in",
        title: "Mutual check-in",
        description: "Both people pause, confirm comfort, and freely choose to continue.",
        symbol: "∞",
        answer: "clear",
        explanation: "Reciprocal check-ins create clarity without treating consent as a one-time transaction."
      }
    ]
  },
  {
    key: "repair-relay",
    type: "sequence",
    title: "Repair Relay",
    deck: "Reorder five conversation cards into a constructive repair pathway after a hurtful misunderstanding.",
    symbol: "↝",
    accent: "repair",
    tokenCost: 1,
    answerOrder: ["regulate", "acknowledge", "listen", "change", "revisit"],
    cards: [
      {
        id: "change",
        title: "Name a concrete change",
        description: "Agree on one behavior that can reduce the chance of repeating the harm.",
        symbol: "4",
        explanation: "Repair becomes credible when accountability is connected to an observable change."
      },
      {
        id: "listen",
        title: "Listen for impact",
        description: "Let the other person describe the effect without debating every detail.",
        symbol: "3",
        explanation: "Listening for impact helps both people understand what actually needs repair."
      },
      {
        id: "revisit",
        title: "Revisit later",
        description: "Check whether the agreement helped and whether more care is needed.",
        symbol: "5",
        explanation: "Repair is often a process, not a single perfect conversation."
      },
      {
        id: "regulate",
        title: "Create enough calm",
        description: "Pause long enough for both people to participate without escalation.",
        symbol: "1",
        explanation: "Regulation creates the conditions for a conversation that is safer and more useful."
      },
      {
        id: "acknowledge",
        title: "Acknowledge the harm",
        description: "Recognize the impact before explaining intention or defending yourself.",
        symbol: "2",
        explanation: "Acknowledging impact prevents intention from being used to erase the other person’s experience."
      }
    ]
  },
  {
    key: "boundary-constellation",
    type: "sort",
    title: "Boundary Constellation",
    deck: "Map everyday behaviors into Ask First, Pause & Revisit, or Stop Now.",
    symbol: "✺",
    accent: "boundary",
    tokenCost: 1,
    zones: [
      { id: "ask", title: "Ask First", description: "Consent or preference should be established before acting.", symbol: "?" },
      { id: "pause", title: "Pause & Revisit", description: "Something changed; slow down and renegotiate.", symbol: "Ⅱ" },
      { id: "stop", title: "Stop Now", description: "The behavior violates a boundary or removes meaningful choice.", symbol: "■" }
    ],
    cards: [
      {
        id: "share-private-story",
        title: "Sharing a private story",
        description: "Telling friends an intimate detail your partner disclosed in confidence.",
        symbol: "◈",
        answer: "ask",
        explanation: "Privacy expectations should be clarified before sharing personal information with others."
      },
      {
        id: "remove-protection",
        title: "Changing agreed protection",
        description: "Removing or changing an agreed safety measure without the other person knowing.",
        symbol: "!",
        answer: "stop",
        explanation: "Changing a material condition without consent removes meaningful choice and is a serious violation."
      },
      {
        id: "new-public-affection",
        title: "New public affection",
        description: "Initiating a form of public affection you have not discussed before.",
        symbol: "♡",
        answer: "ask",
        explanation: "Preferences about public affection vary; asking first protects comfort and dignity."
      },
      {
        id: "pain-response-change",
        title: "A pain response changes",
        description: "A planned activity suddenly causes unexpected pain or distress.",
        symbol: "△",
        answer: "pause",
        explanation: "Unexpected pain or distress is a reason to pause, assess, and renegotiate rather than push through."
      },
      {
        id: "password-demand",
        title: "Demanding passwords",
        description: "Insisting on access to devices as proof of love or loyalty.",
        symbol: "⌁",
        answer: "stop",
        explanation: "Coercive monitoring undermines privacy and autonomy; trust cannot be forced through surveillance."
      },
      {
        id: "aftercare-needs-change",
        title: "Aftercare needs change",
        description: "Someone realizes the original plan is not meeting their emotional needs.",
        symbol: "↻",
        answer: "pause",
        explanation: "Needs can change after an intense experience. Revisit the plan without blame."
      },
      {
        id: "post-photo",
        title: "Posting a couple photo",
        description: "Sharing a personal image publicly when social-media preferences are unclear.",
        symbol: "▧",
        answer: "ask",
        explanation: "Public sharing affects both people, so consent should be established before posting."
      },
      {
        id: "threaten-breakup",
        title: "Threatening abandonment",
        description: "Using a breakup threat to pressure someone into an unwanted activity.",
        symbol: "⚑",
        answer: "stop",
        explanation: "Threats and emotional leverage undermine freely given consent."
      }
    ]
  }
];

export function getVisualLabGame(key: string) {
  return visualLabGames.find((game) => game.key === key);
}

export function getPublicVisualLabGames(): PublicVisualLabGame[] {
  return visualLabGames.map((game) => ({
    key: game.key,
    type: game.type,
    title: game.title,
    deck: game.deck,
    symbol: game.symbol,
    accent: game.accent,
    tokenCost: game.tokenCost,
    zones: game.zones,
    cards: game.cards.map(({ id, title, description, symbol }) => ({ id, title, description, symbol }))
  }));
}

export function evaluateVisualLabGame(game: VisualLabGame, answers: string[]) {
  if (game.type === "sequence") {
    const expected = game.answerOrder ?? [];
    const score = expected.reduce((total, id, index) => total + (answers[index] === id ? 1 : 0), 0);
    const review = expected.map((id, index) => {
      const card = game.cards.find((item) => item.id === id)!;
      return {
        correct: answers[index] === id,
        label: `Position ${index + 1}: ${card.title}`,
        correctAnswer: card.title,
        explanation: card.explanation
      };
    });
    return { score, total: expected.length, review };
  }

  const score = game.cards.reduce((total, card, index) => total + (answers[index] === card.answer ? 1 : 0), 0);
  const review = game.cards.map((card, index) => ({
    correct: answers[index] === card.answer,
    label: card.title,
    correctAnswer: game.zones?.find((zone) => zone.id === card.answer)?.title ?? "Review",
    explanation: card.explanation
  }));
  return { score, total: game.cards.length, review };
}

export function visualGameReward(score: number, total: number) {
  if (score === total) return 20;
  if (score >= Math.ceil(total * 0.8)) return 12;
  if (score >= Math.ceil(total * 0.6)) return 7;
  return 2;
}
