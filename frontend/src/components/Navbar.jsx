import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, LogOut, User } from 'lucide-react'
import useAuthStore from '../store/authStore'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuthStore()

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass sticky top-0 z-50 backdrop-blur-glass border-b border-glass-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all">
              <span className="font-bold text-primary">🏸</span>
            </div>
            <span className="hidden sm:block font-sport text-xl font-bold glow-text">NBA</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-secondary hover:text-accent transition-colors">
              Home
            </Link>
            <Link to="/booking" className="text-secondary hover:text-accent transition-colors">
              Book Court
            </Link>
            <Link to="/admin" className="text-secondary hover:text-accent transition-colors">
              Admin
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center space-x-2 hover:text-accent transition-colors">
                  <User size={20} />
                  <span>{user?.name || 'Profile'}</span>
                </Link>
                <button
                  onClick={logout}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/profile" className="btn-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-accent hover:text-secondary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-glass-light py-4 space-y-4"
          >
            <Link to="/" className="block text-secondary hover:text-accent transition-colors">
              Home
            </Link>
            <Link to="/booking" className="block text-secondary hover:text-accent transition-colors">
              Book Court
            </Link>
            <Link to="/admin" className="block text-secondary hover:text-accent transition-colors">
              Admin
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="block text-secondary hover:text-accent transition-colors">
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full btn-secondary text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/profile" className="block btn-primary text-center">
                Login
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
