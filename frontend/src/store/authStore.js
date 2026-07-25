import { create } from 'zustand'

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  
  login: (userData) => set({
    user: userData,
    isAuthenticated: true,
    isLoading: false,
  }),
  
  logout: () => set({
    user: null,
    isAuthenticated: false,
  }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}))

export default useAuthStore
