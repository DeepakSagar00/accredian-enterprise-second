const footerSections = [
  {
    title: 'Product',
    links: ['Features', 'How It Works', 'Pricing', 'Security', 'Integrations'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Case Studies', 'Webinars', 'Help Center', 'API'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-white text-lg">Accredian</span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              India leading enterprise learning platform. Partner with top institutions to upskill your workforce.
            </p>
            <div className="flex gap-3">
              {['X', 'in', 'f', 'YT'].map((icon) => (
                <div
                  key={icon}
                  className="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center cursor-pointer transition-colors text-xs font-bold text-gray-300 hover:text-white"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            {year} Accredian (FullStack Education Pvt. Ltd.). All rights reserved.
          </p>
          <p className="text-xs">
            Made with love in India. Gurugram, Haryana.
          </p>
        </div>
      </div>
    </footer>
  )
}
