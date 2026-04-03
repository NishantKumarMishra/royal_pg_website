'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: '',
    roomType: '',
    moveInDate: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create JSON message
    const jsonData = {
      timestamp: new Date().toISOString(),
      inquiryType: 'Room Booking',
      ...formData
    }

    // Encode JSON as URL-safe string
    const jsonString = JSON.stringify(jsonData, null, 2)
    const encodedMessage = encodeURIComponent(
      `🏠 NEW INQUIRY FROM THE ROYAL PG 🏠\n\n` +
      `${jsonString}\n\n` +
      `Please follow up with this inquiry.`
    )

    // Send to WhatsApp
    const whatsappUrl = `https://wa.me/919310255444?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')

    // Show success message
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      gender: '',
      roomType: '',
      moveInDate: '',
      message: ''
    })

    // Reset success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 md:p-12 border-2 border-blue-200">
      <h3 className="text-3xl font-bold text-gray-900 mb-2">Quick Inquiry</h3>
      <p className="text-gray-600 mb-8">Fill in your details and we'll connect with you on WhatsApp</p>

      {submitted ? (
        <div className="bg-green-50 border-2 border-green-400 rounded-xl p-8 text-center">
          <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
          <h4 className="text-xl font-bold text-green-700 mb-2">Inquiry Sent Successfully!</h4>
          <p className="text-green-600">We've sent your inquiry to WhatsApp. Our team will contact you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                placeholder="Your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                placeholder="10 digit mobile number"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                placeholder="your@email.com"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Room Type */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Room Type *</label>
              <select
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
              >
                <option value="">Select Room Type</option>
                <option value="Single Room - ₹12,000">Single Room - ₹12,000/month</option>
                <option value="Double Sharing - ₹8,000">Double Sharing - ₹8,000/month</option>
                <option value="Triple Sharing - ₹6,000">Triple Sharing - ₹6,000/month</option>
              </select>
            </div>

            {/* Move-in Date */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Preferred Move-in Date</label>
              <input
                type="date"
                name="moveInDate"
                value={formData.moveInDate}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Additional Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition resize-none"
              placeholder="Any special requests or questions?"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Send Inquiry on WhatsApp
          </Button>

          <p className="text-sm text-gray-600 text-center">
            Your inquiry will be sent directly to our WhatsApp as a JSON message
          </p>
        </form>
      )}
    </div>
  )
}
