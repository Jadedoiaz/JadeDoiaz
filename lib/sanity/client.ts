const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "1tgocq7a";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-08-02";

export async function sanityFetch<T>(query: string, params: Record<string, string> = {}, revalidate = 60): Promise<T> {
  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set("query", query);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(`$${key}`, JSON.stringify(value)));
  const response = await fetch(url, {
    next: { revalidate },
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(4500)
  });
  if (!response.ok) throw new Error(`Sanity query failed with ${response.status}.`);
  const data = await response.json() as { result: T };
  return data.result;
}
