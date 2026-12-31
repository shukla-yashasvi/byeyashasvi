import SiteIndex from './SiteIndex.tsx'

function SiteHeader() {
  return (
    <header className="site-header">
      <p className="site-header__brand">byeyashasvi.</p>
      <p className="annotation site-header__role">Independent developer</p>
      <SiteIndex />
    </header>
  )
}

export default SiteHeader
