"use client";

import {
  CARD_ICON_BG,
  CatIconFrame,
  CatIconImage,
} from "@/components/packing/cat-icon-frame";
import { assetPath } from "@/lib/asset-path";
import type { TripType } from "@/types/packing";

const ASSET_VERSION = "9";

const TRIP_TYPE_IMAGES: Record<TripType, string> = {
  leisure: assetPath("/images/trip-types/leisure.png"),
  business: assetPath("/images/trip-types/business.png"),
  hiking: assetPath("/images/trip-types/hiking.png"),
  city: assetPath("/images/trip-types/city.png"),
  beach: assetPath("/images/trip-types/beach.png"),
};

interface TripTypeIconProps {
  type: TripType;
  size?: number;
  className?: string;
}

export function TripTypeIcon({ type, size = 72, className }: TripTypeIconProps) {
  return (
    <CatIconFrame
      size={size}
      className={className}
      style={{ backgroundColor: CARD_ICON_BG }}
    >
      <CatIconImage
        src={`${TRIP_TYPE_IMAGES[type]}?v=${ASSET_VERSION}`}
        alt=""
        size={size}
        priority
        fit="cover"
      />
    </CatIconFrame>
  );
}
