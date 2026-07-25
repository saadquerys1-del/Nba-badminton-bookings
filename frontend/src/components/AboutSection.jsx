import { motion } from 'framer-motion'

const AboutSection = () => {
  const facilities = [
    '2 Premium Synthetic Courts',
    'Indoor Facility',
    'Online Booking System',
    'Equipment Rental',
    'Secure Payments',
    'Email Confirmations',
    'Live Slot Availability',
    'Professional Environment',
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-sport font-bold mb-6">
            <span className="glow-text">About Nitesh</span>
            <br />
            <span className="text-secondary">Badminton Academy</span>
          </h2>

          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            Located on the 4th Floor of Old Viva College, Vartak Ward, Virar West, Nitesh Badminton Academy provides premium synthetic badminton courts for casual games, practice sessions, and competitive play in a clean and professional environment.
          </p>

          <p className="text-gray-400 mb-8">
            Our commitment to excellence and player satisfaction makes us the preferred choice for badminton enthusiasts in Virar.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Right Side - Facilities */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-accent mb-8">Our Facilities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 p-3 glass-sm rounded-lg"
              >
                <span className="text-accent text-xl">✓</span>
                <span className="text-secondary text-sm">{facility}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
