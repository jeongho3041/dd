"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Loader2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CompanionOptionCard,
  TripTypeOptionCard,
  WeatherSeasonChipOption,
} from "@/components/packing/option-card";
import { WeatherCard } from "@/components/packing/weather-card";
import { TripDatePicker } from "@/components/packing/trip-date-picker";
import { fetchWeatherForTrip } from "@/lib/weather-client";
import { durationFromDayCount, manualSeasonSnapshot } from "@/lib/weather";
import { getTripDayCount } from "@/lib/trip-dates";
import type { Season, TripPreferences } from "@/types/packing";
import {
  COMPANION_OPTIONS,
  SEASON_OPTIONS,
  TRIP_TYPE_OPTIONS,
} from "@/types/packing";
import type { WeatherSnapshot } from "@/types/weather";

const STEPS = [
  { title: "어떤 여행인가요?", subtitle: "여행 유형을 선택해 주세요" },
  { title: "언제 떠나시나요?", subtitle: "달력에서 출발일과 돌아오는 날을 선택해 주세요" },
  { title: "어디로 떠나시나요?", subtitle: "선택한 날짜마다 날씨와 복장을 알려드려요" },
  { title: "누구와 함께인가요?", subtitle: "동행 인원을 선택해 주세요" },
];

export interface SetupResult {
  prefs: TripPreferences;
}

interface SetupWizardProps {
  step: number;
  onStepChange: (step: number) => void;
  onComplete: (result: SetupResult) => void;
}

export function SetupWizard({ step, onStepChange, onComplete }: SetupWizardProps) {
  const [tripType, setTripType] = useState<TripPreferences["tripType"] | undefined>();
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [companion, setCompanion] = useState<TripPreferences["companion"] | undefined>();
  const [destination, setDestination] = useState("");
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [weatherSource, setWeatherSource] = useState<"api" | "manual">("api");
  const [manualSeason, setManualSeason] = useState<Season | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFallback, setShowFallback] = useState(false);

  const hasValidDates =
    !!startDate && !!endDate && getTripDayCount(startDate, endDate) >= 1;

  const fetchWeather = async () => {
    if (!destination.trim() || !startDate || !endDate) return;
    setLoading(true);
    setError(null);
    setShowFallback(false);
    try {
      const snapshot = await fetchWeatherForTrip(
        destination,
        startDate,
        endDate
      );
      setWeather(snapshot);
      setWeatherSource("api");
      setManualSeason(undefined);
    } catch (e) {
      setWeather(null);
      setError(e instanceof Error ? e.message : "날씨를 불러오지 못했습니다.");
      setShowFallback(true);
    } finally {
      setLoading(false);
    }
  };

  const applyManualSeason = (season: Season) => {
    if (!startDate || !endDate) return;
    setManualSeason(season);
    setWeather(manualSeasonSnapshot(destination, season, startDate, endDate));
    setWeatherSource("manual");
    setError(null);
  };

  const canNext =
    step === 0
      ? !!tripType
      : step === 1
        ? hasValidDates
        : step === 2
          ? !!destination.trim() && !!weather
          : !!companion;

  const handleNext = async () => {
    if (step === 2 && !weather) {
      await fetchWeather();
      return;
    }
    if (step < 3) {
      onStepChange(step + 1);
      return;
    }
    if (tripType && startDate && endDate && companion && weather) {
      const dayCount = getTripDayCount(startDate, endDate);
      onComplete({
        prefs: {
          tripType,
          startDate,
          endDate,
          duration: durationFromDayCount(dayCount),
          companion,
          destination: destination.trim(),
          season: weather.season,
          weather,
          weatherSource,
        },
      });
    }
  };

  const handleDateChange = (start: string, end: string | null) => {
    setStartDate(start);
    setEndDate(end);
    setWeather(null);
    setError(null);
  };

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] flex-col">
      <div className="mb-6">
        <div className="mb-3 flex gap-1.5">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {step + 1} / {STEPS.length}
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          {STEPS[step].title}
        </h2>
        <p className="mt-1 text-muted-foreground">{STEPS[step].subtitle}</p>
      </div>

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div className="grid gap-3">
                {TRIP_TYPE_OPTIONS.map((opt) => (
                  <TripTypeOptionCard
                    key={opt.id}
                    tripType={opt.id}
                    label={opt.label}
                    description={opt.description}
                    selected={tripType === opt.id}
                    onClick={() => setTripType(opt.id)}
                  />
                ))}
              </div>
            )}
            {step === 1 && (
              <TripDatePicker
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateChange}
              />
            )}
            {step === 2 && (
              <div className="space-y-4">
                <div className="relative">
                  <MapPin className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="예: Seoul, Tokyo, Paris"
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      setWeather(null);
                      setError(null);
                    }}
                    className="h-12 rounded-xl pl-10 text-base"
                  />
                </div>

                {hasValidDates && (
                  <p className="text-sm text-muted-foreground">
                    {startDate} ~ {endDate} ({getTripDayCount(startDate!, endDate!)}일)
                  </p>
                )}

                <Button
                  variant="outline"
                  className="h-11 w-full rounded-xl"
                  disabled={!destination.trim() || !hasValidDates || loading}
                  onClick={fetchWeather}
                >
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      날씨 불러오는 중…
                    </>
                  ) : (
                    "날씨·복장 불러오기"
                  )}
                </Button>

                {error && (
                  <div className="flex gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                    <AlertCircle className="size-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {weather && (
                  <WeatherCard
                    weather={weather}
                    cityLabel={`${weather.city}${weather.country ? `, ${weather.country}` : ""}`}
                  />
                )}

                {(showFallback || error) && hasValidDates && (
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="mb-3 text-sm font-medium text-foreground">
                      날씨를 불러오지 못했어요. 계절을 직접 선택해 주세요
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {SEASON_OPTIONS.map((opt) => (
                        <WeatherSeasonChipOption
                          key={opt.id}
                          season={opt.id}
                          label={opt.label}
                          selected={manualSeason === opt.id}
                          onClick={() => applyManualSeason(opt.id)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            {step === 3 && (
              <div className="grid gap-3">
                {COMPANION_OPTIONS.map((opt) => (
                  <CompanionOptionCard
                    key={opt.id}
                    companion={opt.id}
                    label={opt.label}
                    description={opt.description}
                    selected={companion === opt.id}
                    onClick={() => setCompanion(opt.id)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="sticky bottom-0 mt-6 bg-background pb-4 pt-2">
        <Button
          className="h-12 w-full rounded-xl text-base font-semibold"
          size="lg"
          disabled={!canNext || loading}
          onClick={handleNext}
        >
          {step < 3
            ? step === 2 && !weather
              ? "날씨 확인 후 다음"
              : "다음"
            : "목록 만들기"}
        </Button>
      </div>
    </div>
  );
}
