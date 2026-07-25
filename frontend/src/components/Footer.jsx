import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass border-t border-glass-light mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold glow-text mb-4">NBA</h3>
            <p className="text-gray-400 text-sm">Nitesh Badminton Academy</p>
            <p className="text-gray-400 text-sm italic">"Shuttlers With Focused Goals"</p>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="text-accent font-bold mb-4">Operating Hours</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <p><span className="text-accent">Mon:</span> All day except 1-5 PM</p>
              <p><span className="text-accent">Tue-Sat:</span> 9 AM-12 PM, 9 PM-1 AM</p>
              <p><span className="text-accent">Sun:</span> 1 PM-1 AM</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent font-bold mb-4">Quick Links</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <Link to="/booking" className="block hover:text-accent transition-colors">Book Court</Link>
              <Link to="/admin" className="block hover:text-accent transition-colors">Admin</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent font-bold mb-4">Contact</h4>
            <div className="text-gray-400 text-sm space-y-3">
              <a href="tel:9226006923" className="flex items-center space-x-2 hover:text-accent transition-colors">
                <Phone size={16} />
                <span>9226006923</span>
              </a>
              <a href="mailto:saadquerys1@gmail.com" className="flex items-center space-x-2 hover:text-accent transition-colors">
                <Mail size={16} />
                <span>saadquerys1@gmail.com</span>
              </a>
              <a href="https://maps.app.goo.gl/LfbNrbDvS8i6Tjk39" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-accent transition-colors">
                <MapPin size={16} />
                <span>Virar, Mumbai</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-glass-light py-6">
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-accent hover:text-secondary transition-colors hover:shadow-glow">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-accent hover:text-secondary transition-colors hover:shadow-glow">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-accent hover:text-secondary transition-colors hover:shadow-glow">
              <Twitter size={20} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; {currentYear} Nitesh Badminton Academy. All rights reserved.</p>
            <p className="text-xs text-gray-500 mt-2">Designed & Built with ❤️ for shuttlers</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
