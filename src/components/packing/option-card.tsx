"use client";

import { motion } from "framer-motion";
import { CompanionIcon } from "@/components/packing/companion-icon";
import { TripTypeIcon } from "@/components/packing/trip-type-icon";
import {
  SEASON_WEATHER_ICON,
  WeatherCatIcon,
} from "@/components/packing/weather-cat-icon";
import type { Companion, Season, TripType } from "@/types/packing";
import { cn } from "@/lib/utils";

interface TripTypeOptionCardProps {
  selected: boolean;
  onClick: () => void;
  tripType: TripType;
  label: string;
  description?: string;
  className?: string;
}

export function TripTypeOptionCard({
  selected,
  onClick,
  tripType,
  label,
  description,
  className,
}: TripTypeOptionCardProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 rounded-2xl border-2 bg-card p-4 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors",
        selected
          ? "border-primary bg-accent"
          : "border-transparent hover:border-border",
        className
      )}
    >
      <TripTypeIcon type={tripType} size={80} />
      <div className="min-w-0 flex-1">
        <span className="text-base font-semibold text-foreground">{label}</span>
        {description && (
          <span className="mt-0.5 block text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </div>
    </motion.button>
  );
}

interface CompanionOptionCardProps {
  selected: boolean;
  onClick: () => void;
  companion: Companion;
  label: string;
  description?: string;
  className?: string;
}

export function CompanionOptionCard({
  selected,
  onClick,
  companion,
  label,
  description,
  className,
}: CompanionOptionCardProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 rounded-2xl border-2 bg-card p-4 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors",
        selected
          ? "border-primary bg-accent"
          : "border-transparent hover:border-border",
        className
      )}
    >
      <CompanionIcon companion={companion} size={80} />
      <div className="min-w-0 flex-1">
        <span className="text-base font-semibold text-foreground">{label}</span>
        {description && (
          <span className="mt-0.5 block text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </div>
    </motion.button>
  );
}

interface OptionCardProps {
  selected: boolean;
  onClick: () => void;
  emoji: string;
  label: string;
  description?: string;
  className?: string;
}

export function OptionCard({
  selected,
  onClick,
  emoji,
  label,
  description,
  className,
}: OptionCardProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "flex w-full flex-col items-start gap-1 rounded-2xl border-2 bg-card p-4 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors",
        selected
          ? "border-primary bg-accent"
          : "border-transparent hover:border-border",
        className
      )}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="text-base font-semibold text-foreground">{label}</span>
      {description && (
        <span className="text-sm text-muted-foreground">{description}</span>
      )}
    </motion.button>
  );
}

interface WeatherSeasonChipOptionProps {
  selected: boolean;
  onClick: () => void;
  season: Season;
  label: string;
}

export function WeatherSeasonChipOption({
  selected,
  onClick,
  season,
  label,
}: WeatherSeasonChipOptionProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={cn(
        "flex flex-1 flex-col items-center gap-1.5 rounded-xl border-2 px-3 py-3 transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground"
      )}
    >
      <WeatherCatIcon
        condition={SEASON_WEATHER_ICON[season]}
        size={48}
        className={selected ? "brightness-110" : undefined}
      />
      <span className="text-sm font-semibold">{label}</span>
    </motion.button>
  );
}

interface ChipOptionProps {
  selected: boolean;
  onClick: () => void;
  label: string;
  sub?: string;
  emoji?: string;
}

export function ChipOption({
  selected,
  onClick,
  label,
  sub,
  emoji,
}: ChipOptionProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={cn(
        "flex flex-1 flex-col items-center gap-1 rounded-xl border-2 px-4 py-3 transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground"
      )}
    >
      {emoji && <span className="text-xl">{emoji}</span>}
      <span className="text-sm font-semibold">{label}</span>
      {sub && (
        <span
          className={cn(
            "text-xs",
            selected ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {sub}
        </span>
      )}
    </motion.button>
  );
}
