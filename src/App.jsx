import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Services from './components/Services'
import Industries from './components/Industries'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <Hero />
      <Services />
      <Industries />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App
