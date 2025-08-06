import { create } from "zustand";

const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("theme");
    if (stored) return stored;
    if (!stored) return "light";
  }
  return "light";
};

export const useTheme = create((set) => ({
  theme: getInitialTheme(),
  setTheme: (value) => {
    set({ theme: value });
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(value);
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", value);
    }
  },
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === "light" ? "dark" : "light";
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(next);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", next);
      }
      return { theme: next };
    }),
}));
