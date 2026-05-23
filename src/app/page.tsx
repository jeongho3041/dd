"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BackButton } from "@/components/packing/back-button";
import { SetupWizard } from "@/components/packing/setup-wizard";
import { ChecklistView } from "@/components/packing/checklist-view";
import { usePackingStore } from "@/hooks/use-packing-store";

export default function HomePage() {
  const [setupStep, setSetupStep] = useState(0);
  const {
    state,
    isHydrated,
    progress,
    isComplete,
    completeSetup,
    toggleItem,
    removeItem,
    addItem,
    resetTrip,
    dismissCelebration,
  } = usePackingStore();

  if (!isHydrated) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md items-center justify-center px-5 md:max-w-lg">
        <div className="size-8 animate-pulse rounded-full bg-primary/30" />
      </main>
    );
  }

  const showBack = state.setupComplete || setupStep > 0;

  const handleBack = () => {
    if (state.setupComplete) {
      if (
        !confirm(
          "처음 화면으로 돌아가면 목록과 진행 상황이 초기화됩니다. 계속할까요?"
        )
      ) {
        return;
      }
      resetTrip();
      setSetupStep(0);
      return;
    }
    if (setupStep > 0) {
      setSetupStep((s) => s - 1);
    }
  };

  const handleCompleteSetup = (prefs: Parameters<typeof completeSetup>[0]) => {
    completeSetup(prefs);
    setSetupStep(0);
  };

  const handleReset = () => {
    resetTrip();
    setSetupStep(0);
  };

  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 pb-8 md:max-w-lg">
      <header className="pt-8 pb-6">
        <div className="flex items-start gap-1">
          {showBack && (
            <BackButton
              onClick={handleBack}
              label={state.setupComplete ? "처음 화면으로" : "이전 단계"}
            />
          )}
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold leading-tight tracking-tight">
              짐싸기
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              조건에 맞는 짐 목록을 추천하고, 하나씩 체크해 보세요
            </p>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!state.setupComplete ? (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <SetupWizard
              step={setupStep}
              onStepChange={setSetupStep}
              onComplete={({ prefs }) => handleCompleteSetup(prefs)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="checklist"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <ChecklistView
              items={state.items}
              preferences={state.preferences}
              progress={progress}
              isComplete={isComplete}
              celebrationShown={state.celebrationShown}
              onToggle={toggleItem}
              onRemove={removeItem}
              onAdd={addItem}
              onReset={handleReset}
              onDismissCelebration={dismissCelebration}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
