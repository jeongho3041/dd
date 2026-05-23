import type { WeatherSnapshot } from "@/types/weather";

export async function fetchWeatherForTrip(
  city: string,
  startDate: string,
  endDate: string
): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    city: city.trim(),
    startDate,
    endDate,
  });

  const res = await fetch(`/api/weather?${params.toString()}`);

  if (!res.ok) {
    let message = "날씨를 불러오지 못했습니다.";
    try {
      const body = (await res.json()) as { error?: string };
      if (body.error) message = body.error;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  return res.json() as Promise<WeatherSnapshot>;
}
