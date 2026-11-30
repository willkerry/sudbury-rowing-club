/// <reference types="vite/client" />
import type { MDXContent } from "mdx/types";

const policyModules = import.meta.glob<MDXContent>(
  "/src/content/policies/**/*.mdx",
  { import: "default" },
);

export const loadPolicyContent = (
  path: string,
): Promise<MDXContent> | undefined =>
  policyModules[`/src/content/policies/${path}.mdx`]?.();
