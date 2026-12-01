import type { NextRequest } from "next/server";
import { plainPage } from "@/lib/server/plain-page";

export const dynamic = "force-dynamic";

const sameOriginPath = (value: string | null, request: NextRequest) => {
  if (!value) return null;

  try {
    const url = new URL(value, request.nextUrl.origin);
    if (url.origin !== request.nextUrl.origin) return null;
    if (url.pathname === request.nextUrl.pathname) return null;

    // Absolute, so a path like `//evil.example` can't become a protocol-relative URL
    return url.href;
  } catch {
    return null;
  }
};

const getReturnPath = (request: NextRequest) =>
  sameOriginPath(request.headers.get("referer"), request) ??
  new URL("/", request.nextUrl.origin).href;

/**
 * Clears this site's HTTP cache, then returns to the page the visitor came
 * from. A missing `/_next/static` file is served as a year-long immutable 404,
 * so a browser that requested a chunk mid-deploy can stay broken until then.
 */
export const GET = (request: NextRequest) => {
  const returnPath = getReturnPath(request);

  return plainPage({
    headers: { "Clear-Site-Data": '"cache"' },
    link: { href: returnPath, label: "Return to the page" },
    paragraphs: [
      "We have cleared the files your browser saved for this site. You will return to the page automatically.",
    ],
    refreshTo: returnPath,
    title: "Reloading the page",
  });
};
