"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { analytics } from "@/lib/analytics";

/**
 * Client component that tracks 404 page views in PostHog.
 * Captures the attempted URL path and any search parameters.
 */
export const Track404 = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const referrer =
      typeof document === "undefined" ? undefined : document.referrer;

    analytics.capture("404_page_viewed", {
      attempted_path: pathname,
      full_url: `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`,
      is_internal_referrer: referrer?.includes("sudburyrowingclub.org.uk"),
      referrer: referrer || undefined,
      search_params: searchParams.toString() || undefined,
    });
  }, [pathname, searchParams]);

  return null;
};
