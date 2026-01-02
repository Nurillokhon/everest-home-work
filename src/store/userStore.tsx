/** @format */

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface userI {
  success: boolean;
  token: string;
  user: {
    id: string;
    fullname: string;
    phone: string;
    role: string;
    username: string;
  } | null;
}

interface userStore {
  user: userI | null;
  setUser: (user: userI) => void;
  clearUser: () => void;
}

export const useUserStore = create<userStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user: userI) => {
        set({ user });
        if (user.token) {
          localStorage.setItem("token", user.token);
        }
      },
      clearUser: () => {
        set({ user: null });
        localStorage.removeItem("token");
      },
    }),
    {
      name: "user-storage",
    }
  )
);
