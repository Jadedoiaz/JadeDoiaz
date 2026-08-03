"use client";

import { useEffect } from "react";

export function VibeLinkRepair() {
  useEffect(() => {
    const repairLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href="/membership#join"]').forEach((link) => {
        link.setAttribute("href", "/join-vibe");
      });
    };

    repairLinks();
    const observer = new MutationObserver(repairLinks);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
