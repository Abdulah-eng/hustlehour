'use client'

import { type ChangeEvent, type FormEvent, useState } from 'react'
import { CheckCircle, Mail, Phone, Send, User } from 'lucide-react'

type FormData = {
  name: string
  email: string
  phone: string
  message: string
}

const initialState: FormData = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

export default function Registration() {
  const [formData, setFormData] = useState<FormData>(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null) // Clear error when user types
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit registration')
      }

      setSubmitted(true)
      setFormData(initialState)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="register" className="bg-[#050505] text-gray-200 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Register Now
          </h2>
          <p className="text-xl text-gray-300">
            Secure your spot for this exclusive event. Limited seats available!
          </p>
        </div>

        <div className="bg-[#070707] border border-[#151515] rounded-3xl p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          {submitted ? (
            <div className="text-center space-y-4">
              <CheckCircle className="w-24 h-24 text-[#1fa971] mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4 text-white">Registration Successful!</h3>
              <p className="text-gray-300 text-lg">
                We've received your registration. You'll receive a confirmation email shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-semibold text-gray-300">
                  <span className="flex items-center gap-2 uppercase tracking-[0.2em] text-xs text-gray-500">
                    <User size={14} className="text-[#b11226]" />
                    Full Name
                  </span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#1f1f1f] bg-[#050505] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#b11226]"
                    placeholder="Sara Khan"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-gray-300">
                  <span className="flex items-center gap-2 uppercase tracking-[0.2em] text-xs text-gray-500">
                    <Mail size={14} className="text-[#b11226]" />
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#1f1f1f] bg-[#050505] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#b11226]"
                    placeholder="you@company.com"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm font-semibold text-gray-300">
                <span className="flex items-center gap-2 uppercase tracking-[0.2em] text-xs text-gray-500">
                  <Phone size={14} className="text-[#b11226]" />
                  Phone
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#1f1f1f] bg-[#050505] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#b11226]"
                  placeholder="+92 3XX XXXXXXX"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-semibold text-gray-300">
                <span className="uppercase tracking-[0.2em] text-xs text-gray-500">
                  Message (Optional)
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-lg border border-[#1f1f1f] bg-[#050505] px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#b11226] resize-none"
                  placeholder="Any questions or special requests?"
                />
              </label>

              {error && (
                <div className="bg-[#1a0a0a] border border-[#b11226] rounded-lg p-4 text-[#b11226] text-sm">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#b11226] py-4 font-bold text-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#8f0e1e] transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Register for Hustle Hour
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm">
          Questions? Email{' '}
          <a href="mailto:info@hustlehour.com" className="text-[#b11226] font-semibold">
            info@hustlehour.com
          </a>
        </p>
      </div>
    </section>
  )
}

