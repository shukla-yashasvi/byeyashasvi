import Contact from './components/Contact.tsx'
import Education from './components/Education.tsx'
import Experience from './components/Experience.tsx'
import Hero from './components/Hero.tsx'
import Identity from './components/Identity.tsx'
import Lab from './components/Lab.tsx'
import Playground from './components/Playground.tsx'
import Research from './components/Research.tsx'
import SignOff from './components/SignOff.tsx'
import SiteFooter from './components/SiteFooter.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import Work from './components/Work.tsx'
import './styles/landing.css'

function App() {
  return (
    <>
      <main>
        <div id="top" tabIndex={-1} className="landing">
          <SiteHeader />
          <Hero />
          <SiteFooter />
        </div>
        <Identity />
        <Work />
        <Experience />
        <Research />
        <Education />
        <Lab />
        <Playground />
        <Contact />
      </main>
      <SignOff />
    </>
  )
}

export default App
