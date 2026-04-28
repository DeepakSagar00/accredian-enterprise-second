'use client'
import { useState } from 'react'

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  teamSize: string
  message: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    teamSize: '',
    message: '',
  })
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): Partial<FormData> => {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Valid email required'
    if (!form.company.trim()) e.company = 'Company name is required'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', company: '', phone: '', teamSize: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const base = 'w-full px-4 py-3 rounded-xl border text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all'

  const inputClass = (field: keyof FormData) =>
    errors[field] ? base + ' border-red-400 bg-red-50' : base + ' border-gray-200 bg-white'

  if (status === 'success') {
    return (
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-950 to-blue-600">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-2xl p-12">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">You are on the list!</h3>
            <p className="text-gray-500 text-sm">
              Our team will reach out within 24 hours to schedule your discovery call.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-950 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div className="text-white">
            <span className="inline-block text-yellow-300 font-semibold text-sm uppercase tracking-widest mb-3">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Ready to upskill your workforce at scale?
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Talk to our enterprise learning consultants. We will map your skill gaps and show you
              how Accredian Enterprise delivers measurable ROI.
            </p>
            <div className="space-y-5">
              {[
                { icon: '🗓️', text: 'Free 30-min discovery call with our team' },
                { icon: '🎓', text: 'Custom program designed for your org goals' },
                { icon: '📈', text: 'ROI modeling and impact projection included' },
                { icon: '⚡', text: 'Get onboarded in as little as 2 weeks' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <span className="text-blue-100 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Book a Free Demo</h3>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Rahul Mehta" className={inputClass('name')}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Work Email *</label>
                  <input
                    name="email" value={form.email} onChange={handleChange}
                    type="email" placeholder="rahul@company.com" className={inputClass('email')}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Company Name *</label>
                  <input
                    name="company" value={form.company} onChange={handleChange}
                    placeholder="Acme Corp" className={inputClass('company')}
                  />
                  {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone Number</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    type="tel" placeholder="+91 98765 43210" className={inputClass('phone')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Team Size</label>
                <select name="teamSize" value={form.teamSize} onChange={handleChange} className={inputClass('teamSize')}>
                  <option value="">Select team size</option>
                  <option value="1-50">1 to 50 employees</option>
                  <option value="51-200">51 to 200 employees</option>
                  <option value="201-500">201 to 500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">What are you looking to achieve?</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={3} placeholder="Tell us about your upskilling goals..."
                  className={inputClass('message') + ' resize-none'}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-70 text-sm"
              >
                {status === 'loading' ? 'Submitting...' : 'Request a Free Demo'}
              </button>

              {status === 'error' && (
                <p className="text-red-500 text-xs text-center">Something went wrong. Please try again.</p>
              )}

              <p className="text-xs text-gray-400 text-center">
                By submitting, you agree to our Privacy Policy. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
