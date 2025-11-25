import Image from 'next/image'
import { Linkedin } from 'lucide-react'

const ceos = [
  {
    name: 'Ameer Hamza Baig',
    company: 'Search O Pal',
    role: 'Founder',
    bio: 'Builder behind Pakistan’s leading AI-first recruitment platform.',
    image: '/ameerhamza.jpg',
  },
  {
    name: 'Fawad Hussain',
    company: 'Markaz',
    role: 'Co-Founder & CTO',
    bio: 'Engineering grit and product obsession poured into Markaz.',
    image: '/fawadhussain.jpg',
  },
  {
    name: 'Kashaf Akhtar',
    company: 'InLights',
    role: 'Co Founder',
    bio: 'Building innovative solutions with a focus on execution and impact.',
    image: '/kashaf.jpeg',
  },
  {
    name: 'Umair Aslam',
    company: 'Markaz',
    role: 'Co-Founder',
    bio: 'Turning raw ideas into revenue with relentless focus.',
    image: '/umairaslam.jpg',
  },
  {
    name: 'Aman',
    company: 'Vector Inc',
    role: 'Co Founder',
    bio: 'Driving innovation and growth through strategic execution.',
    image: '/aman.jpeg',
  },
]

export default function Speakers() {
  return (
    <section id="speakers" className="bg-[#040404] text-gray-200 py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f0f0f]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b11226]">Inside The Lineup</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Founders who speak in facts, not fluff.</h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Every speaker has scars, receipts, and a willingness to share the hard parts of the climb.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ceos.map((ceo) => (
            <article
              key={ceo.image}
              className="bg-[#070707] border border-[#151515] rounded-2xl p-6 flex flex-col gap-6 hover:border-[#b11226]"
            >
              <div className="flex items-center gap-5">
                <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-[#1a1a1a]">
                  <Image src={ceo.image} alt={ceo.name} fill className="object-cover" sizes="96px" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#b11226]">{ceo.company}</p>
                  <h3 className="text-2xl font-semibold text-white">{ceo.name}</h3>
                  <p className="text-gray-400 text-sm">{ceo.role}</p>
                </div>
              </div>
              <p className="text-gray-300">{ceo.bio}</p>
              <div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#b11226] border border-[#1f1f1f] rounded-md px-3 py-2"
                >
                  <Linkedin size={16} />
                  Continue The Conversation
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm uppercase tracking-[0.4em]">
          Additional operators will be announced quietly.
        </p>
      </div>
    </section>
  )
}

