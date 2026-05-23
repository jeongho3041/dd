import { PACKING_CATALOG } from "@/data/packing-catalog";
import { getWeatherExtraItems } from "@/data/weather-items";
import { formatDateLabel } from "@/lib/trip-dates";
import type {
  PackingItem,
  TripPreferences,
} from "@/types/packing";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[/\s]+/g, "-")
    .replace(/[^a-z0-9가-힣-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function matchesFilter(
  prefs: TripPreferences,
  item: (typeof PACKING_CATALOG)[number]
): boolean {
  if (item.essential) return true;

  const hasTripFilter = item.tripTypes && item.tripTypes.length > 0;
  const hasSeasonFilter = item.seasons && item.seasons.length > 0;
  const hasDurationFilter = item.durations && item.durations.length > 0;
  const hasCompanionFilter = item.companions && item.companions.length > 0;

  if (!hasTripFilter && !hasSeasonFilter && !hasDurationFilter && !hasCompanionFilter) {
    return true;
  }

  const tripMatch = !hasTripFilter || item.tripTypes!.includes(prefs.tripType);
  const season = prefs.weather?.season ?? prefs.season;
  const seasonMatch = !hasSeasonFilter || item.seasons!.includes(season);
  const durationMatch =
    !hasDurationFilter || item.durations!.includes(prefs.duration);
  const companionMatch =
    !hasCompanionFilter || item.companions!.includes(prefs.companion);

  return tripMatch && seasonMatch && durationMatch && companionMatch;
}

export function generateList(
  prefs: TripPreferences,
  existingCustomItems: PackingItem[] = []
): PackingItem[] {
  const seen = new Set<string>();
  const items: PackingItem[] = [];

  const addItem = (name: string, category: PackingItem["category"], isCustom = false) => {
    let id = slugify(name);
    let suffix = 1;
    while (seen.has(id)) {
      id = `${slugify(name)}-${suffix++}`;
    }
    seen.add(id);
    const existing = existingCustomItems.find((i) => i.id === id);
    items.push({
      id,
      name,
      category,
      checked: existing?.checked ?? false,
      isCustom,
    });
  };

  for (const catalogItem of PACKING_CATALOG) {
    if (matchesFilter(prefs, catalogItem)) {
      addItem(catalogItem.name, catalogItem.category);
    }
  }

  if (prefs.weather) {
    const extras = getWeatherExtraItems({
      rainy: prefs.weather.rainy,
      cold: prefs.weather.cold,
      snowy: prefs.weather.snowy,
      strongUv: prefs.weather.strongUv,
      hot: prefs.weather.hot,
    });
    for (const extra of extras) {
      addItem(extra.name, extra.category);
    }

    for (const day of prefs.weather.forecast ?? []) {
      if (day.outfitRecommendation) {
        addItem(
          `${formatDateLabel(day.date, "M/d")} 복장: ${day.outfitRecommendation}`,
          "clothing"
        );
      }
    }
  }

  for (const custom of existingCustomItems) {
    if (!seen.has(custom.id)) {
      seen.add(custom.id);
      items.push({ ...custom, isCustom: true });
    }
  }

  return items;
}

export function regenerateList(
  prefs: TripPreferences,
  currentItems: PackingItem[]
): PackingItem[] {
  const customItems = currentItems.filter((i) => i.isCustom);
  return generateList(prefs, customItems);
}
