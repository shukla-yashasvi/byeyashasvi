import Hero from './components/Hero.tsx'
import SiteFooter from './components/SiteFooter.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import './styles/landing.css'

function App() {
  return (
    <div className="landing">
      <SiteHeader />
      <Hero />
      <SiteFooter />
    </div>
  )
}

export default App
