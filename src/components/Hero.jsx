import { Rocket, ArrowRight } from 'lucide-react'

export default function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-gray-900"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-800/50 border border-cyan-500/30 backdrop-blur-sm mb-8">
          <Rocket className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-gray-300">AI-Powered Business Transformation</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          Transform Your Business with{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
            AI-Powered Solutions
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-12">
          Empower your UK SME with cutting-edge automation, intelligent AI agents, and custom website development.
          Transform workflows, enhance customer experiences, and accelerate growth with enterprise-grade AI technology.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center space-x-2"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="px-8 py-4 border-2 border-cyan-500/50 rounded-lg text-white font-semibold hover:bg-cyan-500/10 hover:border-cyan-500 transition-all"
          >
            View Our Services
          </button>
        </div>
      </div>
    </section>
  )
}
