import type { ForecastDay } from "@/types/weather";

export function recommendOutfitForDay(day: ForecastDay): string {
  const avg = (day.tempMin + day.tempMax) / 2;

  if (day.condition === "snow" || day.tempMax <= 0) {
    return "패딩·기모 이너, 방한 부츠, 장갑";
  }
  if (day.tempMax <= 5) {
    return "두꺼운 코트, 히트텍, 머플러";
  }
  if (day.tempMax <= 10) {
    return "코트·패딩, 니트, 목도리";
  }
  if (day.pop >= 50 || day.condition === "rain" || day.condition === "storm") {
    return "방수 재킷, 우산, 방수 신발, 빠른 건조 소재";
  }
  if (day.tempMax >= 30 || (day.condition === "clear" && avg >= 28)) {
    return "민소매·반팔, 반바지, 통풍 좋은 린넨";
  }
  if (day.condition === "clear" && day.tempMax >= 24) {
    return "반팔·얇은 셔츠, 선크림·모자·선글라스 필수";
  }
  if (day.tempMax >= 22) {
    return "반팔 또는 얇은 긴팔, 가벼운 바지";
  }
  if (day.tempMax >= 15) {
    return "긴팔, 가벼운 자켓·가디건";
  }
  if (day.condition === "cloudy") {
    return "레이어드, 얇은 아우터, 실내·실외 온도차 대비";
  }
  return "티셔츠, 가벼운 아우터, 편한 신발";
}
