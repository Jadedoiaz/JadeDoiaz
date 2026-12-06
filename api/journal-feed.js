// Read only published posts from the journal's public WordPress endpoint.
module.exports = async function journalFeed(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  const url = new URL("https://public-api.wordpress.com/wp/v2/sites/jademusings6.wordpress.com/posts");
  url.searchParams.set("_fields", "id,slug,title,date,link,content,excerpt");
  const {slug, page = "1"} = req.query;
  if (slug !== undefined) {
    if (typeof slug !== "string" || !slug || slug.length > 600) return res.status(400).end();
    url.searchParams.set("slug", slug);
    url.searchParams.set("per_page", "1");
  } else {
    if (typeof page !== "string" || !/^[1-9]\d{0,5}$/.test(page)) return res.status(400).end();
    url.searchParams.set("page", page);
    url.searchParams.set("per_page", "10");
  }
  try {
    const response = await fetch(url, {signal: AbortSignal.timeout(10000)});
    if (!response.ok) return res.status(response.status === 400 ? 400 : 502).end();
    const posts = await response.json();
    if (!Array.isArray(posts)) return res.status(502).end();
    res.setHeader("X-WP-TotalPages", response.headers.get("x-wp-totalpages") || "1");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
    return res.status(200).json(posts);
  } catch {
    return res.status(502).end();
  }
};
