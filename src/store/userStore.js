import { create } from 'zustand';

export const useUserStore = create((set) => ({
  isLoggedIn: false,
  user: null,
  profiles: [],
  currentProfile: null,

  login: (userData) => set({ 
    isLoggedIn: true, 
    user: userData,
    // Set a default profile if none exists
    currentProfile: userData 
  }),

  logout: () => set({
    isLoggedIn: false,
    user: null,
    profiles: [],
    currentProfile: null,
  }),

  setUser: (user) => set({ user, isLoggedIn: !!user }),

  setProfiles: (profiles) => set({ profiles }),

  setCurrentProfile: (profile) => set({ currentProfile: profile }),

  updateProfile: (profileId, updates) => set((state) => ({
    profiles: state.profiles.map((p) =>
      p.id === profileId ? { ...p, ...updates } : p
    ),
    currentProfile: state.currentProfile?.id === profileId
      ? { ...state.currentProfile, ...updates }
      : state.currentProfile,
  })),
}));
