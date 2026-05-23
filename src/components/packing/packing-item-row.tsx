"use client";

import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PackingItem } from "@/types/packing";

interface PackingItemRowProps {
  item: PackingItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function PackingItemRow({ item, onToggle, onRemove }: PackingItemRowProps) {
  return (
    <li className="list-none">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onToggle(item.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle(item.id);
          }
        }}
        className="flex cursor-pointer items-center gap-3 py-3 outline-none select-none active:opacity-80"
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
            item.checked
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card"
          )}
          aria-hidden
        >
          {item.checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>

        <span
          className={cn(
            "flex-1 text-base transition-colors",
            item.checked && "text-muted-foreground line-through"
          )}
        >
          {item.name}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(item.id);
          }}
          className="relative z-10 shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive"
          aria-label="삭제"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}
