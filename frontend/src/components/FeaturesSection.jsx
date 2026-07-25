import { motion } from 'framer-motion'

const FeaturesSection = () => {
  const features = [
    {
      icon: '🎯',
      title: 'Smart Booking',
      description: 'Select date, court, and hourly slots with real-time availability',
    },
    {
      icon: '💳',
      title: 'Secure Payments',
      description: 'UPI, Google Pay, PhonePe, Paytm - all payment options available',
    },
    {
      icon: '🏸',
      title: 'Equipment Rental',
      description: 'Rent badminton racquets and shuttlecocks for your sessions',
    },
    {
      icon: '📧',
      title: 'Instant Confirmation',
      description: 'Get email confirmation and booking details immediately',
    },
    {
      icon: '⭐',
      title: 'Premium Facility',
      description: 'Indoor facility with synthetic courts in professional environment',
    },
    {
      icon: '👥',
      title: 'Team Bookings',
      description: 'Book for up to 6 players per court easily',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-sport font-bold mb-4">
          <span className="glow-text">Premium Features</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Everything you need for a seamless badminton court booking experience
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover="hover"
            className="glass p-8 rounded-2xl"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-secondary mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FeaturesSection
