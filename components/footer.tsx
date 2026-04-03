import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">RP</span>
              </div>
              <h3 className="text-2xl font-black">The Royal PG</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Premium PG accommodation for boys and girls in Sector 62, Noida. Your perfect home away from home with world-class amenities and 24/7 security.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-10 h-10 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Rooms & Pricing', 'Amenities', 'Gallery', 'About Us', 'Contact'].map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">What's Included</h4>
            <ul className="space-y-3">
              {['24/7 Security', 'High-Speed WiFi', 'AC Rooms', 'Daily Meals', 'Free Laundry', 'Hot Water'].map((amenity, i) => (
                <li key={i}>
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                    {amenity}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Contact Us</h4>
            <div className="space-y-4">
              <a href="tel:+919310255444" className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-300">
                <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-slate-300 text-sm">Phone</p>
                  <p className="text-white font-semibold">+91 9310255444</p>
                </div>
              </a>

              <a href="mailto:royalpg@gmail.com" className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-300">
                <Mail className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-slate-300 text-sm">Email</p>
                  <p className="text-white font-semibold">royalpg@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-slate-300 text-sm">Location</p>
                  <p className="text-white font-semibold">Sector 62, Noida</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-slate-300 text-sm">Hours</p>
                  <p className="text-white font-semibold">24/7 Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-sm text-center md:text-left">
            <p>© {currentYear} The Royal PG. All rights reserved.</p>
            <p className="mt-1">Premium PG Accommodation for Boys & Girls in Sector 62, Noida</p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
              Disclaimer
            </a>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 pt-6 border-t border-slate-700/50">
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <span className="text-lg">✓</span>
              <span>Verified Property</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <span className="text-lg">✓</span>
              <span>Safe & Secure</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <span className="text-lg">✓</span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <span className="text-lg">✓</span>
              <span>Easy Booking</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"></div>
    </footer>
  )
}
