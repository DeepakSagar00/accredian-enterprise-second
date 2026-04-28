const features = [
  {
    icon: '📊',
    title: 'Real-Time Analytics Dashboard',
    description: 'Track completion rates, scores, and ROI through a live command center. Monthly business reviews keep learning sticky.',
  },
  {
    icon: '🧑',
    title: 'Live Expert Mentorship',
    description: '1:1 sessions with 500+ industry practitioners across AI/ML, Data Science, Product Management, and Leadership.',
  },
  {
    icon: '🤝',
    title: 'Cohort-Based Learning',
    description: 'Foster collaboration with synchronized learning paths. Structured cohorts drive completion rates above 94%.',
  },
  {
    icon: '⚙️',
    title: 'Custom Curriculum',
    description: 'Tailor programs entirely to your organization skill gaps, tech stack, and strategic business goals.',
  },
  {
    icon: '🏅',
    title: 'Recognized Certifications',
    description: 'Globally recognized credentials from IITs, IIMs, and partner institutions. Verifiable, shareable, and career-defining.',
  },
  {
    icon: '🤖',
    title: 'AI-Driven Learning Paths',
    description: 'Adaptive engine surfaces the right content at the right time, maximizing engagement and knowledge retention.',
  },
  {
    icon: '🌍',
    title: 'Global Scalability',
    description: 'Seamlessly upskill distributed teams across different timezones and geographies from 50 to 5000 employees.',
  },
  {
    icon: '📋',
    title: 'End-to-End Program Management',
    description: 'From skills gap analysis to onboarding, mentorship, and ongoing reviews we manage the full learning journey.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Platform Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            The complete operating system for enterprise learning
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Everything you need to design, deliver, and measure high-impact learning programs at any scale.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-gray-50 hover:bg-blue-600 rounded-2xl p-6 transition-all duration-300 cursor-default"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 group-hover:text-white text-base mb-2 transition-colors">
                {f.title}
              </h3>
              <p className="text-sm text-gray-500 group-hover:text-blue-100 leading-relaxed transition-colors">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
