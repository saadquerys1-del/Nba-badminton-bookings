import express from 'express'
import Booking from '../models/Booking.js'

const router = express.Router()

// Verify Payment
router.post('/verify', async (req, res) => {
  try {
    const { bookingId, screenshot } = req.body

    if (!bookingId || !screenshot) {
      return res.status(400).json({ error: 'Booking ID and screenshot required' })
    }

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      {
        paymentStatus: 'Completed',
        paymentScreenshot: screenshot,
      },
      { new: true }
    )

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    res.json({
      message: 'Payment verified successfully',
      booking,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get Payment Details
router.get('/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId)
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    res.json(booking)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
