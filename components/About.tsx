import { Coffee, Lightbulb, Target, Users } from 'lucide-react'

const features = [
  {
    icon: Lightbulb,
    title: 'Inspiring Stories',
    description: 'Learn from CEOs who have built successful companies from the ground up',
  },
  {
    icon: Target,
    title: 'Real Experiences',
    description: 'Hear firsthand accounts of challenges, failures, and triumphs',
  },
  {
    icon: Users,
    title: 'Networking',
    description: 'Connect with industry leaders and like-minded individuals',
  },
  {
    icon: Coffee,
    title: 'Tea Time',
    description: 'Exclusive networking session over tea with CEOs and audience',
  },
]

const expectations = [
  'Inspiring keynote speeches from successful CEOs',
  'Real stories about building companies from scratch',
  'Insights into overcoming challenges and failures',
  'Q&A session with industry leaders',
  'Exclusive tea time networking with CEOs and audience',
]

export default function About() {
  return (
    <section id="about" className="bg-[#050505] text-gray-200 py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            About The Event
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hustle Hour is a unique opportunity to learn from the best. CEOs from multiple
            companies will share their journey, the obstacles they faced, and how they
            reached the pinnacle of success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="bg-[#070707] border border-[#151515] rounded-2xl p-8 text-center shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] flex items-center justify-center">
                  <Icon className="text-[#b11226]" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="bg-[#080808] border border-[#151515] rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-6 text-center text-white">
            What to Expect
          </h3>
          <div className="space-y-4">
            {expectations.map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <span className="w-3 h-3 rounded-full bg-[#b11226]" />
                <p className="text-lg text-gray-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

