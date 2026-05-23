"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { generateList } from "@/lib/recommendations";
import { DEFAULT_STATE, loadState, saveState } from "@/lib/storage";
import type {
  Category,
  PackingItem,
  PackingState,
  TripPreferences,
} from "@/types/packing";

export function usePackingStore() {
  const [state, setState] = useState<PackingState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveState(state);
  }, [state, isHydrated]);

  const progress = useMemo(() => {
    if (state.items.length === 0) return 0;
    const checked = state.items.filter((i) => i.checked).length;
    return Math.round((checked / state.items.length) * 100);
  }, [state.items]);

  const isComplete = useMemo(
    () => state.items.length > 0 && progress === 100,
    [state.items.length, progress]
  );

  const completeSetup = useCallback((prefs: TripPreferences) => {
    const normalized: TripPreferences = {
      ...prefs,
      season: prefs.weather?.season ?? prefs.season,
    };
    const items = generateList(normalized);
    setState({
      preferences: normalized,
      items,
      setupComplete: true,
      celebrationShown: false,
    });
  }, []);

  const toggleItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  }, []);

  const addItem = useCallback((name: string, category: Category) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = `custom-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { id, name: trimmed, category, checked: false, isCustom: true },
      ],
    }));
  }, []);

  const resetTrip = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const dismissCelebration = useCallback(() => {
    setState((prev) => ({ ...prev, celebrationShown: true }));
  }, []);

  return {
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
  };
}
