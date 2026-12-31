import '../styles/contact.css'

/* Read once when the page loads. */
const YEAR = new Date().getFullYear()

/* The page's closing footer. */
function SignOff() {
  return (
    <footer className="sign-off" data-surface="orange">
      <p className="sign-off__word">Bye.</p>
      <div className="sign-off__bar annotation">
        <p>© {YEAR} Yashasvi Shukla</p>
        <a href="#top">
          Until next time. <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}

export default SignOff
