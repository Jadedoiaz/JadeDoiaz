(async function () {
  const journal = document.getElementById("journal");
  const source = "https://jademusings6.wordpress.com/";
  const api = new URL("https://public-api.wordpress.com/wp/v2/sites/jademusings6.wordpress.com/posts");
  const query = new URLSearchParams(location.search);
  const slug = query.get("entry");
  const page = Math.max(1, Number.parseInt(query.get("page"), 10) || 1);
  const element = (name, text) => {
    const node = document.createElement(name);
    if (text) node.textContent = text;
    return node;
  };
  function link(label, href) {
    const node = element("a", label);
    node.href = href;
    node.className = "journal-link";
    return node;
  }
  function parse(html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    return template.content;
  }
  // Build the reading view from text and supported WordPress markup.
  const allowed = new Set("p br strong em b i u s h2 h3 h4 h5 h6 ul ol li blockquote cite a figure figcaption img hr pre code sup sub table thead tbody tr th td".split(" "));
  function copyContent(parent, nodes, base) {
    for (const node of nodes) {
      if (node.nodeType === Node.TEXT_NODE) { parent.append(node.textContent); continue; }
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const tag = node.localName;
      if (["script","style","iframe","object","template","svg"].includes(tag)) continue;
      if (!allowed.has(tag)) { copyContent(parent, node.childNodes, base); continue; }
      const clean = element(tag);
      if (tag === "img" || tag === "a") {
        const attr = tag === "img" ? "src" : "href";
        const value = node.getAttribute(attr);
        const url = value && URL.canParse(value, base) && new URL(value, base);
        if (url && ["https:","http:"].includes(url.protocol)) clean.setAttribute(attr, url.href);
        if (tag === "img") {
          if (!clean.hasAttribute("src")) continue;
          clean.alt = node.getAttribute("alt") || "";
          clean.loading = "lazy";
        }
      }
      copyContent(clean, node.childNodes, base);
      parent.append(clean);
    }
  }
  try {
    api.searchParams.set("per_page", slug ? "1" : "10");
    api.searchParams.set("_fields", "id,slug,title,date,link,content,excerpt");
    api.searchParams.set(slug ? "slug" : "page", slug || String(page));
    const response = await fetch(api);
    if (!response.ok) throw new Error("Feed unavailable");
    const posts = (await response.json()).filter(post => !post.content.protected &&
      !(post.id === 3 && post.slug === "hello-world" && post.content.rendered.includes("Welcome to WordPress! This is your first post.")));
    journal.replaceChildren();
    if (slug) journal.append(link("← All musings", "/musings"));
    if (!posts.length) journal.append(element("p", slug ? "This entry is unavailable." : "The first musing is yet to come."));
    for (const post of posts) {
      const article = element("article");
      const title = parse(post.title.rendered).textContent.trim() || "Untitled";
      const heading = element("h2");
      heading.className = "display-md";
      if (slug) { heading.textContent = title; document.title = title + " | Musings — Domina Jade"; }
      else heading.append(link(title, "?entry=" + encodeURIComponent(post.slug)));
      const date = element("time", new Intl.DateTimeFormat("en-US", {dateStyle:"long", timeZone:"UTC"}).format(new Date(post.date.slice(0,10) + "T12:00:00Z")));
      date.dateTime = post.date.slice(0,10);
      const body = element("div");
      body.className = "entry-body";
      if (slug) copyContent(body, parse(post.content.rendered).childNodes, post.link);
      else body.textContent = parse(post.excerpt.rendered).textContent.trim();
      article.append(heading, date, body);
      journal.append(article);
    }
    if (!slug) {
      const nav = element("nav");
      if (page > 1) nav.append(link("Newer musings", "?page=" + (page - 1)));
      if (page < Number(response.headers.get("X-WP-TotalPages"))) nav.append(link("Earlier musings", "?page=" + (page + 1)));
      if (nav.childElementCount) journal.append(nav);
    }
  } catch {
    journal.replaceChildren(element("p", "The journal could not be loaded."), link("Visit the journal on WordPress", source));
  }
})();
