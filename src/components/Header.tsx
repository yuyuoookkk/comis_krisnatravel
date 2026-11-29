import { BRAND_INITIAL, BRAND_NAME, GENERAL_MESSAGE, waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import WhatsAppIcon from "./WhatsAppIcon"

const links = [
  { href: "#airport", label: "Airport" },
  { href: "#tours", label: "Tours" },
  { href: "#fleet", label: "Cars" },
  { href: "#book", label: "Book" },
  { href: "#wedding", label: "Wedding" },
  { href: "#reviews", label: "Reviews" },
]

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top">
          <span className="seal" aria-hidden="true">
            {BRAND_INITIAL}
          </span>
          <b>{BRAND_NAME}</b>
        </a>

        <nav className="nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="actions">
          <a
            className="btn btn-gold btn-sm"
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          <CopyButton className="btn btn-line btn-sm" />
        </div>
      </div>
    </header>
  )
}
