"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsClient } from "@/hooks/useIsClient";
import { useShuffledArray } from "@/hooks/useShuffledArray";
import { cn } from "@/lib/utils";
import type { SponsorLogo } from ".";

const SCALE_FACTOR = 0.5;
const BASE_WIDTH = 48;

const getLogoDimensions = (logo: StaticImageData) => {
  const aspectRatio = logo.width / logo.height;
  const width = Math.round(aspectRatio ** SCALE_FACTOR * BASE_WIDTH);
  const height = Math.round(width / aspectRatio);

  return { height, width };
};

const useLogoDimensions = (logo: StaticImageData) =>
  useMemo(() => getLogoDimensions(logo), [logo]);

const useInViewOnce = <T extends Element>() => {
  const [element, setElement] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return [setElement, inView] as const;
};

const LogoListItem = ({ logo: { logo, ...rest } }: { logo: SponsorLogo }) => {
  const { width, height } = useLogoDimensions(logo);

  const image = <Image alt="" height={height} src={logo.src} width={width} />;

  if (!rest.href) return image;

  return (
    <a
      aria-label={rest.name}
      className="opacity-70 transition duration-300 hover:-translate-y-0.5 hover:opacity-100"
      href={rest.href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {image}
    </a>
  );
};

export const LogoList = ({
  logos,
  className,
  shuffle = false,
}: {
  logos: SponsorLogo[];
  className?: string;
  shuffle?: boolean;
}) => {
  const isClient = useIsClient();
  const maybeShuffledLogos = useShuffledArray(logos, shuffle);
  const [listRef, inView] = useInViewOnce<HTMLDivElement>();

  const containerClassName = cn(
    "flex flex-wrap items-center justify-center gap-10",
    className,
  );

  if (shuffle && !isClient)
    return (
      <div className={containerClassName}>
        {logos.map(({ logo }) => {
          const { width, height } = getLogoDimensions(logo);

          return <Skeleton key={logo.src} style={{ width, height }} />;
        })}
      </div>
    );

  return (
    <div className={containerClassName} ref={listRef}>
      {maybeShuffledLogos?.map((logo, index) => (
        <div
          className={cn(
            "transition-[opacity,translate] duration-400 ease-out-strong",
            inView ? "opacity-100" : "opacity-0 motion-safe:translate-y-1.5",
          )}
          key={logo.logo.src}
          style={{ transitionDelay: `${Math.min(index, 6) * 80}ms` }}
        >
          <LogoListItem logo={logo} />
        </div>
      ))}
    </div>
  );
};
