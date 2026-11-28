import Plumeria from "./Plumeria"

interface SectionHeadProps {
  label: string
  title: string
  children: React.ReactNode
}

// Label, title, a line-flower-line ornament and one paragraph.
export default function SectionHead({ label, title, children }: SectionHeadProps) {
  return (
    <div className="sec-head">
      <p className="eyebrow">{label}</p>
      <h2 className="h2">{title}</h2>
      <div className="orn" aria-hidden="true">
        <Plumeria />
      </div>
      <p className="lede">{children}</p>
    </div>
  )
}
