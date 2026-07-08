import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";
export type Density = "compact" | "comfortable";

interface UiState {
  theme: Theme;
  density: Density;
  toggleTheme: () => void;
  setDensity: (density: Density) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "light",
      density: "comfortable",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setDensity: (density) => set({ density }),
    }),
    {
      name: "myshelf.ui",
      // only persist data, not the action functions
      partialize: (state) => ({ theme: state.theme, density: state.density }),
    }
  )
);
