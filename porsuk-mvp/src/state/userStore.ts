import { create } from "zustand";
import { UserProfile } from "@/types/models";

type CurrentUserState = {
  currentUser: UserProfile | null;
  plan: "free" | "premium" | "premium_plus";
  dailySwipeCount: number;
  setCurrentUser: (user: UserProfile) => void;
  setStatus: (status: string) => void;
  setPlan: (plan: "free" | "premium" | "premium_plus") => void;
  consumeSwipe: () => void;
  canSwipe: () => boolean;
  updateProfile: (payload: Partial<UserProfile>) => void;
};

export const useCurrentUserStore = create<CurrentUserState>((set) => ({
  currentUser: null,
  plan: "free",
  dailySwipeCount: 0,
  setCurrentUser: (user) => set({ currentUser: user }),
  setStatus: (status) =>
    set((state) => ({
      currentUser: state.currentUser ? { ...state.currentUser, status } : state.currentUser
    })),
  setPlan: (plan) => set({ plan }),
  consumeSwipe: () => set((state) => ({ dailySwipeCount: state.dailySwipeCount + 1 })),
  canSwipe: () => {
    const state = useCurrentUserStore.getState();
    if (state.plan === "free") {
      return state.dailySwipeCount < 20;
    }
    return true;
  },
  updateProfile: (payload) =>
    set((state) => ({
      currentUser: state.currentUser ? { ...state.currentUser, ...payload } : state.currentUser
    }))
}));
