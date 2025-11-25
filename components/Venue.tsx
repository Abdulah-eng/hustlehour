import { Building, Calendar, Clock, MapPin } from 'lucide-react'

export default function Venue() {
  return (
    <section id="venue" className="bg-[#040404] text-gray-200 py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Venue & Details
          </h2>
          <p className="text-xl text-gray-300">
            Join us at the prestigious SEECS Seminar Hall, NUST
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-[#070707] border border-[#151515] rounded-2xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#0b0b0b] border border-[#1f1f1f] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#b11226]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Location</h3>
              </div>
              <p className="text-lg text-gray-300">
                <span className="font-semibold text-[#b11226]">SEECS Seminar Hall</span>
              </p>
              <p className="text-gray-400 mt-2">
                School of Electrical Engineering and Computer Science
              </p>
              <p className="text-gray-400">National University of Sciences and Technology (NUST)</p>
            </div>

            <div className="bg-[#070707] border border-[#151515] rounded-2xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#0b0b0b] border border-[#1f1f1f] flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-[#b11226]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Date & Time</h3>
              </div>
              <div className="space-y-2">
                <p className="text-lg text-gray-300">
                  <span className="font-semibold text-[#b11226]">Date:</span> 9 December 2024
                </p>
                <p className="text-lg text-gray-300">
                  <span className="font-semibold text-[#b11226]">Time:</span> 12:00 PM - 2:00 PM
                </p>
              </div>
            </div>

            <div className="bg-[#070707] border border-[#151515] rounded-2xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#0b0b0b] border border-[#1f1f1f] flex items-center justify-center">
                  <Building className="w-6 h-6 text-[#b11226]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Facilities</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#b11226]"></span>
                  <span>State-of-the-art seminar hall</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#b11226]"></span>
                  <span>Professional audio-visual equipment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#b11226]"></span>
                  <span>Comfortable seating arrangement</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#b11226]"></span>
                  <span>Networking area for tea time</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#070707] border border-[#151515] rounded-3xl p-12 shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
              <div className="text-center">
                <Building className="w-24 h-24 text-[#b11226] mx-auto mb-8" />
                <h3 className="text-3xl font-bold mb-4 text-white">SEECS Seminar Hall</h3>
                <p className="text-gray-300 text-lg mb-6">
                  A prestigious venue at NUST, perfect for hosting inspiring events and
                  fostering meaningful connections.
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-[#0b0b0b] border border-[#1f1f1f] flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-[#b11226]" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">NUST Campus</p>
                    <p className="text-gray-400 text-sm">Islamabad, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
