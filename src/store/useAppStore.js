import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Flips to true once the preloader has finished; hero animations wait for it.
  ready: false,
  setReady: (ready) => set({ ready }),

  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),

  showcaseDish: 'burger',
  setShowcaseDish: (showcaseDish) => set({ showcaseDish }),
}));
