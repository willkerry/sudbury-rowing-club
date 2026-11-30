import {
  type UseNextSanityImageOptions,
  useNextSanityImage,
} from "next-sanity-image";

// Not the @sudburyrc/api client: importing it bundles @sanity/client into every page
const sanityProject = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
};

export const useSanityImageProps = (
  imageId: NonNullable<Parameters<typeof useNextSanityImage>[1]>,
  options?: UseNextSanityImageOptions,
) => useNextSanityImage(sanityProject, imageId, options);
