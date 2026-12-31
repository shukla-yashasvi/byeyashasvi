import Hero from './components/Hero.tsx'
import Identity from './components/Identity.tsx'
import SiteFooter from './components/SiteFooter.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import './styles/landing.css'

function App() {
  return (
    <main>
      <div className="landing">
        <SiteHeader />
        <Hero />
        <SiteFooter />
      </div>
      <Identity />
    </main>
  )
}

export default App
