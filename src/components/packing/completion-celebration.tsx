"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  CatIconFrame,
  CatIconImage,
  SQUARE_ICON_RADIUS_RATIO,
} from "@/components/packing/cat-icon-frame";
import { assetPath } from "@/lib/asset-path";
import { Button } from "@/components/ui/button";

const COMPLETE_ICON_SIZE = 128;

interface CompletionCelebrationProps {
  show: boolean;
  onDismiss: () => void;
}

export function CompletionCelebration({
  show,
  onDismiss,
}: CompletionCelebrationProps) {
  useEffect(() => {
    if (!show) return;
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#3182F6", "#6BA3F7", "#E8F3FF"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#3182F6", "#6BA3F7", "#E8F3FF"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5 backdrop-blur-sm"
          onClick={onDismiss}
          role="presentation"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-sm rounded-3xl bg-card p-8 text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
              className="mx-auto mb-4"
            >
              <CatIconFrame
                size={COMPLETE_ICON_SIZE}
                className="mx-auto"
                radiusRatio={SQUARE_ICON_RADIUS_RATIO}
              >
                <CatIconImage
                  src={`${assetPath("/images/complete-cat.png")}?v=9`}
                  alt=""
                  size={COMPLETE_ICON_SIZE}
                  priority
                  fit="cover"
                />
              </CatIconFrame>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-2xl font-bold"
            >
              짐 싸기 완료!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-2 text-muted-foreground"
            >
              모든 짐을 챙겼어요. 즐거운 여행 되세요!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-6"
            >
              <Button
                className="h-12 w-full rounded-xl text-base font-semibold"
                onClick={onDismiss}
              >
                확인
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
