import { Card } from '@/components/ui/card'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">About The Royal PG</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Located at RN-24, B-Block, Sector 62, behind Fortis Hospital in Noida. We provide premium accommodation designed for young professionals and students seeking comfort, safety, and community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Location Info */}
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Prime Location</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Situated in the heart of Sector 62, our PG is strategically located near major corporate offices, shopping centers, and educational institutions. Close to Fortis Hospital and well-connected via public transport.
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Address:</strong> RN-24, B-Block, Sector 62, Noida</p>
              <p><strong>Phone:</strong> +91 9310255444 / 8882152015</p>
              <p><strong>Behind:</strong> Fortis Hospital</p>
            </div>
          </Card>

          {/* Features Overview */}
          <Card className="p-8 bg-gradient-to-br from-white to-blue-50 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">What We Offer</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-900 font-bold text-lg">•</span>
                <span className="text-gray-700">Fully furnished AC rooms with premium bedding</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-900 font-bold text-lg">•</span>
                <span className="text-gray-700">High-speed WiFi connectivity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-900 font-bold text-lg">•</span>
                <span className="text-gray-700">Nutritious meals included daily</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-900 font-bold text-lg">•</span>
                <span className="text-gray-700">24/7 CCTV surveillance & security</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-900 font-bold text-lg">•</span>
                <span className="text-gray-700">Laundry & housekeeping services</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
