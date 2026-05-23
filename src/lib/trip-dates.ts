import {
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  format,
  isAfter,
  isBefore,
  isSameDay,
  parseISO,
  startOfDay,
} from "date-fns";
import { ko } from "date-fns/locale";
import type { TripDuration } from "@/types/packing";

export function formatDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatDateLabel(dateStr: string, pattern = "M월 d일 (EEE)"): string {
  return format(parseISO(dateStr), pattern, { locale: ko });
}

export function getTripDayCount(startDate: string, endDate: string): number {
  return differenceInCalendarDays(parseISO(endDate), parseISO(startDate)) + 1;
}

export function getTripDateRange(startDate: string, endDate: string): string[] {
  return eachDayOfInterval({
    start: parseISO(startDate),
    end: parseISO(endDate),
  }).map(formatDateKey);
}

export function durationFromDayCount(days: number): TripDuration {
  if (days <= 3) return "short";
  if (days <= 7) return "medium";
  return "long";
}

export function isDateInRange(
  date: Date,
  start: string | null,
  end: string | null
): boolean {
  if (!start) return false;
  const d = startOfDay(date);
  const startD = startOfDay(parseISO(start));
  if (!end) return false;
  const endD = startOfDay(parseISO(end));
  return !isBefore(d, startD) && !isAfter(d, endD);
}

export function isRangeStart(date: Date, start: string | null): boolean {
  return !!start && isSameDay(date, parseISO(start));
}

export function isRangeEnd(date: Date, end: string | null): boolean {
  return !!end && isSameDay(date, parseISO(end));
}

export function isDateDisabled(date: Date): boolean {
  return isBefore(startOfDay(date), startOfDay(new Date()));
}

export function clampEndDate(startDate: string, endDate: string, maxDays = 14): string {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const maxEnd = addDays(start, maxDays - 1);
  if (isAfter(end, maxEnd)) return formatDateKey(maxEnd);
  return endDate;
}
