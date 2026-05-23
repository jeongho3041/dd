"use client";

import { motion } from "framer-motion";

interface ProgressHeaderProps {
  progress: number;
  checked: number;
  total: number;
}

export function ProgressHeader({ progress, checked, total }: ProgressHeaderProps) {
  return (
    <div className="sticky top-0 z-10 -mx-5 bg-background/95 px-5 pb-4 pt-2 backdrop-blur-sm">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <p className="text-sm text-muted-foreground">짐 싸기 진행률</p>
          <p className="text-3xl font-bold tracking-tight text-primary">
            {progress}%
          </p>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          {checked} / {total}
        </p>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-primary"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}
