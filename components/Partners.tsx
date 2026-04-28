const partners = [
  'IIT Guwahati',
  'IIT Kanpur',
  'IIM Lucknow',
  'IIM Visakhapatnam',
  'IIM Trichy',
  'XLRI',
  'SP Jain',
  'Great Lakes',
]

export default function Partners() {
  return (
    <section id="partners" className="py-14 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Programs certified by India most prestigious institutions
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5">
          {partners.map((name) => (
            <div
              key={name}
              className="px-5 py-3 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-sm font-bold text-gray-700 whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
