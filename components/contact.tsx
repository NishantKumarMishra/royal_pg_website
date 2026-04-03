'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, MapPin, Clock } from 'lucide-react'
import InquiryForm from './inquiry-form'

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Book Your Room Today</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fill the quick inquiry form below and our team will contact you on WhatsApp within minutes!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 mb-16">
          {/* Inquiry Form - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <InquiryForm />
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Info</h3>
            </div>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <Phone className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Phone</h4>
                  <p className="text-gray-700 mb-1">+91 9310255444</p>
                  <p className="text-gray-700 text-sm">+91 8882152015</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Location</h4>
                  <p className="text-gray-700 text-sm">RN-24, B-Block</p>
                  <p className="text-gray-700 text-sm">Sector 62, Noida</p>
                  <p className="text-gray-700 text-sm">Behind Fortis Hospital</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <Clock className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Hours</h4>
                  <p className="text-gray-700 text-sm">Available 24/7</p>
                  <p className="text-gray-700 text-sm">Contact us anytime</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 hover:shadow-lg transition-shadow">
              <h4 className="font-bold mb-4 text-white">Quick Contact</h4>
              <div className="space-y-3">
                <Button 
                  className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold"
                  onClick={() => window.open('tel:+919310255444')}
                >
                  Call Now
                </Button>
                <Button 
                  className="w-full bg-green-400 hover:bg-green-500 text-white font-bold"
                  onClick={() => window.open('https://wa.me/919310255444')}
                >
                  WhatsApp Chat
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 md:mt-16 rounded-lg overflow-hidden shadow-lg h-96 bg-gray-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.5851904282267!2d77.06450652343172!3d28.475689574534703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cec773d81d0d1%3A0x1234567890abcdef!2sB-Block%2C%20Sector%2062%2C%20Noida!5e0!3m2!1sen!2sin!4v1000000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Royal PG Location"
          />
        </div>
      </div>
    </section>
  )
}
