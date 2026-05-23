"use client";

import {
  CARD_ICON_BG,
  CatIconFrame,
  CatIconImage,
} from "@/components/packing/cat-icon-frame";
import { assetPath } from "@/lib/asset-path";
import type { Companion } from "@/types/packing";

const ASSET_VERSION = "9";

const COMPANION_IMAGES: Record<Companion, string> = {
  solo: assetPath("/images/companions/solo.png"),
  family: assetPath("/images/companions/family.png"),
  friends: assetPath("/images/companions/friends.png"),
  couple: assetPath("/images/companions/couple.png"),
};

interface CompanionIconProps {
  companion: Companion;
  size?: number;
  className?: string;
}

export function CompanionIcon({
  companion,
  size = 72,
  className,
}: CompanionIconProps) {
  return (
    <CatIconFrame
      size={size}
      className={className}
      style={{ backgroundColor: CARD_ICON_BG }}
    >
      <CatIconImage
        src={`${COMPANION_IMAGES[companion]}?v=${ASSET_VERSION}`}
        alt=""
        size={size}
        fit="cover"
      />
    </CatIconFrame>
  );
}
