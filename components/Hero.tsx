import { Calendar, Clock, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#040404] text-gray-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#141414]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6">
            Hustle Hour
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-8 text-gray-200">
            Where Vision Meets Reality
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Join us for an inspiring journey with industry leaders sharing their stories,
            challenges, and the path to success. Followed by an exclusive networking tea session.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#register"
              className="w-full sm:w-auto px-8 py-4 bg-[#b11226] text-white font-bold text-lg rounded-full shadow-[0_0_40px_rgba(177,18,38,0.25)]"
            >
              Register Now
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto px-8 py-4 border-2 border-[#2a2a2a] text-white font-bold text-lg rounded-full bg-black/40"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-[#080808] border border-[#1c1c1c] rounded-2xl p-6 shadow-[0_0_40px_rgba(0,0,0,0.35)]">
            <Calendar className="w-8 h-8 text-[#b11226] mx-auto mb-3" />
            <p className="text-sm text-gray-300 mb-1">Date</p>
            <p className="text-xl font-bold text-white">9 December</p>
          </div>

          <div className="bg-[#080808] border border-[#1c1c1c] rounded-2xl p-6 shadow-[0_0_40px_rgba(0,0,0,0.35)]">
            <Clock className="w-8 h-8 text-[#b11226] mx-auto mb-3" />
            <p className="text-sm text-gray-300 mb-1">Time</p>
            <p className="text-xl font-bold text-white">12:00 - 2:00 PM</p>
          </div>

          <div className="bg-[#080808] border border-[#1c1c1c] rounded-2xl p-6 shadow-[0_0_40px_rgba(0,0,0,0.35)]">
            <MapPin className="w-8 h-8 text-[#b11226] mx-auto mb-3" />
            <p className="text-sm text-gray-300 mb-1">Venue</p>
            <p className="text-xl font-bold text-white">SEECS Seminar Hall</p>
          </div>
        </div>
      </div>
    </section>
  )
}
