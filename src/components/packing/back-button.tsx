"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  onClick: () => void;
  className?: string;
  label?: string;
}

export function BackButton({
  onClick,
  className,
  label = "뒤로",
}: BackButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      aria-label={label}
      className={cn(
        "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent",
        className
      )}
    >
      <ChevronLeft className="size-6" strokeWidth={2.5} />
    </motion.button>
  );
}
