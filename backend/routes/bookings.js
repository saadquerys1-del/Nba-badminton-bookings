import express from 'express'
import Booking from '../models/Booking.js'
import User from '../models/User.js'

const router = express.Router()

// Create Booking
router.post('/', async (req, res) => {
  try {
    const { userId, court, date, slots, equipment, totalAmount } = req.body

    if (!userId || !court || !date || !slots || !totalAmount) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const booking = new Booking({
      user: userId,
      court,
      date,
      slots,
      equipment,
      totalAmount,
    })

    await booking.save()

    // Add booking to user
    await User.findByIdAndUpdate(userId, {
      $push: { bookings: booking._id },
    })

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get User Bookings
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId }).populate('user')
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get All Bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user')
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update Booking Status
router.patch('/:id', async (req, res) => {
  try {
    const { bookingStatus, paymentStatus } = req.body
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus, paymentStatus },
      { new: true }
    )
    res.json(booking)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Cancel Booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus: 'Cancelled' },
      { new: true }
    )
    res.json({ message: 'Booking cancelled', booking })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
