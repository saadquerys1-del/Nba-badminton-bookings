import { motion } from 'framer-motion'

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-primary to-dark" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 glass rounded-full text-accent text-sm font-semibold">
            ⚡ Premium Badminton Courts in Virar
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-sport font-bold mb-6 leading-tight"
        >
          <span className="glow-text">Book Your Court</span>
          <br />
          <span className="text-secondary">in Seconds.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8"
        >
          Fast online booking for premium synthetic badminton courts. Professional environment perfect for casual games, practice sessions, and competitive play.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button className="btn-primary">
            Book Now
          </button>
          <button className="btn-secondary">
            View Available Slots
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto"
        >
          <div className="glass p-4 rounded-xl">
            <p className="text-2xl font-bold text-accent">★★★★★</p>
            <p className="text-xs text-gray-400">Customer Reviews</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <p className="text-2xl font-bold text-accent">2</p>
            <p className="text-xs text-gray-400">Premium Courts</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <p className="text-2xl font-bold text-accent">✓</p>
            <p className="text-xs text-gray-400">Secure Booking</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <p className="text-2xl font-bold text-accent">⚙️</p>
            <p className="text-xs text-gray-400">Equipment Rental</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
