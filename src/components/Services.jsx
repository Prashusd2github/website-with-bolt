import { Workflow, Bot, Phone, Code, Check } from 'lucide-react'

const services = [
  {
    icon: Workflow,
    title: 'Automations',
    description: 'Streamline your business operations with intelligent workflow automation and process optimization.',
    color: 'cyan',
    features: [
      'Workflow automation and integration',
      'Process optimization and monitoring',
      'Data synchronization across platforms'
    ]
  },
  {
    icon: Bot,
    title: 'AI Agents',
    description: 'Deploy intelligent AI assistants that handle customer queries, automate tasks, and enhance productivity.',
    color: 'purple',
    features: [
      'Customer support chatbots',
      'Smart virtual assistants',
      'Automated task management'
    ]
  },
  {
    icon: Phone,
    title: 'Voice Agents',
    description: 'Provide 24/7 phone support with AI-powered voice agents that handle calls, bookings, and lead qualification.',
    color: 'green',
    features: [
      '24/7 phone support coverage',
      'Appointment scheduling automation',
      'Lead qualification and routing'
    ]
  },
  {
    icon: Code,
    title: 'Website Development',
    description: 'Build stunning, high-performance websites with custom design and AI-assisted rapid development.',
    color: 'orange',
    features: [
      'Custom web design and development',
      'E-commerce platform solutions',
      'AI-assisted rapid deployment'
    ]
  }
]

const colorClasses = {
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20 hover:border-cyan-500/50',
    icon: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    text: 'text-cyan-400'
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20 hover:border-purple-500/50',
    icon: 'bg-gradient-to-br from-purple-500 to-purple-600',
    text: 'text-purple-400'
  },
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/20 hover:border-green-500/50',
    icon: 'bg-gradient-to-br from-green-500 to-green-600',
    text: 'text-green-400'
  },
  orange: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20 hover:border-orange-500/50',
    icon: 'bg-gradient-to-br from-orange-500 to-orange-600',
    text: 'text-orange-400'
  }
}

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive AI-powered solutions designed to transform your business operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const colors = colorClasses[service.color]

            return (
              <div
                key={index}
                className={`relative p-6 rounded-xl backdrop-blur-sm border ${colors.border} ${colors.bg} transition-all duration-300 hover:scale-105`}
              >
                <div className={`w-14 h-14 rounded-lg ${colors.icon} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
