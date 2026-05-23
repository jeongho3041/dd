"use client";

import { motion } from "framer-motion";
import { DailyWeatherList } from "@/components/packing/daily-weather-list";
import {
  WeatherCatIcon,
  WEATHER_CONDITION_LABELS,
} from "@/components/packing/weather-cat-icon";
import { formatDateLabel } from "@/lib/trip-dates";
import type { WeatherSnapshot } from "@/types/weather";

interface WeatherCardProps {
  weather: WeatherSnapshot;
  showDaily?: boolean;
  cityLabel?: string;
}

export function WeatherCard({
  weather,
  showDaily = true,
  cityLabel,
}: WeatherCardProps) {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-start gap-3">
          <WeatherCatIcon condition={weather.condition} size={72} />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground">
              {weather.city}
              {weather.country ? `, ${weather.country}` : ""}
            </p>
            <p className="text-3xl font-bold tracking-tight">
              {weather.temp}°
              <span className="ml-1 text-lg font-normal text-muted-foreground">
                체감 {weather.feelsLike}°
              </span>
            </p>
            <p className="mt-0.5 text-sm capitalize text-foreground">
              {weather.description} ·{" "}
              {WEATHER_CONDITION_LABELS[weather.condition]}
            </p>
            {weather.tripStartDate && weather.tripEndDate && (
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDateLabel(weather.tripStartDate, "M월 d일")} ~{" "}
                {formatDateLabel(weather.tripEndDate, "M월 d일")} ·{" "}
                {weather.tripDayCount}일
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-xl bg-accent/60 px-3 py-2">
            <WeatherCatIcon
              condition={weather.rainy ? "rain" : "cloudy"}
              size={40}
            />
            <div>
              <p className="text-xs text-muted-foreground">최대 강수</p>
              <p className="text-sm font-semibold">{weather.precipProbability}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-accent/60 px-3 py-2">
            <WeatherCatIcon condition={weather.condition} size={40} />
            <div>
              <p className="text-xs text-muted-foreground">기간 기온</p>
              <p className="text-sm font-semibold">
                {weather.minTemp}° ~ {weather.maxTemp}°
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {showDaily && (weather.forecast?.length ?? 0) > 0 && (
        <DailyWeatherList days={weather.forecast ?? []} cityLabel={cityLabel} />
      )}
    </div>
  );
}
