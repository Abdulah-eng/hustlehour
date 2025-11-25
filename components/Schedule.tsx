import { Clock, Coffee, Mic, Users } from 'lucide-react'

const schedule = [
  {
    time: '12:00 PM',
    title: 'Welcome & Opening',
    description: 'Introduction to Hustle Hour and our distinguished speakers',
    icon: Users,
    duration: '15 min',
  },
  {
    time: '12:15 PM',
    title: 'CEO Keynote Speeches',
    description: 'CEOs share their inspiring journeys, challenges, and success stories',
    icon: Mic,
    duration: '60 min',
  },
  {
    time: '1:15 PM',
    title: 'Q&A Session',
    description: 'Interactive question and answer session with the audience',
    icon: Users,
    duration: '30 min',
  },
  {
    time: '1:45 PM',
    title: 'Tea Time Networking',
    description: 'Exclusive networking session over tea with CEOs and audience',
    icon: Coffee,
    duration: '15 min',
  },
]

export default function Schedule() {
  return (
    <section id="schedule" className="bg-[#050505] text-gray-200 py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f0f0f]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Event Schedule
          </h2>
          <p className="text-xl text-gray-300">
            Join us for an inspiring afternoon of stories, insights, and networking
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-[#1c1c1c] opacity-30" />
          <div className="space-y-12">
            {schedule.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="relative flex items-start space-x-6">
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-[#0b0b0b] border border-[#222] flex items-center justify-center">
                      <Icon className="w-8 h-8 text-[#b11226]" />
                    </div>
                  </div>
                  <div className="flex-1 bg-[#070707] border border-[#151515] rounded-2xl p-6 shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <div className="flex items-center space-x-4 mb-2 md:mb-0">
                        <Clock className="w-5 h-5 text-[#b11226]" />
                        <span className="text-2xl font-bold text-white">{item.time}</span>
                        <span className="text-sm text-gray-400">({item.duration})</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-[#070707] border border-[#151515] rounded-2xl p-6 shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
            <p className="text-lg text-gray-300 mb-2">
              <span className="font-bold text-[#b11226]">Date:</span> 9 December 2024
            </p>
            <p className="text-lg text-gray-300">
              <span className="font-bold text-[#b11226]">Duration:</span> 2 hours (12:00 PM - 2:00 PM)
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
