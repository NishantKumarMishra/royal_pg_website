'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.07-rZYGe5bdvK6xpVwecV8GUc6fnKwyFx.jpeg',
      alt: 'Modern bedroom with bed and AC'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.07%20%282%29-kmLDR13BbUQFckbVeWrUbK8tHRXbLi.jpeg',
      alt: 'Spacious double bed room'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.05%20%283%29-zxCYRCDRYPHsdrFl9LEt3xFubMxb55.jpeg',
      alt: 'Modern bathroom with pedestal sink'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.06%20%281%29-v86bzXIpab7lqqDO2VOMItbQwYZSGb.jpeg',
      alt: 'Bathroom fixtures'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.08-E6TPCe9lHh3sino10qI6D01kP8Nf3U.jpeg',
      alt: 'Elegant bedroom with decorative headboard'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.08%20%281%29-LbeVJMXJmAKKYb8MmKhS8SE1jY1kXA.jpeg',
      alt: 'Room with window and decor'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.08%20%282%29-xZy3jcgP80ykfL5fXlbSHxIZdCrMHP.jpeg',
      alt: 'Bedroom with modern furniture'
    },
    {
      src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.06-DhirGyd8da2C6JLbjmG3pUHvdvGqG0.jpeg',
      alt: 'Reception desk area'
    }
  ]

  return (
    <section id="gallery" className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Our Facilities
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Scroll through our modern rooms, comfortable bathrooms, and common areas. All images are from our actual property.
          </p>
        </div>

        {/* Horizontal Scrolling Gallery */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white via-white to-transparent z-10 hidden md:block pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white via-white to-transparent z-10 hidden md:block pointer-events-none"></div>
          
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 md:gap-6 min-w-max px-4 md:px-6">
              {galleryImages.map((image, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden rounded-xl cursor-pointer group flex-shrink-0 w-72 md:w-96 h-72 md:h-96 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  onClick={() => setSelectedImage(image.src)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/80 transition-all duration-300 flex flex-col items-center justify-end pb-6">
                    <span className="text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-3">
                      🔍
                    </span>
                    <p className="text-white font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to view full image
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-10 md:hidden">
          <p className="text-sm text-gray-600 animate-bounce">← Swipe to see more →</p>
        </div>
        <div className="text-center mt-8 hidden md:block">
          <p className="text-sm text-gray-600">← Scroll horizontally to see all rooms →</p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-200 transition z-10"
            >
              <X size={24} className="text-black" />
            </button>
            <img
              src={selectedImage}
              alt="Full view"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  )
}
