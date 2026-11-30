import type React from "react";
import type { env } from "@/env";

type AppEnv = NonNullable<typeof env.NEXT_PUBLIC_APP_ENV> | typeof env.NODE_ENV;

export const whenEnv = <ReturnType>({
  ifPreview,
  ifProd,
  ifDev,
}: {
  ifPreview: () => ReturnType;
  ifProd: () => ReturnType;
  ifDev: () => ReturnType;
}) => {
  // Not @/env: it pulls zod into the client bundle, and the build already validates these
  const normalizedEnv = (process.env.NEXT_PUBLIC_APP_ENV ??
    process.env.NODE_ENV) as AppEnv;

  switch (normalizedEnv) {
    case "preview":
      return ifPreview();
    case "production":
      return ifProd();
    case "development":
      return ifDev();
  }
};

type WhenEnvProps = {
  children: React.ReactNode;
};

export const WhenPreview = ({ children }: WhenEnvProps) =>
  whenEnv({
    ifDev: () => null,
    ifPreview: () => children,
    ifProd: () => null,
  });

export const WhenProd = ({ children }: WhenEnvProps) =>
  whenEnv({
    ifDev: () => null,
    ifPreview: () => null,
    ifProd: () => children,
  });

export const WhenDev = ({ children }: WhenEnvProps) =>
  whenEnv({
    ifDev: () => children,
    ifPreview: () => null,
    ifProd: () => null,
  });
