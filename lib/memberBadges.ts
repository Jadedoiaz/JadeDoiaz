export type MemberBadge = {
  key: string;
  mark: string;
  title: string;
  description: string;
  progress: string;
  earned: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
};

type ChallengeRun = {
  status: string | null;
  score: number | null;
  total_questions: number | null;
};

type MemberBadgeInput = {
  joined: boolean;
  tier: string | null | undefined;
  membershipStatus: string | null | undefined;
  bio: string | null | undefined;
  photoCount: number;
  listingCount: number;
  credits: number;
  tokens: number;
  runs: ChallengeRun[];
};

export function buildMemberBadges(input: MemberBadgeInput): MemberBadge[] {
  const completedRuns = input.runs.filter((run) => run.status === "COMPLETED");
  const perfectRuns = completedRuns.filter((run) => {
    const total = run.total_questions ?? 0;
    return total > 0 && (run.score ?? 0) >= total;
  });
  const activeStatuses = new Set(["active", "trialing"]);
  const isVibe = input.tier === "VIBE" && activeStatuses.has((input.membershipStatus ?? "").toLowerCase());
  const profileComplete = (input.bio?.trim().length ?? 0) >= 40 && input.photoCount > 0;
  const resourceMilestone = input.credits >= 100 || input.tokens >= 10;

  return [
    {
      key: "member-mark",
      mark: "JD",
      title: "Member Mark",
      description: "Created a Jade Doiaz member account.",
      progress: input.joined ? "Earned" : "Create an account",
      earned: input.joined,
      rarity: "common"
    },
    {
      key: "vibe-gold",
      mark: "V",
      title: "Vibe Gold",
      description: "Maintains an active Vibe membership.",
      progress: isVibe ? "Earned" : "Activate Vibe",
      earned: isVibe,
      rarity: "rare"
    },
    {
      key: "first-signal",
      mark: "I",
      title: "First Signal",
      description: "Completed a first Intimacy Lab challenge.",
      progress: completedRuns.length ? "Earned" : "0 / 1 rounds",
      earned: completedRuns.length >= 1,
      rarity: "common"
    },
    {
      key: "perfect-read",
      mark: "★",
      title: "Perfect Read",
      description: "Achieved a perfect score in any Lab game or scenario round.",
      progress: perfectRuns.length ? "Earned" : "Awaiting a perfect round",
      earned: perfectRuns.length >= 1,
      rarity: "epic"
    },
    {
      key: "lab-regular",
      mark: "5",
      title: "Lab Regular",
      description: "Completed five Intimacy Lab rounds.",
      progress: `${Math.min(completedRuns.length, 5)} / 5 rounds`,
      earned: completedRuns.length >= 5,
      rarity: "rare"
    },
    {
      key: "profile-presence",
      mark: "P",
      title: "Profile Presence",
      description: "Added a meaningful bio and at least one profile photo.",
      progress: profileComplete ? "Earned" : `${input.bio?.trim().length ?? 0}/40 bio characters · ${input.photoCount}/1 photo`,
      earned: profileComplete,
      rarity: "common"
    },
    {
      key: "community-voice",
      mark: "C",
      title: "Community Voice",
      description: "Submitted a first member classified listing.",
      progress: input.listingCount ? "Earned" : "0 / 1 listings",
      earned: input.listingCount >= 1,
      rarity: "rare"
    },
    {
      key: "scholars-cache",
      mark: "100",
      title: "Scholar’s Cache",
      description: "Built a wallet of 100 Credits or 10 Tokens through play, rewards, or packs.",
      progress: resourceMilestone ? "Earned" : `${input.credits}/100 Credits · ${input.tokens}/10 Tokens`,
      earned: resourceMilestone,
      rarity: "legendary"
    }
  ];
}
