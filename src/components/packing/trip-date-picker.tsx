"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CARD_ICON_BG,
  CatIconFrame,
  CatIconImage,
  SQUARE_ICON_RADIUS_RATIO,
} from "@/components/packing/cat-icon-frame";
import { assetPath } from "@/lib/asset-path";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { ko } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatDateKey,
  formatDateLabel,
  getTripDayCount,
  isDateDisabled,
  isDateInRange,
  isRangeEnd,
  isRangeStart,
} from "@/lib/trip-dates";

interface TripDatePickerProps {
  startDate: string | null;
  endDate: string | null;
  onChange: (start: string, end: string | null) => void;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function TripDatePicker({
  startDate,
  endDate,
  onChange,
}: TripDatePickerProps) {
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));
  const [pickedDate, setPickedDate] = useState<string | null>(null);

  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(viewMonth), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(viewMonth), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [viewMonth]);

  const selectingEnd = !!startDate && !endDate;

  const handleSelect = (date: Date) => {
    if (isDateDisabled(date)) return;
    const key = formatDateKey(date);
    const selected = startOfDay(date);
    setPickedDate(key);

    if (startDate && endDate) {
      onChange(key, null);
      return;
    }

    if (!startDate) {
      onChange(key, null);
      return;
    }

    const start = startOfDay(parseISO(startDate));
    if (isBefore(selected, start)) {
      onChange(key, null);
      return;
    }
    onChange(startDate, key);
  };

  const dayCount =
    startDate && endDate ? getTripDayCount(startDate, endDate) : 0;

  const catMessage = !startDate
    ? pickedDate
      ? `${formatDateLabel(pickedDate, "M월 d일")} 출발이에요!`
      : null
    : selectingEnd
      ? pickedDate
        ? `${formatDateLabel(pickedDate, "M월 d일")}에 돌아와요!`
        : "돌아오는 날을 골라 주세요"
      : startDate && endDate
        ? "좋은 여행 되세요!"
        : null;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setViewMonth((m) => subMonths(m, 1))}
            className="flex size-9 items-center justify-center rounded-lg hover:bg-accent"
            aria-label="이전 달"
          >
            <ChevronLeft className="size-5" />
          </button>
          <span className="text-base font-semibold">
            {format(viewMonth, "yyyy년 M월", { locale: ko })}
          </span>
          <button
            type="button"
            onClick={() => setViewMonth((m) => addMonths(m, 1))}
            className="flex size-9 items-center justify-center rounded-lg hover:bg-accent"
            aria-label="다음 달"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="mb-2 grid grid-cols-7 gap-1">
          {WEEKDAYS.map((d) => (
            <div
              key={d}
              className="py-1 text-center text-xs font-medium text-muted-foreground"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date) => {
            const disabled = isDateDisabled(date);
            const inMonth = isSameMonth(date, viewMonth);
            const inRange = isDateInRange(date, startDate, endDate);
            const isStart = isRangeStart(date, startDate);
            const isEnd = isRangeEnd(date, endDate);
            const isSingle =
              startDate && endDate && startDate === endDate && isStart;
            const isPicked =
              pickedDate && formatDateKey(date) === pickedDate;

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={disabled || !inMonth}
                onClick={() => handleSelect(date)}
                className={cn(
                  "relative flex h-10 items-center justify-center rounded-lg text-sm transition-colors",
                  !inMonth && "invisible",
                  disabled && "cursor-not-allowed text-muted-foreground/40",
                  !disabled &&
                    inMonth &&
                    !inRange &&
                    !isStart &&
                    !isEnd &&
                    !isPicked &&
                    "text-foreground hover:bg-accent",
                  isPicked &&
                    !isStart &&
                    !isEnd &&
                    "ring-2 ring-primary/40 ring-offset-1",
                  inRange && !isStart && !isEnd && "bg-accent text-primary",
                  (isStart || isEnd) &&
                    "bg-primary font-semibold text-primary-foreground",
                  isSingle && "rounded-lg"
                )}
              >
                {format(date, "d")}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl bg-muted/80 px-3 py-2.5 text-sm">
          {!startDate && !pickedDate && (
            <span className="text-muted-foreground">출발일을 선택해 주세요</span>
          )}
          {selectingEnd && !pickedDate && startDate && (
            <span className="text-muted-foreground">
              돌아오는 날을 선택해 주세요
              <span className="mt-0.5 block text-xs">
                출발: {formatDateLabel(startDate)}
              </span>
            </span>
          )}
          {startDate && endDate && (
            <span>
              <span className="font-medium text-primary">
                {formatDateLabel(startDate)}
              </span>
              {" → "}
              <span className="font-medium text-primary">
                {formatDateLabel(endDate)}
              </span>
              <span className="ml-2 text-muted-foreground">({dayCount}일)</span>
            </span>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {(pickedDate || (startDate && !endDate)) && (
          <motion.div
            key={pickedDate ?? startDate}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="flex items-center gap-4 rounded-2xl border-2 border-primary/20 bg-accent/50 p-4"
          >
            <CatIconFrame
              size={88}
              className="shrink-0"
              radiusRatio={SQUARE_ICON_RADIUS_RATIO}
              style={{ backgroundColor: CARD_ICON_BG }}
            >
              <CatIconImage
                src={`${assetPath("/images/calendar-cat.png")}?v=9`}
                alt=""
                size={88}
                priority
                fit="cover"
              />
            </CatIconFrame>
            <p className="text-sm font-medium leading-snug text-foreground">
              {catMessage ?? formatDateLabel(pickedDate ?? startDate!, "M월 d일")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
