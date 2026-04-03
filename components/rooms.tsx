'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Users, Wifi, Wind } from 'lucide-react'

export default function Rooms() {
  const roomTypes = [
    {
      name: 'Single Room',
      price: '₹12,000',
      originalPrice: '₹15,000',
      description: 'Your own private space',
      features: ['Private room', 'Private bathroom', 'AC & WiFi', 'Daily meals', 'Study desk', '24/7 Power backup'],
      highlighted: false,
      occupancy: '1 person'
    },
    {
      name: 'Double Sharing',
      price: '₹8,000',
      originalPrice: '₹10,000',
      description: 'Most popular choice',
      features: ['2 double beds', 'Shared bathroom', 'AC & High-speed WiFi', 'Daily breakfast & dinner', 'Large study area', 'Laundry service included'],
      highlighted: true,
      occupancy: '2 people'
    },
    {
      name: 'Triple Sharing',
      price: '₹6,000',
      originalPrice: '₹8,000',
      description: 'Budget-friendly option',
      features: ['3 separate beds', 'Shared bathroom', 'AC & WiFi', 'Meals included', 'Common lounge', 'Free laundry (2x week)'],
      highlighted: false,
      occupancy: '3 people'
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white via-cyan-50/30 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Flexible Pricing Plans
          </h2>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
            Choose your perfect room and move in today. All prices include meals and 24/7 security.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {roomTypes.map((room, idx) => (
            <div 
              key={idx}
              className={`group relative transition-all duration-300 ${
                room.highlighted ? 'md:scale-105' : ''
              }`}
            >
              {room.highlighted && (
                <div className="absolute -top-5 left-0 right-0 flex justify-center">
                  <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                    🌟 MOST POPULAR 🌟
                  </div>
                </div>
              )}
              
              <Card 
                className={`h-full overflow-hidden border-2 transition-all duration-300 ${
                  room.highlighted 
                    ? 'border-blue-500 shadow-2xl' 
                    : 'border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Price Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={`rounded-lg p-3 text-center text-white ${room.highlighted ? 'bg-gradient-to-br from-cyan-600 to-blue-600' : 'bg-gradient-to-br from-slate-700 to-slate-900'}`}>
                    <div className="text-sm font-semibold text-cyan-100">Starting from</div>
                    <div className="text-2xl font-bold">{room.price}</div>
                    <div className="text-xs line-through text-cyan-200">{room.originalPrice}</div>
                  </div>
                </div>

                {/* Room Image Placeholder with Icons */}
                <div className={`relative h-56 bg-gradient-to-br ${
                  room.highlighted 
                    ? 'from-cyan-500 to-blue-600' 
                    : 'from-slate-600 to-slate-800'
                } flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full flex items-center justify-center text-8xl">
                      {['🛏️', '👥', '🏠'][idx]}
                    </div>
                  </div>
                  <div className="relative text-white text-center z-10">
                    <Users size={40} className="mx-auto mb-2 opacity-90" />
                    <p className="text-lg font-semibold">{room.occupancy}</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{room.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                        <Check size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full py-6 text-base font-bold transition-all ${
                      room.highlighted 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg' 
                        : 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white'
                    }`}
                    onClick={() => window.open('https://wa.me/919310255444?text=I%20am%20interested%20in%20' + room.name)}
                  >
                    Book {room.name}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Key Features Row */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: '🔒', title: 'Secure', desc: 'CCTV & 24/7 Security' },
            { icon: '📶', title: 'Fast WiFi', desc: '100 Mbps High-speed' },
            { icon: '❄️', title: 'AC Rooms', desc: 'All year comfort' },
            { icon: '🍽️', title: 'Daily Meals', desc: 'Breakfast & Dinner' }
          ].map((item, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
