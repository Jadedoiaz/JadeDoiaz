export const walletPacks = [
  {
    id: "spark",
    name: "Spark Pack",
    priceCents: 495,
    tokens: 5,
    credits: 0,
    description: "Five additional entries into Intimacy Lab challenges."
  },
  {
    id: "insight",
    name: "Insight Pack",
    priceCents: 695,
    tokens: 0,
    credits: 50,
    description: "Fifty credits for scholar hints and premium interactions."
  },
  {
    id: "mastery",
    name: "Mastery Pack",
    priceCents: 1295,
    tokens: 12,
    credits: 120,
    description: "A combined challenge and hint bundle for committed learners."
  }
] as const;

export type WalletPackId = typeof walletPacks[number]["id"];
export function getWalletPack(id: string) { return walletPacks.find((pack) => pack.id === id); }
