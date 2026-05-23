"use client";

import { motion } from "framer-motion";
import {
  WeatherCatIcon,
  WEATHER_CONDITION_LABELS,
} from "@/components/packing/weather-cat-icon";
import { formatDateLabel } from "@/lib/trip-dates";
import type { ForecastDay } from "@/types/weather";

interface DailyWeatherListProps {
  days: ForecastDay[];
  cityLabel?: string;
}

export function DailyWeatherList({ days, cityLabel }: DailyWeatherListProps) {
  return (
    <div className="space-y-3">
      {cityLabel && (
        <p className="text-sm font-medium text-muted-foreground">
          {cityLabel} · 여행 기간 일별 날씨 & 복장
        </p>
      )}
      {days.map((day, i) => (
        <motion.div
          key={day.date}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className="rounded-2xl bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-start gap-3">
            <WeatherCatIcon condition={day.condition} size={64} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold">
                  {formatDateLabel(day.date, "M월 d일 EEE")}
                </p>
                {day.estimated && (
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                    추정
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground capitalize">
                {day.description} · {WEATHER_CONDITION_LABELS[day.condition]}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-foreground">
                  {Math.round(day.tempMin)}° ~ {Math.round(day.tempMax)}°
                </span>
                <span className="ml-2 text-primary">강수 {day.pop}%</span>
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-accent/50 px-3 py-2.5">
            <p className="text-xs font-medium text-primary">추천 복장</p>
            <p className="mt-0.5 text-sm text-foreground">
              {day.outfitRecommendation}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
