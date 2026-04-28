const steps = [
  {
    step: '01',
    title: 'Discovery & Skill Gap Analysis',
    description: 'Our consultants map your organization skill gaps, business goals, and strategic requirements through deep-dive workshops.',
  },
  {
    step: '02',
    title: 'Custom Program Co-Design',
    description: 'We co-create a custom learning journey with academic partners from IITs, IIMs, and global universities tailored to your context.',
  },
  {
    step: '03',
    title: 'Onboarding & Launch',
    description: 'Onboard teams with platform access, orientation sessions, and mentor assignments. We handle everything so you do not have to.',
  },
  {
    step: '04',
    title: 'Continuous Analytics & Reviews',
    description: 'Real-time analytics and monthly business reviews track ROI, completion rates, and engagement keeping learning measurable.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            From discovery to delivery in 4 simple steps
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            We manage the full enterprise learning lifecycle, so your HR and L&D teams can focus on what matters.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-white border-2 border-blue-600 rounded-2xl flex items-center justify-center shadow-md">
                <span className="text-2xl font-bold text-blue-600">{s.step}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
