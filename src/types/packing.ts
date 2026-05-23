export type TripType = "leisure" | "business" | "hiking" | "city" | "beach";
export type TripDuration = "short" | "medium" | "long";
export type Season = "spring" | "summer" | "fall" | "winter";
export type Companion = "solo" | "couple" | "family" | "friends";
export type Category =
  | "clothing"
  | "toiletries"
  | "electronics"
  | "documents"
  | "other";

export interface PackingItem {
  id: string;
  name: string;
  category: Category;
  checked: boolean;
  isCustom?: boolean;
}

import type { WeatherSnapshot } from "@/types/weather";

export interface TripPreferences {
  tripType: TripType;
  /** yyyy-MM-dd */
  startDate: string;
  /** yyyy-MM-dd */
  endDate: string;
  /** 카탈로그 필터용 (일수 기반) */
  duration: TripDuration;
  companion: Companion;
  destination: string;
  season: Season;
  weather: WeatherSnapshot | null;
  weatherSource: "api" | "manual";
}

export interface PackingState {
  preferences: TripPreferences | null;
  items: PackingItem[];
  setupComplete: boolean;
  celebrationShown: boolean;
}

export const CATEGORY_ORDER: Category[] = [
  "clothing",
  "toiletries",
  "electronics",
  "documents",
  "other",
];

export const CATEGORY_LABELS: Record<Category, string> = {
  clothing: "의류",
  toiletries: "세면도구",
  electronics: "전자기기",
  documents: "서류",
  other: "기타",
};

export const TRIP_TYPE_OPTIONS: {
  id: TripType;
  label: string;
  emoji: string;
  description: string;
}[] = [
  { id: "leisure", label: "휴양", emoji: "🏖️", description: "편안한 휴식 여행" },
  { id: "business", label: "비즈니스", emoji: "💼", description: "출장·업무" },
  { id: "hiking", label: "등산", emoji: "⛰️", description: "아웃도어·트레킹" },
  { id: "city", label: "도시", emoji: "🏙️", description: "도심 관광·쇼핑" },
  { id: "beach", label: "해변", emoji: "🌊", description: "바다·수영" },
];

export const DURATION_OPTIONS: { id: TripDuration; label: string; sub: string }[] =
  [
    { id: "short", label: "1~3일", sub: "짧은 여행" },
    { id: "medium", label: "4~7일", sub: "일주일 전후" },
    { id: "long", label: "8일+", sub: "장기 여행" },
  ];

export const SEASON_OPTIONS: { id: Season; label: string; emoji: string }[] = [
  { id: "spring", label: "봄", emoji: "🌸" },
  { id: "summer", label: "여름", emoji: "☀️" },
  { id: "fall", label: "가을", emoji: "🍂" },
  { id: "winter", label: "겨울", emoji: "❄️" },
];

export const COMPANION_OPTIONS: {
  id: Companion;
  label: string;
  emoji: string;
  description: string;
}[] = [
  { id: "solo", label: "혼자", emoji: "🧳", description: "솔로 여행" },
  { id: "couple", label: "커플", emoji: "💑", description: "2인 여행" },
  { id: "family", label: "가족", emoji: "👨‍👩‍👧", description: "가족 동반" },
  { id: "friends", label: "친구", emoji: "👯", description: "친구들과 함께" },
];
