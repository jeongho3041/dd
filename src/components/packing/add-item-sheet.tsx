"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/packing";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/types/packing";

interface AddItemSheetProps {
  onAdd: (name: string, category: Category) => void;
}

export function AddItemSheet({ onAdd }: AddItemSheetProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("other");

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd(name, category);
    setName("");
    setCategory("other");
    setOpen(false);
  };

  return (
    <>
      <Button
        type="button"
        className="pointer-events-auto fixed bottom-6 left-1/2 z-30 h-12 -translate-x-1/2 rounded-full px-6 shadow-lg"
        size="lg"
        onClick={() => setOpen(true)}
      >
        <Plus className="size-5" />
        직접 추가
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle>짐 직접 추가</SheetTitle>
            <SheetDescription>
              빠뜨린 물건이 있다면 카테고리와 함께 추가해 보세요.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-4 px-4">
            <div className="space-y-2">
              <Label htmlFor="item-name">항목 이름</Label>
              <Input
                id="item-name"
                placeholder="예: 우산, 선글라스"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label>카테고리</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_ORDER.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                      category === cat
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground"
                    )}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <SheetFooter>
            <Button
              className="h-12 w-full rounded-xl text-base"
              onClick={handleAdd}
              disabled={!name.trim()}
            >
              추가하기
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
