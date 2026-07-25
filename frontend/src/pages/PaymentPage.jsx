import { motion } from 'framer-motion'
import { CheckCircle, Copy } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [copied, setCopied] = useState(false)

  const upiId = 'nitesh@upi'
  const amount = 1000

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId)
    setCopied(true)
    toast.success('UPI ID copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: '💳' },
    { id: 'googlepay', name: 'Google Pay', icon: '📱' },
    { id: 'phonepe', name: 'PhonePe', icon: '📲' },
    { id: 'paytm', name: 'Paytm', icon: '🏦' },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-2xl mb-8"
        >
          <h1 className="text-3xl font-bold text-secondary mb-2 text-center">Secure Payment</h1>
          <p className="text-gray-400 text-center mb-8">Complete your booking with a safe payment</p>

          {/* Amount */}
          <div className="bg-accent/10 border border-accent rounded-xl p-6 mb-8 text-center">
            <p className="text-gray-400 mb-2">Amount to Pay</p>
            <p className="text-5xl font-bold text-accent">₹{amount}</p>
          </div>

          {/* Payment Methods */}
          <h3 className="text-xl font-bold text-secondary mb-4">Choose Payment Method</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {paymentMethods.map((method) => (
              <motion.button
                key={method.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPaymentMethod(method.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === method.id
                    ? 'glass border-accent bg-accent/10'
                    : 'glass border-glass-light'
                }`}
              >
                <div className="text-3xl mb-2">{method.icon}</div>
                <p className="text-xs text-secondary font-semibold">{method.name}</p>
              </motion.button>
            ))}
          </div>

          {/* UPI Payment Details */}
          {paymentMethod === 'upi' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-sm p-6 rounded-xl mb-8"
            >
              <h4 className="text-secondary font-bold mb-4">UPI Details</h4>
              <div className="bg-glass-dark/50 p-4 rounded-lg flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-sm">UPI ID</p>
                  <p className="text-secondary font-mono font-bold text-lg">{upiId}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyUPI}
                  className="text-accent hover:text-secondary transition-colors"
                >
                  {copied ? <CheckCircle size={24} /> : <Copy size={24} />}
                </motion.button>
              </div>
              <p className="text-gray-400 text-sm mt-4">Send UPI request to the above ID and upload screenshot</p>
            </motion.div>
          )}

          {/* Screenshot Upload */}
          <div className="mb-8">
            <label className="block text-secondary font-bold mb-4">Upload Payment Screenshot</label>
            <div className="border-2 border-dashed border-glass-light rounded-xl p-6 text-center hover:border-accent transition-colors cursor-pointer">
              <p className="text-gray-400 mb-2">📸 Click to upload or drag and drop</p>
              <p className="text-gray-500 text-sm">PNG, JPG, GIF (max 5MB)</p>
              <input type="file" className="hidden" accept="image/*" />
            </div>
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full btn-primary mb-4"
            onClick={() => {
              setTimeout(() => {
                window.location.href = '/'
              }, 1500)
            }}
          >
            Verify Payment
          </motion.button>

          {/* Security Info */}
          <div className="glass-sm p-4 rounded-xl">
            <p className="text-gray-400 text-sm text-center">🔒 Your payment is secure and encrypted</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default PaymentPage
