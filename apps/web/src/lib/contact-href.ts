/** `search` finds a stand-in if the officer's Sanity document is ever vacant or replaced. */
const OFFICERS = {
  captain: { id: "KKEVTdAyelAe2LPMRqxXSY", search: "captain" },
  chair: { id: "BrWFXXc9I54RY3h04pXcNY", search: "chair" },
  learnToRow: { id: "KKEVTdAyelAe2LPMRqxXjF", search: "learn to row" },
  secretary: { id: "BrWFXXc9I54RY3h04pXcUS", search: "club secretary" },
  sponsorship: { id: "KKEVTdAyelAe2LPMRqxXhO", search: "sponsorship" },
  website: { id: "5b54081d-46f0-485b-83c2-691e086fdf19", search: "website" },
} as const;

type OfficerKey = keyof typeof OFFICERS;

/** Links to the contact form, addressed to the first of `to` who is in post. */
export const getContactHref = (
  to: OfficerKey[],
  { cc, message }: { cc?: OfficerKey; message?: string } = {},
) => {
  const params = new URLSearchParams({
    to: to.map((key) => OFFICERS[key].id).join(","),
    q: to.map((key) => OFFICERS[key].search).join(","),
  });

  if (cc) params.set("cc", OFFICERS[cc].id);
  if (message) params.set("message", message);

  return `/contact?${params.toString()}` as const;
};
