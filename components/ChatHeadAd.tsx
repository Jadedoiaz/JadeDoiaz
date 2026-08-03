"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const OUTLINK_URL =
  "https://t.vlmai-1.com/419930/9403/0?target=browserextensions&aff_sub5=SF_006OG000004lmDN&aff_sub4=AT_0018";

const SCRIPT_URL =
  `https://crxcr2.com/cams-widget-ext/im_jerky?&lang=en&mode=prerecorded&outlinkUrl=${OUTLINK_URL}`;

const PUBLIC_CONTENT_ROUTES = ["/blog", "/library", "/sources", "/lab", "/salon", "/book"];

function isAllowedRoute(pathname: string) {
  if (pathname === "/") return true;
  return PUBLIC_CONTENT_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function ChatHeadAd() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(true);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    setDismissed(window.sessionStorage.getItem("jade-chat-head-ad-dismissed") === "1");
  }, []);

  const srcDoc = useMemo(() => {
    const escapedUrl = SCRIPT_URL.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>html,body{width:100%;height:100%;margin:0;overflow:hidden;background:#080706}body{position:relative}*{box-sizing:border-box}</style></head><body><script defer src="${escapedUrl}"></script></body></html>`;
  }, []);

  if (!isAllowedRoute(pathname) || dismissed) return null;

  function dismiss() {
    window.sessionStorage.setItem("jade-chat-head-ad-dismissed", "1");
    setOpened(false);
    setDismissed(true);
  }

  return (
    <aside className={`chat-head-ad${opened ? " is-open" : ""}`} aria-label="Sponsored chat content">
      {opened ? (
        <div className="chat-head-ad-panel">
          <div className="chat-head-ad-panel-bar">
            <span>Sponsored · 18+</span>
            <button type="button" onClick={() => setOpened(false)} aria-label="Minimize sponsored chat">—</button>
          </div>
          <div className="chat-head-ad-stage">
            <iframe
              className="chat-head-ad-frame"
              title="Sponsored chat content"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              allow="autoplay; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              srcDoc={srcDoc}
            />
          </div>
          <a className="chat-head-ad-cta" href={OUTLINK_URL} target="_blank" rel="sponsored noreferrer">
            Open sponsored chat
          </a>
        </div>
      ) : (
        <>
          <span className="chat-head-ad-label">Sponsored</span>
          <button
            className="chat-head-ad-launcher"
            type="button"
            onClick={() => setOpened(true)}
            aria-label="Open sponsored adult chat"
            aria-expanded="false"
          >
            <span className="chat-head-ad-pulse" aria-hidden="true" />
            <span className="chat-head-ad-icon" aria-hidden="true">✦</span>
            <strong>18+</strong>
            <small>Chat</small>
          </button>
        </>
      )}
      <button className="chat-head-ad-close" type="button" onClick={dismiss} aria-label="Close sponsored content">×</button>
    </aside>
  );
}
