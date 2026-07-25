import express from 'express'
import Booking from '../models/Booking.js'
import User from '../models/User.js'
import Court from '../models/Court.js'

const router = express.Router()

// Get Dashboard Stats
router.get('/stats', async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments()
    const totalUsers = await User.countDocuments()
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ])

    const activeBookings = await Booking.countDocuments({ bookingStatus: 'Confirmed' })

    res.json({
      totalBookings,
      totalUsers,
      totalRevenue: totalRevenue[0]?.total || 0,
      activeBookings,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get All Bookings
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user')
      .sort({ createdAt: -1 })
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get Court Analytics
router.get('/courts/analytics', async (req, res) => {
  try {
    const courts = await Court.find()
    const courtStats = await Promise.all(
      courts.map(async (court) => {
        const bookings = await Booking.countDocuments({
          court: court.name,
          paymentStatus: 'Completed',
        })
        const revenue = await Booking.aggregate([
          {
            $match: {
              court: court.name,
              paymentStatus: 'Completed',
            },
          },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } },
        ])

        return {
          name: court.name,
          bookings,
          revenue: revenue[0]?.total || 0,
        }
      })
    )

    res.json(courtStats)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Verify Payment (Admin)
router.post('/verify-payment/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.bookingId,
      { paymentStatus: 'Completed' },
      { new: true }
    )
    res.json({ message: 'Payment verified', booking })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
