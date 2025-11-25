import { Calendar, Clock, Linkedin, Mail, MapPin, Twitter, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#030303] border-t border-[#0f0f0f]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Hustle Hour</h3>
            <p className="text-gray-400 mb-4">
              An inspiring event where vision meets reality. Join us for stories of success,
              challenges, and networking with industry leaders.
            </p>
            <div className="flex space-x-4">
              {[Linkedin, Twitter, Facebook].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#070707] border border-[#151515] flex items-center justify-center hover:bg-[#0b0b0b] transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#b11226]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {['About', 'Speakers', 'Schedule', 'Venue', 'Register'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-[#b11226] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Event Details</h3>
            <ul className="space-y-3 text-gray-400">
              {[
                { icon: Calendar, text: '9 December 2024', color: 'text-[#b11226]' },
                { icon: Clock, text: '12:00 PM - 2:00 PM', color: 'text-[#b11226]' },
                { icon: MapPin, text: 'SEECS Seminar Hall, NUST', color: 'text-[#b11226]' },
                { icon: Mail, text: 'info@hustlehour.com', color: 'text-[#b11226]' },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={index} className="flex items-center space-x-2">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                    <span>{item.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#0f0f0f] pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Hustle Hour. Organized by NUST SEECS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
