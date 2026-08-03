"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function ConfirmationRecovery() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname === "/auth/confirm") return;

    const code = searchParams.get("code");
    const tokenHash = searchParams.get("token_hash");
    const type = searchParams.get("type");
    if (!code && !tokenHash) return;

    const destination = new URL("/auth/confirm", window.location.origin);
    if (code) destination.searchParams.set("code", code);
    if (tokenHash) destination.searchParams.set("token_hash", tokenHash);
    if (type) destination.searchParams.set("type", type);
    window.location.replace(destination.toString());
  }, [pathname, searchParams]);

  return null;
}
