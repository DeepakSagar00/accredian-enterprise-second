'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { value: '500+', label: 'Enterprise Clients' },
  { value: '94%', label: 'Completion Rate' },
  { value: '40%', label: 'Productivity Boost' },
  { value: '10K+', label: 'Employees Upskilled' },
]

const progressItems = [
  { name: 'Data Science & AI', pct: 87 },
  { name: 'Product Management', pct: 72 },
  { name: 'ML Engineering', pct: 64 },
  { name: 'Leadership & CXO', pct: 91 },
]

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    el.classList.add('opacity-100', 'translate-y-0')
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-600"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            ref={heroRef}
            className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">India No.1 Enterprise Learning Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Upskill Your Workforce{' '}
              <span className="text-yellow-400">at Scale</span>
            </h1>

            <p className="text-lg text-blue-100 leading-relaxed mb-8 max-w-xl">
              Partner with IITs, IIMs, and global universities to deliver custom learning programs,
              live mentorship, and real-time analytics all in one powerful platform.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-7 py-3.5 rounded-xl hover:bg-yellow-300 transition-colors text-base shadow-lg"
              >
                Get a Free Demo
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-colors text-base"
              >
                Explore Features
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-blue-200 text-sm mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative w-full h-96">
              <div className="absolute top-0 right-16 w-80 bg-white rounded-2xl shadow-2xl p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-semibold text-gray-600">Learning Progress</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Live</span>
                </div>
                {progressItems.map((item) => (
                  <div key={item.name} className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>{item.name}</span>
                      <span className="font-semibold">{item.pct}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: item.pct + '%' }}
                      />
                    </div>
                  </div>
                ))}
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Overall completion</span>
                  <span className="text-lg font-bold text-blue-600">94%</span>
                </div>
              </div>

              <div className="absolute bottom-10 left-0 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 bg-yellow-100 rounded-lg flex items-center justify-center text-lg">🏆</div>
                <div>
                  <div className="text-xs text-gray-500">Certifications Issued</div>
                  <div className="text-sm font-bold text-gray-800">12,400+</div>
                </div>
              </div>

              <div className="absolute bottom-0 right-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center text-lg">🎓</div>
                <div>
                  <div className="text-xs text-gray-500">IIT/IIM Programs</div>
                  <div className="text-sm font-bold text-gray-800">50+ Active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L48 50C96 40 192 20 288 15C384 10 480 20 576 30C672 40 768 50 864 50C960 50 1056 40 1152 30C1248 20 1344 10 1392 5L1440 0V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
