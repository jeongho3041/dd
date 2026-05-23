import type { PackingState } from "@/types/packing";
import type { WeatherCondition, WeatherSnapshot } from "@/types/weather";

const STORAGE_KEY = "packing-checklist-v2";

const WEATHER_CONDITIONS: WeatherCondition[] = [
  "clear",
  "cloudy",
  "rain",
  "snow",
  "wind",
  "storm",
];

function normalizeWeather(raw: unknown): WeatherSnapshot | null {
  if (!raw || typeof raw !== "object") return null;
  const w = raw as WeatherSnapshot;
  const condition = WEATHER_CONDITIONS.includes(w.condition)
    ? w.condition
    : "cloudy";

  return {
    ...w,
    condition,
    forecast: Array.isArray(w.forecast) ? w.forecast : [],
    precipProbability: Number(w.precipProbability) || 0,
    temp: Number(w.temp) || 0,
    feelsLike: Number(w.feelsLike) || 0,
    minTemp: Number(w.minTemp) || 0,
    maxTemp: Number(w.maxTemp) || 0,
  };
}
export const DEFAULT_STATE: PackingState = {
  preferences: null,
  items: [],
  setupComplete: false,
  celebrationShown: false,
};

export function loadState(): PackingState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem("packing-checklist-v1");
    }
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as PackingState;
    const prefs = parsed.preferences;
    const migratedPrefs = prefs
      ? {
          ...prefs,
          destination: prefs.destination ?? "",
          startDate:
            prefs.startDate ??
            new Date().toISOString().slice(0, 10),
          endDate:
            prefs.endDate ??
            new Date().toISOString().slice(0, 10),
          duration: prefs.duration ?? "short",
          weather: normalizeWeather(prefs.weather),
          weatherSource: prefs.weatherSource ?? ("manual" as const),
        }
      : null;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      preferences: migratedPrefs,
      items: parsed.items ?? [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: PackingState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}
