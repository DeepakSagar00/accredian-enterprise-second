const metrics = [
  { value: '500+', label: 'Enterprise Clients', icon: '🏢' },
  { value: '10K+', label: 'Employees Upskilled', icon: '💻' },
  { value: '94%', label: 'Avg. Completion Rate', icon: '📈' },
  { value: '50+', label: 'IIT/IIM Programs', icon: '🎓' },
  { value: '500+', label: 'Industry Mentors', icon: '👨' },
  { value: '40%', label: 'Productivity Increase', icon: '⚡' },
]

export default function StatsStrip() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Proven results, measurable ROI
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Join 500+ enterprises that have transformed their workforce with Accredian.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-2">{m.icon}</div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{m.value}</div>
              <div className="text-xs text-gray-500 leading-tight">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
