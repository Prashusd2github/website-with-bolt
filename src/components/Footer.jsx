import { Bot } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Apex AI Solutions</span>
          </div>

          <p className="text-gray-400 max-w-md">
            Transforming UK businesses with intelligent automation
          </p>

          <div className="pt-4 border-t border-gray-800 w-full">
            <p className="text-gray-500 text-sm">
              &copy; 2024 Apex AI Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
