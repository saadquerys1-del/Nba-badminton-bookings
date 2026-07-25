import mongoose from 'mongoose'

const courtSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      enum: ['Court A', 'Court B'],
      unique: true,
      required: true,
    },
    pricePerHour: {
      type: Number,
      default: 500,
    },
    capacity: {
      type: Number,
      default: 6,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
    bookings: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    }],
  },
  { timestamps: true }
)

export default mongoose.model('Court', courtSchema)
