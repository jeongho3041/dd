"use client";

import {
  CARD_ICON_BG,
  CatIconFrame,
  CatIconImage,
} from "@/components/packing/cat-icon-frame";
import { assetPath } from "@/lib/asset-path";
import type { Season } from "@/types/packing";
import type { WeatherCondition } from "@/types/weather";

const ASSET_VERSION = "9";

const WEATHER_CAT_IMAGES: Record<WeatherCondition, string> = {
  clear: assetPath("/images/weather-cats/clear.png"),
  cloudy: assetPath("/images/weather-cats/cloudy.png"),
  rain: assetPath("/images/weather-cats/rain.png"),
  snow: assetPath("/images/weather-cats/snow.png"),
  wind: assetPath("/images/weather-cats/wind.png"),
  storm: assetPath("/images/weather-cats/storm.png"),
};

export const SEASON_WEATHER_ICON: Record<Season, WeatherCondition> = {
  spring: "rain",
  summer: "clear",
  fall: "wind",
  winter: "snow",
};

export const WEATHER_CONDITION_LABELS: Record<WeatherCondition, string> = {
  clear: "맑음",
  cloudy: "흐림",
  rain: "비",
  snow: "눈",
  wind: "바람",
  storm: "폭우/천둥",
};

interface WeatherCatIconProps {
  condition: WeatherCondition;
  size?: number;
  className?: string;
}

export function WeatherCatIcon({
  condition,
  size = 56,
  className,
}: WeatherCatIconProps) {
  return (
    <CatIconFrame
      size={size}
      className={className}
      style={{ backgroundColor: CARD_ICON_BG }}
    >
      <CatIconImage
        src={`${WEATHER_CAT_IMAGES[condition]}?v=${ASSET_VERSION}`}
        alt={WEATHER_CONDITION_LABELS[condition] ?? "날씨"}
        size={size}
        fit="cover"
      />
    </CatIconFrame>
  );
}
