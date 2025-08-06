import { create } from "zustand";

export const useTransition = create((set) => ({
  isTransitioning: true,
  setTransitioning: (value) => set({ isTransitioning: value }),
  startTransition: () => set({ isTransitioning: true }),
  endTransition: () => set({ isTransitioning: false }),
}));
