'use client'

import Header from './header'
import { Button } from '@/components/ui/button'
import { Phone, MessageCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950/30 to-blue-950 text-white overflow-hidden">
      <Header />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-8 text-center md:text-left z-10">
          {/* Badge - Boys & Girls */}
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 border border-pink-400/40 rounded-full px-6 py-2 w-fit mx-auto md:mx-0">
            <span className="font-semibold text-sm md:text-base bg-gradient-to-r from-pink-300 to-cyan-300 bg-clip-text text-transparent">👩 FOR BOYS & GIRLS 👨</span>
          </div>

          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-400/40 rounded-full px-4 py-2 w-fit mx-auto md:mx-0">
            <span className="text-cyan-300 text-sm font-semibold">📍 SECTOR 62, NOIDA</span>
          </div>

          {/* Main Heading */}
          <div className="flex flex-col gap-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-purple-300">
                Your Perfect Home
              </span>
              <span className="block text-white mt-2">Away From Home</span>
            </h1>
            <p className="text-lg md:text-xl text-cyan-100/90 leading-relaxed max-w-2xl font-medium">
              Premium AC rooms with ultra-fast WiFi, home-cooked meals, 24/7 security & everything you need. Open for boys and girls!
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-6">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:from-amber-300 hover:to-orange-400 font-bold text-base md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              onClick={() => window.open('tel:+919310255444')}
            >
              <Phone size={22} className="mr-2" />
              Call: 9310255444
            </Button>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white hover:from-emerald-300 hover:to-teal-400 font-bold text-base md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              onClick={() => window.open('https://wa.me/919310255444')}
            >
              <MessageCircle size={22} className="mr-2" />
              WhatsApp Chat
            </Button>
          </div>

          {/* Trust Features */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 pt-10 md:gap-5">
            {[
              { icon: '🔒', text: '24/7 CCTV & Armed Security' },
              { icon: '⚡', text: 'Ultra-Fast WiFi 100+ Mbps' },
              { icon: '❄️', text: 'AC All Day & Night' },
              { icon: '🍽️', text: 'Fresh Daily Meals' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-base md:text-lg font-medium">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-cyan-100/95">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Feature Image */}
        <div className="flex-1 z-10">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 z-10"></div>
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.07%20%281%29-WwnZPgXKRXToCaMDkFNqdHOJHpCc4f.jpeg"
              alt="Premium AC room with double bed"
              className="w-full h-96 md:h-[550px] object-cover"
            />
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-green-400 to-blue-500 rounded-full p-6 shadow-lg">
              <span className="text-white text-2xl font-bold">⭐ 4.9</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white" style={{
        clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 100%)'
      }}></div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
