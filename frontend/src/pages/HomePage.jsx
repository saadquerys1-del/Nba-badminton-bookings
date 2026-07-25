import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import AboutSection from '../components/AboutSection'
import { motion } from 'framer-motion'

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <AboutSection />

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent/20 to-accent/5 rounded-3xl max-w-7xl mx-auto my-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-sport font-bold mb-6">
            Ready to Book Your Court?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of badminton players who have already experienced our premium facilities
          </p>
          <Link to="/booking" className="btn-primary inline-block">
            Start Booking Now
          </Link>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-sport font-bold mb-4">
            <span className="glow-text">Player Reviews</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Arjun Singh', rating: 5, review: 'Best courts in Virar! Booking was super easy.' },
            { name: 'Priya Sharma', rating: 5, review: 'Professional environment and great service.' },
            { name: 'Raj Patel', rating: 5, review: 'Equipment rental is convenient. Highly recommended!' },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                <span className="text-accent">{'⭐'.repeat(testimonial.rating)}</span>
              </div>
              <p className="text-gray-400 text-sm">"{testimonial.review}"</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
