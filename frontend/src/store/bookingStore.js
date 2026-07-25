import { create } from 'zustand'

const useBookingStore = create((set) => ({
  bookings: [],
  selectedDate: null,
  selectedCourt: null,
  selectedSlots: [],
  equipmentRequests: [],
  
  setSelectedDate: (date) => set({ selectedDate: date }),
  
  setSelectedCourt: (court) => set({ selectedCourt: court }),
  
  addSlot: (slot) => set((state) => ({
    selectedSlots: [...state.selectedSlots, slot],
  })),
  
  removeSlot: (slot) => set((state) => ({
    selectedSlots: state.selectedSlots.filter((s) => s !== slot),
  })),
  
  addEquipment: (equipment) => set((state) => ({
    equipmentRequests: [...state.equipmentRequests, equipment],
  })),
  
  clearBooking: () => set({
    selectedDate: null,
    selectedCourt: null,
    selectedSlots: [],
    equipmentRequests: [],
  }),
  
  setBookings: (bookings) => set({ bookings }),
}))

export default useBookingStore
