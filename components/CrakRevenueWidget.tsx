"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SCRIPT_SRC = "https://crxcr2.com/cams-widget-ext/im_jerky?&lang=en&mode=prerecorded&outlinkUrl=https://t.datsk9.com/419930/9986/0?target=stories&po=6456&aff_sub5=SF_006OG000004lmDN&aff_sub4=AT_0018";

const PUBLIC_ROUTES = ["/", "/blog", "/library", "/sources", "/lab", "/salon", "/book"];

function isPublicRoute(pathname: string) {
  return PUBLIC_ROUTES.some((route) =>
    route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`),
  );
}

function removeVendorElements() {
  document
    .querySelectorAll(
      'script[src*="crxcr2.com"], iframe[src*="crxcr2.com"], iframe[src*="datsk9.com"], a[href*="datsk9.com"]',
    )
    .forEach((element) => element.remove());
}

export function CrakRevenueWidget() {
  const pathname = usePathname();

  useEffect(() => {
    removeVendorElements();

    if (!isPublicRoute(pathname)) return;

    const script = document.createElement("script");
    script.defer = true;
    script.src = SCRIPT_SRC;
    document.body.appendChild(script);

    return () => {
      removeVendorElements();
    };
  }, [pathname]);

  return null;
}
