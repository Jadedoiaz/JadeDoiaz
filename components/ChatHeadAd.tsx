"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const SCRIPT_URL =
  "https://crxcr2.com/cams-widget-ext/im_jerky?&lang=en&mode=prerecorded&outlinkUrl=https://t.vlmai-1.com/419930/9403/0?target=browserextensions&aff_sub5=SF_006OG000004lmDN&aff_sub4=AT_0018";

const PUBLIC_CONTENT_ROUTES = ["/blog", "/library", "/sources", "/lab", "/salon", "/book"];

function isAllowedRoute(pathname: string) {
  if (pathname === "/") return true;
  return PUBLIC_CONTENT_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function ChatHeadAd() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(window.sessionStorage.getItem("jade-chat-head-ad-dismissed") === "1");
  }, []);

  const srcDoc = useMemo(() => {
    const escapedUrl = SCRIPT_URL.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>html,body{width:100%;height:100%;margin:0;overflow:hidden;background:transparent}body{position:relative}*{box-sizing:border-box}</style></head><body><script defer src="${escapedUrl}"></script></body></html>`;
  }, []);

  if (!isAllowedRoute(pathname) || dismissed) return null;

  function dismiss() {
    window.sessionStorage.setItem("jade-chat-head-ad-dismissed", "1");
    setDismissed(true);
  }

  return (
    <aside className="chat-head-ad" aria-label="Sponsored chat content">
      <span className="chat-head-ad-label">Sponsored</span>
      <div className="chat-head-ad-bubble">
        <span className="chat-head-ad-fallback" aria-hidden="true">
          <strong>18+</strong>
          <small>Chat</small>
        </span>
        <iframe
          className="chat-head-ad-frame"
          title="Sponsored chat content"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          allow="autoplay; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          srcDoc={srcDoc}
        />
      </div>
      <button className="chat-head-ad-close" type="button" onClick={dismiss} aria-label="Close sponsored content">×</button>
    </aside>
  );
}
