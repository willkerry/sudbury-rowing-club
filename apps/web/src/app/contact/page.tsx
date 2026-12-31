import { fetchOfficerNames } from "@sudburyrc/api";
import { getServerClient, OFFICERS_INDEX_NAME } from "@/lib/algolia";
import { createMetadata } from "@/lib/create-metadata";
import { CSRContactPage } from "./csr-page";

export const metadata = createMetadata({
  description:
    "Contact Sudbury Rowing Club – Quay Lane, Sudbury, Suffolk. Enquiries about membership, learn to row, the regatta, and more.",
  image: { title: "Contact Sudbury Rowing Club" },
  title: "Contact",
});

const fetchOfficersAndUpdateSearchIndex = async () => {
  const officers = await fetchOfficerNames();

  const algolia = getServerClient();

  await algolia.setSettings({
    indexName: OFFICERS_INDEX_NAME,
    indexSettings: {
      // Unordered, so "captain" ranks Captain above Vice-Captain on exactness.
      searchableAttributes: [
        "unordered(role)",
        "unordered(name)",
        "unordered(description)",
      ],
      customRanking: ["asc(order)"],
    },
  });

  await algolia.replaceAllObjects({
    indexName: OFFICERS_INDEX_NAME,
    objects: officers.map((o, order) => ({ ...o, objectID: o._id, order })),
  });

  return officers;
};

const Contact = async () => {
  const officers = await fetchOfficersAndUpdateSearchIndex();

  return <CSRContactPage officers={officers} />;
};

export default Contact;
