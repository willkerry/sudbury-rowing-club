import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "./route";

const ORIGIN = "https://sudburyrowingclub.org.uk";

const reload = (referer?: string) =>
  GET(
    new NextRequest(`${ORIGIN}/reload`, {
      headers: referer ? { referer } : {},
    }),
  );

const refreshTarget = async (response: Response) =>
  (await response.text()).match(/content="0;url=([^"]*)"/)?.[1];

describe("GET /reload", () => {
  it("clears the browser cache and is never cached itself", () => {
    const response = reload();

    expect(response.headers.get("Clear-Site-Data")).toBe('"cache"');
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("returns to the referring page", async () => {
    expect(await refreshTarget(reload(`${ORIGIN}/news?page=2`))).toBe(
      `${ORIGIN}/news?page=2`,
    );
  });

  it.each([
    ["no referrer", undefined],
    ["another site", "https://example.com/"],
    ["itself", `${ORIGIN}/reload`],
  ])("goes home when there is %s", async (_, referer) => {
    expect(await refreshTarget(reload(referer))).toBe(`${ORIGIN}/`);
  });

  it("keeps a doubled-slash path on this site", async () => {
    expect(await refreshTarget(reload(`${ORIGIN}//example.com`))).toBe(
      `${ORIGIN}//example.com`,
    );
  });
});
