export type ChallengeQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  hint: string;
  explanation: string;
};

export const consentCommunicationChallenge = {
  key: "consent-communication-foundations",
  title: "Consent & Communication: Reading the Moment",
  deck: "Five evidence-informed scenarios about agency, boundaries, repair, and ethical power.",
  questions: [
    {
      prompt: "A partner who was enthusiastic becomes unusually quiet and stops actively participating. What is the strongest response?",
      options: ["Continue because they agreed earlier", "Pause and check in without pressuring them", "Ask them to explain after everything is over", "Assume quietness means comfort"],
      answer: 1,
      hint: "Look for the response that protects present-tense agency rather than relying on earlier agreement.",
      explanation: "Consent is ongoing. A meaningful change in engagement is a reason to pause, check in, and make room for an unpressured answer."
    },
    {
      prompt: "Someone changes a boundary after an activity has already begun. Which principle applies?",
      options: ["The original agreement must be completed", "A boundary only counts when written down", "Consent can be revised or withdrawn at any time", "The more experienced person decides"],
      answer: 2,
      hint: "A valid agreement does not remove anyone’s ability to change their mind.",
      explanation: "Consent remains revocable. Ethical interaction responds to the new boundary immediately rather than treating prior permission as permanent."
    },
    {
      prompt: "What makes an aftercare plan most useful?",
      options: ["It is negotiated before it may be needed and revisited afterward", "It is identical for every person", "It is only discussed after a problem", "It is controlled by the person with more authority"],
      answer: 0,
      hint: "The best plan is proactive and adaptable, not assumed.",
      explanation: "Discussing needs beforehand creates shared expectations, while revisiting the plan afterward respects that real needs may differ from predictions."
    },
    {
      prompt: "Which feature best distinguishes ethical power exchange from coercion?",
      options: ["A dramatic aesthetic", "One person never questioning the other", "Explicit negotiation, ongoing consent, and a real ability to stop", "Keeping the arrangement secret"],
      answer: 2,
      hint: "Focus on whether power is accountable to the continuing agency of everyone involved.",
      explanation: "Ethical power exchange is structured by negotiation and continuing consent. The ability to pause, stop, or renegotiate must be genuine."
    },
    {
      prompt: "After a difficult misunderstanding, which repair attempt is most constructive?",
      options: ["Proving who remembers the event correctly", "Avoiding the topic permanently", "Acknowledging impact, listening, and agreeing on a concrete change", "Demanding immediate forgiveness"],
      answer: 2,
      hint: "Repair centers impact and future behavior rather than winning the argument.",
      explanation: "Constructive repair combines accountability, listening, and a specific behavioral commitment. Forgiveness cannot be demanded on a timetable."
    }
  ] satisfies ChallengeQuestion[]
};

export const publicChallenge = {
  key: consentCommunicationChallenge.key,
  title: consentCommunicationChallenge.title,
  deck: consentCommunicationChallenge.deck,
  questions: consentCommunicationChallenge.questions.map(({ prompt, options }) => ({ prompt, options }))
};

export function scoreChallenge(answers: number[]) {
  return consentCommunicationChallenge.questions.reduce((score, question, index) => score + (answers[index] === question.answer ? 1 : 0), 0);
}

export function rewardForScore(score: number, total: number) {
  if (score === total) return 25;
  if (score >= total - 1) return 15;
  if (score >= Math.ceil(total * .6)) return 8;
  return 3;
}
