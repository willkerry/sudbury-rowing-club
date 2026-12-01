import type { PostHog, Properties } from "posthog-js";
import { HOSTNAME } from "@/lib/constants";

type Call = (posthog: PostHog) => void;

let client: PostHog | undefined;
let loading = false;
const queue: Call[] = [];

const run = (call: Call) => {
  if (client) call(client);
  else queue.push(call);
};

export const analytics = {
  capture: (event: string, properties?: Properties) =>
    run((posthog) => posthog.capture(event, properties)),
  captureException: (error: unknown, properties?: Properties) =>
    run((posthog) => posthog.captureException(error, properties)),
};

const whenIdle = (callback: () => void) => {
  // Safari has no requestIdleCallback
  if ("requestIdleCallback" in window)
    requestIdleCallback(callback, { timeout: 4000 });
  else setTimeout(callback, 2000);
};

export const loadAnalytics = () => {
  if (loading) return;
  loading = true;

  whenIdle(async () => {
    try {
      const { default: posthog } = await import("posthog-js");

      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "", {
        __add_tracing_headers: [HOSTNAME],
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
        disable_session_recording:
          !window.matchMedia("(min-width: 768px)").matches,
        persistence: "localStorage",
        person_profiles: "identified_only",
      });

      client = posthog;
      for (const call of queue.splice(0)) call(posthog);
    } catch (error) {
      // Blockers can stop the chunk loading; analytics must never break the page
      console.error("[analytics] Failed to load PostHog", error);
      queue.length = 0;
    }
  });
};
