"use client";

import { Marker, Map as PigeonMap, type Point } from "pigeon-maps";
import { maptiler } from "pigeon-maps/providers";
import type { ComponentProps } from "react";
import { env } from "@/env";

type LocationMapProps = {
  defaultCenter: Point;
  markers: ComponentProps<typeof Marker>[];
};

const maptilerProvider = maptiler(
  env.NEXT_PUBLIC_MAPTILER_KEY,
  "uk-openzoomstack-road",
);

export const LocationMap = ({ defaultCenter, markers }: LocationMapProps) => (
  <div className="flex h-80 w-full touch-manipulation md:h-[565px]">
    <PigeonMap
      attribution={false}
      defaultCenter={defaultCenter}
      defaultZoom={14}
      dprs={[1, 2]}
      // The default text picks ⌘ or ctrl from navigator, which breaks hydration
      metaWheelZoomWarning=""
      provider={maptilerProvider}
      twoFingerDrag
    >
      {markers.map((marker) => (
        <Marker key={String(marker.anchor)} {...marker} />
      ))}
    </PigeonMap>
  </div>
);
