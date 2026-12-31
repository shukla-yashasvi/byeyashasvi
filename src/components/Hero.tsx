function Hero() {
  return (
    <div className="hero">
      <h1 className="hero__name">
        <span className="hero__row hero__row--first">Yashasvi</span>{' '}
        <span className="hero__row hero__row--last">Shukla.</span>
      </h1>

      <div className="hero__intro">
        <p className="hero__statement">No final version exists.</p>
        <p className="annotation hero__descriptor">
          Engineer. Among other things.
        </p>
        <a
          className="hero__mark"
          data-surface="orange"
          href="#about"
          aria-label="Continue to the human behind the machine"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 7v12H7" strokeWidth="2.5" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default Hero
