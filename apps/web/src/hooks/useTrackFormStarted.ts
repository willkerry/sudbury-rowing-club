import { useRef } from "react";
import { analytics } from "@/lib/analytics";

/**
 * Returns a callback that tracks when a user first interacts with a form.
 * Pass it to the form's `listeners`; it fires once per form mount.
 *
 * Use with PostHog funnels:
 *   1. {formName}_started (this hook)
 *   2. {formName}_submitted (on form submit attempt)
 *   3. {formName}_success (on successful submission)
 *
 * Abandonment = started events without corresponding submitted events.
 */
export const useTrackFormStarted = (formName: string) => {
  const hasTracked = useRef(false);

  return () => {
    if (hasTracked.current) return;

    hasTracked.current = true;
    analytics.capture(`${formName}_started`);
  };
};
