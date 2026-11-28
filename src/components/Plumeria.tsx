// A frangipani (kamboja) flower: five curved petals round a gold heart.
const PETAL = "M0 0C-24-8-20-44 3-47C24-43 15-12 0 0Z"

export default function Plumeria({ className = "plum" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path key={deg} d={PETAL} transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="8" fill="#e0a93b" />
    </svg>
  )
}
