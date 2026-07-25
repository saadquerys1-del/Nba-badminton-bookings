import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Calendar, Users, TrendingUp } from 'lucide-react'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings')

  const stats = [
    { label: 'Total Bookings', value: '156', icon: Calendar, color: 'text-blue-400' },
    { label: 'Revenue', value: '₹78,000', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Active Users', value: '42', icon: Users, color: 'text-purple-400' },
    { label: 'Availability', value: '85%', icon: BarChart3, color: 'text-yellow-400' },
  ]

  const bookings = [
    { id: 1, user: 'Arjun Singh', court: 'Court A', date: '2024-01-25', slots: '9:00 AM - 10:00 AM', amount: '₹500', status: 'Confirmed' },
    { id: 2, user: 'Priya Sharma', court: 'Court B', date: '2024-01-25', slots: '10:00 AM - 11:00 AM', amount: '₹500', status: 'Pending' },
    { id: 3, user: 'Raj Patel', court: 'Court A', date: '2024-01-26', slots: '9:00 PM - 10:00 PM', amount: '₹500', status: 'Confirmed' },
  ]

  const courts = [
    { id: 1, name: 'Court A', status: 'Active', bookings: 12, revenue: '₹6,000' },
    { id: 2, name: 'Court B', status: 'Active', bookings: 10, revenue: '₹5,000' },
  ]

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-secondary mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage bookings, courts, and revenue</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-secondary mt-2">{stat.value}</p>
                  </div>
                  <Icon className={`${stat.color}`} size={32} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {['bookings', 'courts', 'revenue'].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-accent text-primary'
                  : 'glass text-secondary hover:text-accent'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Bookings Table */}
        {activeTab === 'bookings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-6 rounded-xl overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-light">
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">User</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Court</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Date</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Slots</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Amount</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-glass-light hover:bg-glass-dark/50 transition-colors">
                    <td className="py-3 px-4 text-secondary">{booking.user}</td>
                    <td className="py-3 px-4 text-secondary">{booking.court}</td>
                    <td className="py-3 px-4 text-gray-400">{booking.date}</td>
                    <td className="py-3 px-4 text-gray-400 text-sm">{booking.slots}</td>
                    <td className="py-3 px-4 text-accent font-semibold">{booking.amount}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'Confirmed'
                          ? 'bg-green-400/20 text-green-400'
                          : 'bg-yellow-400/20 text-yellow-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Courts Table */}
        {activeTab === 'courts' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-6 rounded-xl"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-light">
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Court Name</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Bookings</th>
                  <th className="text-left py-3 px-4 text-gray-400 text-sm">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {courts.map((court) => (
                  <tr key={court.id} className="border-b border-glass-light hover:bg-glass-dark/50 transition-colors">
                    <td className="py-3 px-4 text-secondary font-semibold">{court.name}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-400/20 text-green-400">
                        {court.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-secondary">{court.bookings}</td>
                    <td className="py-3 px-4 text-accent font-semibold">{court.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Revenue Stats */}
        {activeTab === 'revenue' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-6 rounded-xl text-center"
          >
            <p className="text-gray-400 mb-4">Total Revenue (This Month)</p>
            <p className="text-5xl font-bold text-accent mb-4">₹78,000</p>
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-sm p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Court A</p>
                <p className="text-xl font-bold text-secondary mt-2">₹42,000</p>
              </div>
              <div className="glass-sm p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Court B</p>
                <p className="text-xl font-bold text-secondary mt-2">₹36,000</p>
              </div>
              <div className="glass-sm p-4 rounded-lg">
                <p className="text-gray-400 text-sm">Equipment</p>
                <p className="text-xl font-bold text-secondary mt-2">₹5,000</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
