import { NextResponse } from "next/server";
import { fetchWeatherForTrip } from "@/lib/weather-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  if (!city?.trim() || !startDate || !endDate) {
    return NextResponse.json(
      { error: "city, startDate, endDate가 필요합니다." },
      { status: 400 }
    );
  }

  try {
    const snapshot = await fetchWeatherForTrip(city, startDate, endDate);
    return NextResponse.json(snapshot);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "날씨를 불러오지 못했습니다.";
    const status = message.includes("API 키") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
