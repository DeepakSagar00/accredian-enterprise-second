const testimonials = [
  {
    quote: 'Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team velocity improved by 40%. The ROI is undeniable.',
    name: 'Rahul Mehta',
    title: 'CHRO, FinTech Corp',
    initials: 'RM',
    color: 'bg-blue-600',
  },
  {
    quote: 'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.',
    name: 'Priya Sharma',
    title: 'VP Engineering, CloudScale',
    initials: 'PS',
    color: 'bg-violet-600',
  },
  {
    quote: 'We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking easy. Completion rates hit 96% which was unprecedented for us.',
    name: 'Anjali Kapoor',
    title: 'L&D Head, Globalink',
    initials: 'AK',
    color: 'bg-teal-600',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Customer Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by L&D leaders across India
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Hear from CHROs and L&D leaders who have transformed their organizations with Accredian Enterprise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="text-yellow-400 text-3xl mb-5">★★★★★</div>
              <blockquote className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                {t.quote}
              </blockquote>
              <div className="flex items-center gap-3">
                <div className={'w-10 h-10 ' + t.color + ' rounded-full flex items-center justify-center'}>
                  <span className="text-white text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
