import { create } from 'zustand';

type DashboardState = {
  lastRefreshedAt: number | null;
  touchRefresh: () => void;
};

/** Feature-scoped UI state (example). */
export const useDashboardStore = create<DashboardState>((set) => ({
  lastRefreshedAt: null,
  touchRefresh: () => set({ lastRefreshedAt: Date.now() }),
}));
