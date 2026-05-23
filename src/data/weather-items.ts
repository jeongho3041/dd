import type { Category } from "@/types/packing";

export interface WeatherExtraItem {
  name: string;
  category: Category;
}

export function getWeatherExtraItems(flags: {
  rainy: boolean;
  cold: boolean;
  snowy: boolean;
  strongUv: boolean;
  hot: boolean;
}): WeatherExtraItem[] {
  const items: WeatherExtraItem[] = [];
  const seen = new Set<string>();

  const add = (list: WeatherExtraItem[]) => {
    for (const item of list) {
      if (!seen.has(item.name)) {
        seen.add(item.name);
        items.push(item);
      }
    }
  };

  if (flags.rainy) {
    add([
      { name: "우산", category: "other" },
      { name: "방수 재킷", category: "clothing" },
      { name: "방수 신발", category: "clothing" },
    ]);
  }
  if (flags.cold) {
    add([
      { name: "패딩/두꺼운 외투", category: "clothing" },
      { name: "핫팩", category: "other" },
      { name: "장갑", category: "clothing" },
    ]);
  }
  if (flags.snowy) {
    add([
      { name: "방한 부츠", category: "clothing" },
      { name: "목도리", category: "clothing" },
    ]);
  }
  if (flags.strongUv) {
    add([
      { name: "선크림 (SPF50+)", category: "toiletries" },
      { name: "선글라스", category: "clothing" },
      { name: "모자/캡", category: "clothing" },
    ]);
  }
  if (flags.hot) {
    add([
      { name: "휴대용 선풍기", category: "electronics" },
      { name: "얇은 여벌 옷", category: "clothing" },
    ]);
  }

  return items;
}
