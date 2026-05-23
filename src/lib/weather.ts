import { addDays, format, parseISO } from "date-fns";
import { recommendOutfitForDay } from "@/lib/outfit";
import {
  durationFromDayCount,
  formatDateKey,
  getTripDateRange,
  getTripDayCount,
} from "@/lib/trip-dates";
import type { Season } from "@/types/packing";
import type {
  ForecastDay,
  WeatherCondition,
  WeatherSnapshot,
} from "@/types/weather";

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

interface GeoResult {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

interface OwmWeather {
  main: string;
  description: string;
  icon: string;
}

function mapCondition(main: string, windSpeed = 0): WeatherCondition {
  const m = main.toLowerCase();
  if (m === "thunderstorm") return "storm";
  if (m === "snow") return "snow";
  if (m === "rain" || m === "drizzle") return "rain";
  if (windSpeed >= 8) return "wind";
  if (m === "clear") return "clear";
  return "cloudy";
}

function deriveSeason(avgTemp: number, month?: number): Season {
  if (month !== undefined) {
    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    if (month >= 9 && month <= 11) return "fall";
    return "winter";
  }
  if (avgTemp >= 22) return "summer";
  if (avgTemp >= 10) return "spring";
  if (avgTemp >= 0) return "fall";
  return "winter";
}

const MONTH_CLIMATE: Record<
  number,
  { tempMin: number; tempMax: number; condition: WeatherCondition; pop: number }
> = {
  1: { tempMin: -2, tempMax: 4, condition: "cloudy", pop: 20 },
  2: { tempMin: 0, tempMax: 7, condition: "cloudy", pop: 25 },
  3: { tempMin: 5, tempMax: 13, condition: "clear", pop: 30 },
  4: { tempMin: 10, tempMax: 18, condition: "clear", pop: 35 },
  5: { tempMin: 15, tempMax: 23, condition: "clear", pop: 30 },
  6: { tempMin: 20, tempMax: 28, condition: "clear", pop: 40 },
  7: { tempMin: 24, tempMax: 30, condition: "clear", pop: 50 },
  8: { tempMin: 24, tempMax: 31, condition: "clear", pop: 45 },
  9: { tempMin: 18, tempMax: 25, condition: "clear", pop: 30 },
  10: { tempMin: 10, tempMax: 18, condition: "cloudy", pop: 25 },
  11: { tempMin: 4, tempMax: 11, condition: "cloudy", pop: 30 },
  12: { tempMin: -1, tempMax: 5, condition: "snow", pop: 25 },
};

async function geocodeCity(city: string): Promise<GeoResult> {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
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

function buildForecastMap(
  list: {
    dt: number;
    main: { temp_min: number; temp_max: number; temp: number };
    pop: number;
    wind?: { speed: number };
    weather: OwmWeather[];
  }[]
): Map<string, ForecastDay> {
  const byDate = new Map<string, ForecastDay>();

  for (const entry of list) {
    const date = new Date(entry.dt * 1000).toISOString().slice(0, 10);
    const w = entry.weather[0];
    const windSpeed = entry.wind?.speed ?? 0;
    const condition = mapCondition(w.main, windSpeed);
    const pop = Math.round((entry.pop ?? 0) * 100);
    const existing = byDate.get(date);

    if (!existing) {
      byDate.set(date, {
        date,
        tempMin: entry.main.temp_min,
        tempMax: entry.main.temp_max,
        pop,
        condition,
        description: w.description,
        icon: w.icon,
        outfitRecommendation: "",
      });
    } else {
      existing.tempMin = Math.min(existing.tempMin, entry.main.temp_min);
      existing.tempMax = Math.max(existing.tempMax, entry.main.temp_max);
      existing.pop = Math.max(existing.pop, pop);
      if (
        entry.main.temp_max > existing.tempMax ||
        (windSpeed >= 8 && existing.condition === "cloudy")
      ) {
        existing.condition = condition;
        existing.description = w.description;
        existing.icon = w.icon;
      }
    }
  }

  for (const day of byDate.values()) {
    day.outfitRecommendation = recommendOutfitForDay(day);
  }

  return byDate;
}

function estimateDay(dateStr: string): ForecastDay {
  const month = parseISO(dateStr).getMonth() + 1;
  const c = MONTH_CLIMATE[month] ?? MONTH_CLIMATE[4];
  const day: ForecastDay = {
    date: dateStr,
    tempMin: c.tempMin,
    tempMax: c.tempMax,
    pop: c.pop,
    condition: c.condition,
    description: "월별 평균 기온 기준 추정",
    icon:
      c.condition === "snow"
        ? "13d"
        : c.condition === "rain"
          ? "10d"
          : c.condition === "clear"
            ? "01d"
            : "03d",
    outfitRecommendation: "",
    estimated: true,
  };
  day.outfitRecommendation = recommendOutfitForDay(day);
  return day;
}

function buildTripForecast(
  tripDates: string[],
  apiMap: Map<string, ForecastDay>,
  currentDate: string
): ForecastDay[] {
  return tripDates.map((date) => {
    const fromApi = apiMap.get(date);
    if (fromApi) return { ...fromApi, estimated: false };
    return estimateDay(date);
  });
}

function analyzeSnapshot(
  geo: GeoResult,
  current: {
    main: { temp: number; feels_like: number; humidity: number };
    weather: OwmWeather[];
    wind: { speed: number };
  },
  forecast: ForecastDay[],
  startDate: string,
  endDate: string
): WeatherSnapshot {
  const w = current.weather[0];
  const condition = mapCondition(w.main, current.wind.speed);

  const temps = forecast.flatMap((d) => [d.tempMin, d.tempMax]);
  const minTemp = temps.length ? Math.min(...temps) : current.main.temp;
  const maxTemp = temps.length ? Math.max(...temps) : current.main.temp;
  const avgTemp = temps.length
    ? temps.reduce((a, b) => a + b, 0) / temps.length
    : current.main.temp;

  const maxPop = Math.max(0, ...forecast.map((d) => d.pop), 0);

  const rainy = forecast.some(
    (d) =>
      d.pop >= 40 ||
      d.condition === "rain" ||
      d.condition === "storm"
  );
  const snowy = forecast.some((d) => d.condition === "snow");
  const cold = minTemp <= 10;
  const hot = maxTemp >= 28;
  const strongUv =
    forecast.some((d) => d.condition === "clear" && d.tempMax >= 24) ||
    (condition === "clear" && maxTemp >= 24);

  const month = parseISO(startDate).getMonth() + 1;
  const season = deriveSeason(avgTemp, month);
  const tripDayCount = getTripDayCount(startDate, endDate);

  return {
    city: geo.name,
    country: geo.country,
    lat: geo.lat,
    lon: geo.lon,
    temp: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    humidity: current.main.humidity,
    description: w.description,
    icon: w.icon,
    condition,
    windSpeed: current.wind.speed,
    precipProbability: maxPop,
    forecast,
    tripStartDate: startDate,
    tripEndDate: endDate,
    tripDayCount,
    season,
    avgTemp: Math.round(avgTemp),
    minTemp: Math.round(minTemp),
    maxTemp: Math.round(maxTemp),
    rainy,
    snowy,
    cold,
    hot,
    strongUv,
  };
}

export function manualSeasonSnapshot(
  city: string,
  season: Season,
  startDate: string,
  endDate: string
): WeatherSnapshot {
  const tempBySeason: Record<Season, number> = {
    spring: 15,
    summer: 28,
    fall: 12,
    winter: 0,
  };
  const temp = tempBySeason[season];
  const tripDates = getTripDateRange(startDate, endDate);
  const forecast: ForecastDay[] = tripDates.map((date) => {
    const day: ForecastDay = {
      date,
      tempMin: temp - 3,
      tempMax: temp + 3,
      pop: season === "spring" ? 35 : 10,
      condition:
        season === "winter"
          ? "snow"
          : season === "summer"
            ? "clear"
            : season === "spring"
              ? "rain"
              : "wind",
      description: "수동 선택",
      icon: season === "winter" ? "13d" : season === "summer" ? "01d" : "03d",
      outfitRecommendation: "",
      estimated: true,
    };
    day.outfitRecommendation = recommendOutfitForDay(day);
    return day;
  });

  return {
    city: city || "목적지 미정",
    country: "",
    lat: 0,
    lon: 0,
    temp,
    feelsLike: temp,
    humidity: 50,
    description: "수동 선택",
    icon: "01d",
    condition:
      season === "winter"
        ? "snow"
        : season === "summer"
          ? "clear"
          : season === "spring"
            ? "rain"
            : "wind",
    windSpeed: 0,
    precipProbability: season === "spring" ? 30 : 0,
    forecast,
    tripStartDate: startDate,
    tripEndDate: endDate,
    tripDayCount: tripDates.length,
    season,
    avgTemp: temp,
    minTemp: temp - 3,
    maxTemp: temp + 3,
    rainy: season === "spring",
    snowy: season === "winter",
    cold: season === "winter" || season === "fall",
    hot: season === "summer",
    strongUv: season === "summer",
  };
}

export async function fetchWeatherForTrip(
  city: string,
  startDate: string,
  endDate: string
): Promise<WeatherSnapshot> {
  if (!API_KEY) {
    throw new Error(
      "API 키가 설정되지 않았습니다. .env.local에 NEXT_PUBLIC_OPENWEATHER_API_KEY를 추가해 주세요."
    );
  }

  const geo = await geocodeCity(city.trim());
  const tripDates = getTripDateRange(startDate, endDate);
  const today = formatDateKey(new Date());
  const forecastCutoff = formatDateKey(addDays(new Date(), 5));

  const [currentRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${geo.lat}&lon=${geo.lon}&appid=${API_KEY}&units=metric&lang=kr`
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${geo.lat}&lon=${geo.lon}&appid=${API_KEY}&units=metric&lang=kr`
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

export { durationFromDayCount };
