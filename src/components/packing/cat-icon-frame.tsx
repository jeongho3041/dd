"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 스프라이트 카드 일러스트 테두리 (scripts/lib/framed-card-icon.mjs 와 동일) */
export const CARD_FRAME_RADIUS_RATIO = 0.125;

/** 단일 정사각 아이콘 (완료·달력) */
export const SQUARE_ICON_RADIUS_RATIO = 76 / 512;

export const CARD_ICON_BG = "#F5F0E8";

interface CatIconFrameProps {
  size: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  radiusRatio?: number;
}

export function CatIconFrame({
  size,
  children,
  className,
  style,
  radiusRatio = CARD_FRAME_RADIUS_RATIO,
}: CatIconFrameProps) {
  const radius = Math.round(size * radiusRatio);

  return (
    <div
      className={cn("relative shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size, borderRadius: radius, ...style }}
    >
      {children}
    </div>
  );
}

interface CatIconImageProps {
  src: string;
  alt: string;
  size: number;
  priority?: boolean;
  fit?: "cover" | "contain";
}

/** Next/Image 대신 img — 로컬 아이콘 로딩 안정성 */
export function CatIconImage({
  src,
  alt,
  size,
  priority,
  fit = "cover",
}: CatIconImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      className={cn(
        "absolute inset-0 size-full",
        fit === "cover" ? "object-cover object-center" : "object-contain object-center"
      )}
    />
  );
}
