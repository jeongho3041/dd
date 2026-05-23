"use client";

import { useMemo } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddItemSheet } from "@/components/packing/add-item-sheet";
import { CategorySection } from "@/components/packing/category-section";
import { CompletionCelebration } from "@/components/packing/completion-celebration";
import { ProgressHeader } from "@/components/packing/progress-header";
import { WeatherCard } from "@/components/packing/weather-card";
import { formatDateLabel } from "@/lib/trip-dates";
import type { Category, PackingItem, TripPreferences } from "@/types/packing";
import {
  CATEGORY_ORDER,
  COMPANION_OPTIONS,
  TRIP_TYPE_OPTIONS,
} from "@/types/packing";

interface ChecklistViewProps {
  items: PackingItem[];
  preferences: TripPreferences | null;
  progress: number;
  isComplete: boolean;
  celebrationShown: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (name: string, category: Category) => void;
  onReset: () => void;
  onDismissCelebration: () => void;
}

export function ChecklistView({
  items,
  preferences,
  progress,
  isComplete,
  celebrationShown,
  onToggle,
  onRemove,
  onAdd,
  onReset,
  onDismissCelebration,
}: ChecklistViewProps) {
  const checked = items.filter((i) => i.checked).length;

  const itemsByCategory = useMemo(() => {
    const map = Object.fromEntries(
      CATEGORY_ORDER.map((c) => [c, [] as PackingItem[]])
    ) as Record<Category, PackingItem[]>;
    for (const item of items) {
      map[item.category].push(item);
    }
    return map;
  }, [items]);

  const tripLabel = preferences
    ? [
        preferences.destination,
        preferences.startDate && preferences.endDate
          ? `${formatDateLabel(preferences.startDate, "M/d")}~${formatDateLabel(preferences.endDate, "M/d")}`
          : null,
        TRIP_TYPE_OPTIONS.find((o) => o.id === preferences.tripType)?.label,
        COMPANION_OPTIONS.find((o) => o.id === preferences.companion)?.label,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  const showCelebration = isComplete && !celebrationShown;

  return (
    <>
      <ProgressHeader progress={progress} checked={checked} total={items.length} />

      {preferences?.weather && (
        <div className="mb-4">
          <WeatherCard weather={preferences.weather} showDaily />
          {preferences.weatherSource === "manual" && (
            <p className="mt-2 text-center text-xs text-muted-foreground">
              수동 선택한 계절 기준으로 추천되었습니다
            </p>
          )}
        </div>
      )}

      {preferences && (
        <p className="mb-4 text-sm text-muted-foreground">{tripLabel}</p>
      )}

      <div className="relative z-0 space-y-0 pb-28">
        {CATEGORY_ORDER.map((category) => (
          <CategorySection
            key={category}
            category={category}
            items={itemsByCategory[category]}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </div>

      <div className="mb-4 flex justify-center">
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => {
            if (confirm("여행 조건을 다시 선택하면 목록이 초기화됩니다. 계속할까요?")) {
              onReset();
            }
          }}
        >
          <RotateCcw className="size-4" />
          여행 조건 다시 선택
        </Button>
      </div>

      <AddItemSheet onAdd={onAdd} />

      <CompletionCelebration
        show={showCelebration}
        onDismiss={onDismissCelebration}
      />
    </>
  );
}
