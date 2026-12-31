function SiteHeader() {
  return (
    <header className="site-header">
      <p className="site-header__brand">byeyashasvi.</p>
      <p className="annotation site-header__role">Independent developer</p>
      {/* Visual only until there are sections to index, so it is not a control. */}
      <p className="annotation site-header__index" aria-hidden="true">
        Index (+)
      </p>
    </header>
  )
}

export default SiteHeader
