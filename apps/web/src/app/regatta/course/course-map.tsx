"use client";

import Image from "next/image";
import { useSanityImageProps } from "@/hooks/useSanityImageProps";

export const CourseMap = ({
  id,
  aspectRatio,
  lqip,
}: {
  id: string;
  aspectRatio: number;
  lqip: string;
}) => (
  <Image
    {...useSanityImageProps(id)}
    alt="Sudbury Regatta course map showing the river layout, start and finish positions, and key landmarks"
    blurDataURL={lqip}
    height={982 / aspectRatio}
    placeholder="blur"
    sizes="(min-width: 896px) 864px, calc(100vw - 32px)"
    width={982}
  />
);
