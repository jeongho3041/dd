"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  FileText,
  Package,
  Shirt,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PackingItemRow } from "@/components/packing/packing-item-row";
import type { Category, PackingItem } from "@/types/packing";
import { CATEGORY_LABELS } from "@/types/packing";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  clothing: Shirt,
  toiletries: Sparkles,
  electronics: Smartphone,
  documents: FileText,
  other: Package,
};

interface CategorySectionProps {
  category: Category;
  items: PackingItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function CategorySection({
  category,
  items,
  onToggle,
  onRemove,
}: CategorySectionProps) {
  if (items.length === 0) return null;

  const checked = items.filter((i) => i.checked).length;
  const Icon = CATEGORY_ICONS[category] ?? Briefcase;

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 rounded-2xl bg-card p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
    >
      <div className="mb-1 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon className="size-4" />
        </div>
        <h3 className="flex-1 text-base font-semibold">
          {CATEGORY_LABELS[category]}
        </h3>
        <span className="text-sm text-muted-foreground">
          {checked}/{items.length}
        </span>
      </div>

      <ul className="divide-y divide-border">
        {items.map((item) => (
          <PackingItemRow
            key={item.id}
            item={item}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </motion.section>
  );
}
