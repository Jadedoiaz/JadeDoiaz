export type BlogPost = {
  slug: string;
  eyebrow: string;
  title: string;
  excerpt: string;
  published: string;
  read: string;
  featured?: boolean;
  sections: Array<{ heading?: string; paragraphs: string[] }>;
  sourceIds?: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "consent-is-a-clinical-conversation",
    eyebrow: "Consent & communication",
    title: "Consent Is a Clinical Conversation",
    excerpt: "Why mature consent education must move beyond a checkbox and toward context, communication, and the freedom to revise.",
    published: "August 2, 2026",
    read: "8 min read",
    featured: true,
    sections: [
      {
        paragraphs: [
          "Consent is often described as a simple yes-or-no question. That simplification is useful when establishing a minimum legal boundary, but it is not enough to describe healthy adult communication.",
          "A stronger model treats consent as an ongoing exchange of information. People identify what is being proposed, what conditions matter, what is uncertain, and what would make them want to pause or stop."
        ]
      },
      {
        heading: "The conversation must remain open",
        paragraphs: [
          "A person can be interested and still need clarification. They can agree to one activity and decline another. They can begin willingly and later decide that continuing no longer feels right.",
          "The ethical standard is not whether someone once said yes. It is whether each person remains free to communicate new information without punishment, humiliation, or pressure."
        ]
      },
      {
        heading: "Clarity can be warm",
        paragraphs: [
          "Direct language does not remove sensuality. It reduces the burden of guessing and gives partners a shared vocabulary for pace, boundaries, risk, and care.",
          "Healthy intimacy is not made less meaningful by communication. It becomes more trustworthy because communication protects the agency of everyone involved."
        ]
      }
    ],
    sourceIds: ["muehlenhard-2016", "beres-2014", "hickman-1999"]
  },
  {
    slug: "power-exchange-and-mental-health",
    eyebrow: "Power & wellbeing",
    title: "Power Exchange and Mental Health",
    excerpt: "What responsible scholarship can—and cannot—say about consensual power dynamics, emotional safety, and psychological wellbeing.",
    published: "July 24, 2026",
    read: "10 min read",
    sections: [
      {
        paragraphs: [
          "Power exchange is not inherently evidence of pathology. The more useful educational questions concern consent, negotiation, emotional regulation, compatibility, aftercare, and the ability to leave.",
          "Any practice can become harmful when it relies on coercion, isolation, retaliation, or the systematic erosion of a person’s judgment. Those warning signs matter more than aesthetic labels."
        ]
      },
      {
        heading: "Structure is not the same as safety",
        paragraphs: [
          "Rules, rituals, and titles may create clarity, but they do not automatically create ethical conduct. Safety depends on whether agreements are informed, revisable, and supported by meaningful accountability.",
          "Education should help adults distinguish negotiated structure from coercive control without sensationalizing consensual practices."
        ]
      }
    ]
  },
  {
    slug: "attachment-styles-are-not-destiny",
    eyebrow: "Attachment & relationships",
    title: "Attachment Styles Are Not Destiny",
    excerpt: "Attachment language can illuminate relational patterns, but it should not become a fixed identity or an excuse for harmful behavior.",
    published: "July 16, 2026",
    read: "7 min read",
    sections: [
      {
        paragraphs: [
          "Attachment concepts can help people notice how they seek reassurance, respond to distance, or protect themselves during conflict. They are most useful as descriptions of patterns—not permanent diagnoses.",
          "A person may behave differently across relationships, during different life stages, or after meaningful therapeutic and interpersonal work."
        ]
      },
      {
        heading: "Use the framework with humility",
        paragraphs: [
          "Labels should not replace observation. The question is not simply whether someone is anxious or avoidant. The question is how two people communicate needs, repair ruptures, and respond to boundaries in practice.",
          "A framework is valuable when it expands choice. It becomes limiting when it turns complexity into a personality verdict."
        ]
      }
    ]
  },
  {
    slug: "the-science-of-sexual-confidence",
    eyebrow: "Embodiment & confidence",
    title: "The Science of Sexual Confidence",
    excerpt: "Confidence is less about performance and more about self-knowledge, communication, bodily autonomy, and the ability to tolerate honest feedback.",
    published: "July 8, 2026",
    read: "9 min read",
    sections: [
      {
        paragraphs: [
          "Sexual confidence is frequently marketed as a visual performance. A healthier definition begins with agency: the ability to know what one wants, acknowledge uncertainty, communicate boundaries, and make choices without abandoning oneself.",
          "This kind of confidence does not require constant certainty. It includes the capacity to ask questions, change direction, and remain present when another person expresses a different preference."
        ]
      }
    ]
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
