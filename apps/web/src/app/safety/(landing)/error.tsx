"use client";

import { IconRotate } from "@tabler/icons-react";
import { useEffect } from "react";
import Center from "@/components/stour/center";
import { Button } from "@/components/ui/button";
import { ErrorMessage } from "@/components/ui/error";
import { analytics } from "@/lib/analytics";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function SafetyError({ error, reset }: ErrorProps) {
  useEffect(() => {
    analytics.captureException(error);
  }, [error]);

  return (
    <Center className="my-40 flex-col gap-6">
      <ErrorMessage error={error} label={error.name} />

      <Button icon={<IconRotate />} onClick={reset} variant="secondary">
        Try again
      </Button>
    </Center>
  );
}
