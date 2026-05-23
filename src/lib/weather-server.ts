import { addDays } from "date-fns";
import { recommendOutfitForDay } from "@/lib/outfit";
import { formatDateKey, getTripDateRange } from "@/lib/trip-dates";
import {
  analyzeSnapshot,
  buildForecastMap,
  estimateDay,
  type GeoResult,
} from "@/lib/weather";
import type { WeatherSnapshot } from "@/types/weather";

function getApiKey(): string {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    throw new Error(
      "API 키가 설정되지 않았습니다. .env.local에 OPENWEATHER_API_KEY를 추가해 주세요."
    );
  }
  return key;
}

async function geocodeCity(city: string, apiKey: string): Promise<GeoResult> {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("도시를 찾을 수 없습니다.");
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("도시를 찾을 수 없습니다. 영문 또는 한글 도시명을 입력해 주세요.");
  }
  const place = data[0];
  return {
    name: place.local_names?.ko ?? place.name,
    country: place.country,
    lat: place.lat,
    lon: place.lon,
  };
}

export async function fetchWeatherForTrip(
  city: string,
  startDate: string,
  endDate: string
): Promise<WeatherSnapshot> {
  const apiKey = getApiKey();
  const geo = await geocodeCity(city.trim(), apiKey);
  const tripDates = getTripDateRange(startDate, endDate);
  const today = formatDateKey(new Date());
  const forecastCutoff = formatDateKey(addDays(new Date(), 5));

  const [currentRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${geo.lat}&lon=${geo.lon}&appid=${apiKey}&units=metric&lang=kr`
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${geo.lat}&lon=${geo.lon}&appid=${apiKey}&units=metric&lang=kr`
    ),
  ]);

  if (!currentRes.ok) throw new Error("현재 날씨를 가져오지 못했습니다.");
  if (!forecastRes.ok) throw new Error("날씨 예보를 가져오지 못했습니다.");

  const current = await currentRes.json();
  const forecastData = await forecastRes.json();
  const apiMap = buildForecastMap(forecastData.list ?? []);

  const tripForecast = tripDates.map((date) => {
    if (date >= today && date <= forecastCutoff && apiMap.has(date)) {
      return { ...apiMap.get(date)!, estimated: false };
    }
    if (apiMap.has(date)) {
      return { ...apiMap.get(date)!, estimated: false };
    }
    return estimateDay(date);
  });

  for (const day of tripForecast) {
    if (!day.outfitRecommendation) {
      day.outfitRecommendation = recommendOutfitForDay(day);
    }
  }

  return analyzeSnapshot(geo, current, tripForecast, startDate, endDate);
}
