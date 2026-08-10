import { useCallback, useEffect, useState } from "react";
import { SEED_PLANS } from "../data/dummyData";

const STORAGE_KEY = "eventra:plans";

function loadPlans() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // fall through to seed
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PLANS));
  return SEED_PLANS;
}

function persist(plans) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

// Simple pub/sub so multiple hook instances across the app stay in sync
// without needing a context provider.
const listeners = new Set();
function notify(plans) {
  listeners.forEach((l) => l(plans));
}

export function usePlans() {
  const [plans, setPlans] = useState(loadPlans);

  useEffect(() => {
    listeners.add(setPlans);
    return () => listeners.delete(setPlans);
  }, []);

  const updatePlans = useCallback((updater) => {
    setPlans((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      persist(next);
      notify(next);
      return next;
    });
  }, []);

  const getPlan = useCallback((planId) => plans.find((p) => p.id === planId), [plans]);

  const createPlan = useCallback(
    (plan) => {
      updatePlans((prev) => [plan, ...prev]);
    },
    [updatePlans]
  );

  const updatePlan = useCallback(
    (planId, updater) => {
      updatePlans((prev) =>
        prev.map((p) => (p.id === planId ? { ...p, ...(typeof updater === "function" ? updater(p) : updater) } : p))
      );
    },
    [updatePlans]
  );

  return { plans, getPlan, createPlan, updatePlan, setPlans: updatePlans };
}
