export type Thesis = {
  slug: string;
  category: string;
  title: string;
  abstract: string;
  read: string;
  access: "free" | "vibe";
  sections: Array<{ heading: string; paragraphs: string[] }>;
  sourceIds: string[];
};

export type SourceRecord = {
  id: string;
  type: "report" | "journal" | "book";
  apa: string;
  topic: string;
  href?: string;
};

export const sources: SourceRecord[] = [
  {
    id: "who-2006",
    type: "report",
    topic: "Sexual health",
    apa: "World Health Organization. (2006). Defining sexual health: Report of a technical consultation on sexual health, 28–31 January 2002, Geneva.",
    href: "https://www.who.int/publications/m/item/defining-sexual-health"
  },
  {
    id: "who-2010",
    type: "report",
    topic: "Sexual-health programs",
    apa: "World Health Organization. (2010). Developing sexual health programmes: A framework for action.",
    href: "https://www.who.int/publications/i/item/WHO-RHR-HRP-10.22"
  },
  {
    id: "unesco-2018",
    type: "report",
    topic: "Sexuality education",
    apa: "United Nations Educational, Scientific and Cultural Organization. (2018). International technical guidance on sexuality education: An evidence-informed approach (Rev. ed.).",
    href: "https://www.unesco.org/en/articles/international-technical-guidance-sexuality-education-evidence-informed-approach"
  },
  {
    id: "muehlenhard-2016",
    type: "journal",
    topic: "Consent",
    apa: "Muehlenhard, C. L., Humphreys, T. P., Jozkowski, K. N., & Peterson, Z. D. (2016). The complexities of sexual consent among college students: A conceptual and empirical review. The Journal of Sex Research, 53(4–5), 457–487.",
    href: "https://pubmed.ncbi.nlm.nih.gov/27044475/"
  },
  {
    id: "beres-2014",
    type: "journal",
    topic: "Consent communication",
    apa: "Beres, M. A. (2014). Rethinking the concept of consent for anti-sexual violence activism and education. Feminism & Psychology, 24(3), 373–389.",
    href: "https://journals.sagepub.com/doi/10.1177/0959353514539652"
  },
  {
    id: "hickman-1999",
    type: "journal",
    topic: "Consent communication",
    apa: "Hickman, S. E., & Muehlenhard, C. L. (1999). ‘By the semi-mystical appearance of a condom’: How young women and men communicate sexual consent in heterosexual situations. The Journal of Sex Research, 36(3), 258–272.",
    href: "https://www.tandfonline.com/doi/abs/10.1080/00224499909551996"
  },
  {
    id: "gottman-1999",
    type: "book",
    topic: "Relationship repair",
    apa: "Gottman, J. M., & Silver, N. (2015). The seven principles for making marriage work (Rev. ed.). Harmony Books.",
    href: "https://www.gottman.com/product/the-seven-principles-for-making-marriage-work/"
  },
  {
    id: "overall-2015",
    type: "journal",
    topic: "Relationship communication",
    apa: "Overall, N. C., & McNulty, J. K. (2017). What type of communication during conflict is beneficial for intimate relationships? Current Opinion in Psychology, 13, 1–5.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5181851/"
  },
  {
    id: "reis-2004",
    type: "book",
    topic: "Responsiveness and intimacy",
    apa: "Reis, H. T., & Shaver, P. (1988). Intimacy as an interpersonal process. In S. Duck (Ed.), Handbook of personal relationships: Theory, research and interventions (pp. 367–389). Wiley.",
    href: "https://books.google.com/books/about/Handbook_of_Personal_Relationships.html?id=-yfvAAAAIAAJ"
  }
];

export const theses: Thesis[] = [
  {
    slug: "consent-as-relational-practice",
    category: "Consent & Agency",
    title: "Beyond Permission: Consent as an Ongoing Relational Practice",
    abstract:
      "A practical examination of consent as communication, context, mutuality, and the continuing freedom to revise an agreement.",
    read: "12 min",
    access: "free",
    sections: [
      {
        heading: "Consent is active, contextual, and revisable",
        paragraphs: [
          "Consent is more useful when it is understood as an ongoing interpersonal process rather than a one-time transaction. A clear agreement can change when the activity, emotional context, level of risk, or a person’s comfort changes.",
          "This approach places agency at the center. Each person retains the ability to ask questions, slow down, decline, renegotiate, or stop without retaliation. The absence of resistance is not the same as freely communicated willingness."
        ]
      },
      {
        heading: "Good communication makes room for more than yes",
        paragraphs: [
          "Questions such as ‘How does this feel?’ and ‘Would you like to continue?’ create room for nuance. They also reduce the pressure to perform certainty when a person needs time, clarification, or a change of pace.",
          "The goal is not a perfect script. It is a shared practice of noticing, communicating, and respecting new information as it appears."
        ]
      }
    ],
    sourceIds: ["muehlenhard-2016", "beres-2014", "hickman-1999", "who-2006"]
  },
  {
    slug: "vocabulary-of-desire",
    category: "Communication",
    title: "The Vocabulary of Desire: Why Specific Language Builds Safety",
    abstract:
      "How precise, nonjudgmental language can reduce uncertainty and improve communication before, during, and after intimate experiences.",
    read: "9 min",
    access: "vibe",
    sections: [
      {
        heading: "Specific language turns assumptions into information",
        paragraphs: [
          "People frequently use the same words while imagining different behaviors, limits, or expectations. Specific language helps partners identify those differences before they become conflict or harm.",
          "A useful conversation names the activity, the conditions, the desired pace, relevant boundaries, and what a check-in or stop signal will look like."
        ]
      },
      {
        heading: "Clarity can remain warm",
        paragraphs: [
          "Directness does not require clinical detachment. Clear language can be affectionate, playful, sensual, and responsive while still protecting each person’s ability to make an informed choice.",
          "The strongest communication is not merely explicit. It is also nonpunitive: an honest answer should not create fear of ridicule, abandonment, anger, or retaliation."
        ]
      }
    ],
    sourceIds: ["hickman-1999", "muehlenhard-2016", "unesco-2018"]
  },
  {
    slug: "ritual-repair-reconnection",
    category: "Relational Health",
    title: "Ritual, Repair, and the Psychology of Reconnection",
    abstract:
      "A scholarly guide to rupture, emotional regulation, and the small repeatable practices that restore trust over time.",
    read: "14 min",
    access: "vibe",
    sections: [
      {
        heading: "Repair is behavioral evidence",
        paragraphs: [
          "An apology can begin repair, but trust is usually restored through repeated evidence: accurate acknowledgment, changed behavior, respect for the injured person’s pace, and willingness to revisit the impact without defensiveness.",
          "Small rituals—planned check-ins, predictable follow-through, and agreed ways to pause conflict—can create conditions in which repair becomes observable rather than merely promised."
        ]
      },
      {
        heading: "Not every rupture should be repaired together",
        paragraphs: [
          "Reconnection is not always the healthiest goal. Repair requires basic safety, accountability, and freedom from coercion. A person may decide that distance, outside support, or ending the relationship is the most protective response.",
          "Educational guidance should support discernment, not pressure adults to preserve every relationship."
        ]
      }
    ],
    sourceIds: ["gottman-1999", "overall-2015", "reis-2004"]
  }
];

export function getThesis(slug: string) {
  return theses.find((thesis) => thesis.slug === slug);
}

export function getSources(ids: string[]) {
  return ids.map((id) => sources.find((source) => source.id === id)).filter(Boolean) as SourceRecord[];
}
