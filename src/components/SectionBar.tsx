import '../styles/section-bar.css'

type SectionBarProps = {
  label: string
  annotation?: string
}

/* The numbered strip that opens a section. The section sets --divider. */
function SectionBar({ label, annotation }: SectionBarProps) {
  return (
    <div className="section-bar annotation">
      <p>{label}</p>
      {annotation && <p>{annotation}</p>}
    </div>
  )
}

export default SectionBar
