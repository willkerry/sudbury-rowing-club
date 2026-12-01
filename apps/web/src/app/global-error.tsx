"use client";

import { IconHome, IconRotate } from "@tabler/icons-react";
import "../styles/index.css";
import { useEffect } from "react";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { ErrorMessage } from "@/components/ui/error";
import { analytics } from "@/lib/analytics";

type ErrorProps = {
  error: Error & { digest?: string };
};

/**
 * Replaces the root layout when it, or the root error boundary, throws. Nothing
 * from `layout.tsx` or `providers.tsx` is mounted here, so this must render its
 * own document.
 */
export default function GlobalError({ error }: ErrorProps) {
  useEffect(() => {
    analytics.captureException(error);
  }, [error]);

  return (
    <html lang="en-GB">
      <body>
        <Container className="my-24 prose max-w-prose">
          <h1>Something went wrong.</h1>

          <p>
            The site could not be displayed. Reloading the page clears the files
            your browser has saved for this site, which often fixes the problem.
          </p>

          <div className="flex flex-col gap-4">
            <Button asChild icon={<IconRotate />} variant="secondary">
              <a href="/reload">Reload the page</a>
            </Button>
            <Button asChild icon={<IconHome />} variant="secondary">
              <a href="/">Return to the homepage</a>
            </Button>
          </div>
          <div className="h-12" />

          <ErrorMessage error={error} label={error.name}>
            {error.digest && (
              <p className="text-xs">
                Reference: <code>{error.digest}</code>
              </p>
            )}
          </ErrorMessage>
        </Container>
      </body>
    </html>
  );
}
