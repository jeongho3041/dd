import type { Season } from "@/types/packing";

export type WeatherCondition =
  | "clear"
  | "cloudy"
  | "rain"
  | "snow"
  | "wind"
  | "storm";

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  pop: number;
  condition: WeatherCondition;
  description: string;
  icon: string;
  /** 날씨 기반 복장 추천 */
  outfitRecommendation: string;
  /** API 예보 없이 추정한 날짜 */
  estimated?: boolean;
}

export interface WeatherSnapshot {
  city: string;
  country: string;
  lat: number;
  lon: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  description: string;
  icon: string;
  condition: WeatherCondition;
  windSpeed: number;
  /** 0–100, current or nearest forecast */
  precipProbability: number;
  forecast: ForecastDay[];
  tripStartDate: string;
  tripEndDate: string;
  tripDayCount: number;
  /** Derived for packing recommendations */
  season: Season;
  avgTemp: number;
  minTemp: number;
  maxTemp: number;
  rainy: boolean;
  snowy: boolean;
  cold: boolean;
  hot: boolean;
  strongUv: boolean;
}
