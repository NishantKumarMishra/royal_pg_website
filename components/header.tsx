'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h2 className="text-2xl font-bold text-blue-900">The Royal PG</h2>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 font-medium transition">
            About
          </button>
          <button onClick={() => scrollToSection('rooms')} className="text-gray-700 hover:text-blue-900 font-medium transition">
            Rooms
          </button>
          <button onClick={() => scrollToSection('amenities')} className="text-gray-700 hover:text-blue-900 font-medium transition">
            Amenities
          </button>
          <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-blue-900 font-medium transition">
            Gallery
          </button>
          <Button 
            className="bg-blue-900 hover:bg-blue-800 text-white"
            onClick={() => window.open('tel:+919310255444')}
          >
            Call Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 md:hidden">
            <div className="flex flex-col gap-4 px-4 py-4">
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-blue-900 font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('rooms')} className="text-left text-gray-700 hover:text-blue-900 font-medium">
                Rooms
              </button>
              <button onClick={() => scrollToSection('amenities')} className="text-left text-gray-700 hover:text-blue-900 font-medium">
                Amenities
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-left text-gray-700 hover:text-blue-900 font-medium">
                Gallery
              </button>
              <Button 
                className="w-full bg-blue-900 hover:bg-blue-800 text-white"
                onClick={() => window.open('tel:+919310255444')}
              >
                Call Now
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
