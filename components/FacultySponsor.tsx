import Image from 'next/image'
import { Linkedin } from 'lucide-react'

export default function FacultySponsor() {
  return (
    <section id="faculty-sponsor" className="bg-[#050505] text-gray-200 py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b11226] mb-4">Faculty Sponsor</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Faculty Sponsor</h2>
        </div>

        <div className="flex justify-center">
          <article className="bg-[#070707] border border-[#151515] rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 max-w-3xl hover:border-[#b11226] transition-colors">
            <div className="relative w-48 h-48 rounded-xl overflow-hidden border border-[#1a1a1a] flex-shrink-0">
              <Image src="/ehsan.jpeg" alt="Ehsan Ul Hassan" fill className="object-cover" sizes="192px" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#b11226] mb-2">
                  School of Electrical Engineering and Computer Science
                </p>
                <h3 className="text-3xl font-semibold text-white mb-2">Ehsan Ul Hassan</h3>
                <p className="text-gray-400 text-lg">Assistant Professor</p>
              </div>
              <div>
                <a
                  href="https://www.linkedin.com/in/seecs-nust-43a450213/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#b11226] border border-[#1f1f1f] rounded-md px-4 py-2 hover:bg-[#0b0b0b] transition-colors"
                >
                  <Linkedin size={18} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

