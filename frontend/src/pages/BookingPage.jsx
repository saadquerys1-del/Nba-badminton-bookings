import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Plus, Minus } from 'lucide-react'
import toast from 'react-hot-toast'
import useBookingStore from '../store/bookingStore'

const BookingPage = () => {
  const { selectedDate, selectedCourt, selectedSlots, addSlot, removeSlot, clearBooking } = useBookingStore()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    date: '',
    court: '',
    slots: [],
    equipment: [],
    name: '',
    email: '',
    phone: '',
  })

  const courts = [
    { id: 1, name: 'Court A', price: 500 },
    { id: 2, name: 'Court B', price: 500 },
  ]

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM',
    '9:00 PM', '10:00 PM', '11:00 PM', '12:00 AM'
  ]

  const handleDateChange = (e) => {
    setFormData({ ...formData, date: e.target.value })
  }

  const handleCourtSelect = (courtId) => {
    setFormData({ ...formData, court: courtId })
  }

  const handleSlotToggle = (slot) => {
    if (formData.slots.includes(slot)) {
      setFormData({ ...formData, slots: formData.slots.filter(s => s !== slot) })
    } else {
      setFormData({ ...formData, slots: [...formData.slots, slot] })
    }
  }

  const handleEquipmentToggle = (equipment) => {
    if (formData.equipment.includes(equipment)) {
      setFormData({ ...formData, equipment: formData.equipment.filter(e => e !== equipment) })
    } else {
      setFormData({ ...formData, equipment: [...formData.equipment, equipment] })
    }
  }

  const handleNext = () => {
    if (step === 1 && (!formData.date || !formData.court || formData.slots.length === 0)) {
      toast.error('Please select date, court, and at least one slot')
      return
    }
    if (step === 2 && (!formData.name || !formData.email || !formData.phone)) {
      toast.error('Please fill in all details')
      return
    }
    setStep(step + 1)
  }

  const handleSubmit = () => {
    toast.success('Booking confirmed! Proceeding to payment...')
    // Redirect to payment
    setTimeout(() => {
      window.location.href = '/payment'
    }, 1500)
  }

  const calculateTotal = () => {
    const slotCost = formData.slots.length * 500
    const equipmentCost = formData.equipment.length * 100
    return slotCost + equipmentCost
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`flex-1 h-1 mx-2 rounded-full transition-colors ${
                  i <= step ? 'bg-accent' : 'bg-glass-light'
                }`}
              />
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-secondary mb-2">
              {step === 1 && 'Select Court & Slots'}
              {step === 2 && 'Your Details'}
              {step === 3 && 'Equipment (Optional)'}
              {step === 4 && 'Confirm & Pay'}
            </h2>
          </div>
        </div>

        {/* Step 1: Court & Slots */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="glass p-8 rounded-2xl mb-8">
              <h3 className="text-xl font-bold text-accent mb-6">Select Date</h3>
              <input
                type="date"
                value={formData.date}
                onChange={handleDateChange}
                min={new Date().toISOString().split('T')[0]}
                className="mb-6"
              />

              <h3 className="text-xl font-bold text-accent mb-6">Select Court</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {courts.map((court) => (
                  <motion.button
                    key={court.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCourtSelect(court.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.court === court.id
                        ? 'glass border-accent bg-accent/10'
                        : 'glass border-glass-light'
                    }`}
                  >
                    <MapPin className="inline mr-2" size={20} />
                    {court.name} - ₹{court.price}/hr
                  </motion.button>
                ))}
              </div>

              <h3 className="text-xl font-bold text-accent mb-6">Select Time Slots</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {timeSlots.map((slot) => (
                  <motion.button
                    key={slot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSlotToggle(slot)}
                    className={`p-3 rounded-lg border-2 transition-all font-semibold ${
                      formData.slots.includes(slot)
                        ? 'bg-accent text-primary border-accent'
                        : 'glass border-glass-light text-secondary'
                    }`}
                  >
                    <Clock size={16} className="inline mr-1" />
                    {slot}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Personal Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="glass p-8 rounded-2xl mb-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-secondary mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-secondary mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-secondary mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="9876543210"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Equipment */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="glass p-8 rounded-2xl mb-8">
              <h3 className="text-xl font-bold text-accent mb-6">Add Equipment (Optional)</h3>
              <div className="space-y-4">
                {['Badminton Racquet (₹100)', 'Shuttlecocks Pack (₹100)', 'Both (₹180)'].map((item) => (
                  <motion.button
                    key={item}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleEquipmentToggle(item)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      formData.equipment.includes(item)
                        ? 'glass border-accent bg-accent/10'
                        : 'glass border-glass-light'
                    }`}
                  >
                    <span className="text-secondary font-semibold">{item}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="glass p-8 rounded-2xl mb-8">
              <h3 className="text-xl font-bold text-accent mb-6">Booking Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between">
                  <span className="text-gray-400">Court:</span>
                  <span className="text-secondary font-semibold">{courts.find(c => c.id === formData.court)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Date:</span>
                  <span className="text-secondary font-semibold">{formData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Slots ({formData.slots.length}):</span>
                  <span className="text-secondary font-semibold">₹{formData.slots.length * 500}</span>
                </div>
                {formData.equipment.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Equipment:</span>
                    <span className="text-secondary font-semibold">₹{formData.equipment.length * 100}</span>
                  </div>
                )}
                <div className="border-t border-glass-light pt-4 flex justify-between">
                  <span className="text-accent font-bold">Total:</span>
                  <span className="text-accent font-bold text-lg">₹{calculateTotal()}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="w-full btn-primary"
              >
                Proceed to Payment
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          {step > 1 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep(step - 1)}
              className="btn-secondary flex-1"
            >
              Back
            </motion.button>
          )}
          {step < 4 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="btn-primary flex-1"
            >
              Next
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingPage
