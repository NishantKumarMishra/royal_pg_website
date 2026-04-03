export default function Amenities() {
  const amenities = [
    {
      icon: '🔒',
      title: '24/7 Security',
      description: 'CCTV monitoring & armed guards round the clock'
    },
    {
      icon: '📶',
      title: 'Ultra-Fast WiFi',
      description: '100+ Mbps fiber connection in every room'
    },
    {
      icon: '❄️',
      title: 'Individual AC',
      description: 'Temperature control in all rooms year-round'
    },
    {
      icon: '🍽️',
      title: 'Home Cooked Meals',
      description: 'Breakfast & dinner made fresh daily'
    },
    {
      icon: '🧺',
      title: 'Free Laundry',
      description: '2 times per week laundry service included'
    },
    {
      icon: '⚡',
      title: 'Backup Power 24/7',
      description: 'Zero power cuts - Inverter backup included'
    },
    {
      icon: '🚿',
      title: 'Hot Water Always',
      description: 'Geyser hot water supply 24/7'
    },
    {
      icon: '🧹',
      title: 'Daily Cleaning',
      description: 'Room & common area cleaning daily'
    },
    {
      icon: '🔑',
      title: 'Smart Digital Lock',
      description: 'Keyless entry - card & mobile access'
    },
    {
      icon: '📦',
      title: 'Secure Parcel Room',
      description: 'Package & document storage available'
    },
    {
      icon: '🌟',
      title: 'Premium Furnishings',
      description: 'Quality beds, wardrobes & study tables'
    },
    {
      icon: '⚙️',
      title: '24/7 Maintenance',
      description: 'Instant response for any repairs needed'
    }
  ]

  return (
    <section id="amenities" className="py-20 md:py-32 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Amenities Included
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for comfortable living is already built-in to your room
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {amenities.map((amenity, idx) => (
            <div
              key={idx}
              className="group relative p-6 md:p-7 bg-white rounded-xl border-2 border-gray-200 hover:border-blue-500 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
              
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 origin-left">
                {amenity.icon}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {amenity.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>
              
              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full w-0 group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="mt-20 md:mt-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="border-r border-blue-400 md:border-r last:border-0">
              <div className="text-4xl md:text-5xl font-black mb-2">₹6K-12K</div>
              <p className="text-blue-100 font-semibold">Monthly Rent</p>
              <p className="text-sm text-blue-200 mt-2">All inclusive pricing</p>
            </div>
            <div className="border-r border-blue-400 md:border-r last:border-0">
              <div className="text-4xl md:text-5xl font-black mb-2">✓ 12+</div>
              <p className="text-blue-100 font-semibold">Premium Amenities</p>
              <p className="text-sm text-blue-200 mt-2">Nothing extra to pay</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black mb-2">📍 Sector 62</div>
              <p className="text-blue-100 font-semibold">Prime Location</p>
              <p className="text-sm text-blue-200 mt-2">Near hospital & metro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
