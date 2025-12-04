const industries = [
  {
    emoji: '🛒',
    title: 'E-Commerce',
    description: 'Automate order processing, customer service, and inventory management to scale your online business efficiently.'
  },
  {
    emoji: '⚕️',
    title: 'Healthcare',
    description: 'Streamline appointment scheduling, patient communications, and administrative tasks while maintaining compliance.'
  },
  {
    emoji: '💼',
    title: 'Financial Services',
    description: 'Enhance client communications, automate reporting, and improve operational efficiency with secure AI solutions.'
  },
  {
    emoji: '🏢',
    title: 'Commercial',
    description: 'Transform your business operations with intelligent automation for sales, support, and back-office processes.'
  }
]

export default function Industries() {
  return (
    <section id="industries" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Industries We <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Serve</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Tailored AI solutions for UK SMEs across diverse industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="relative p-6 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl mb-4">{industry.emoji}</div>
              <h3 className="text-xl font-bold text-white mb-3">{industry.title}</h3>
              <p className="text-gray-400 text-sm">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
