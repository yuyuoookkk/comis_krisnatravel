import { fleet } from "@/lib/data"
import { waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import Plumeria from "./Plumeria"
import SectionHead from "./SectionHead"

export default function Fleet() {
  return (
    <section className="sec sec-stone" id="fleet">
      <div className="wrap">
        <SectionHead label="Our cars" title="Pick the car that fits your group">
          Tell us how many of you are travelling and we suggest a car. Ask for the price of the
          car you want on WhatsApp or WeChat.
        </SectionHead>

        <div className="fleet">
          {fleet.map((f) => (
            <article className="fleet-card" key={f.id}>
              <div>
                <h3>{f.name}</h3>
                <p className="blurb">{f.blurb}</p>
              </div>
              <ul className="models">
                {f.models.map((m) => (
                  <li key={m}>
                    <Plumeria />
                    {m}
                  </li>
                ))}
              </ul>
              {f.more && <p className="more-note">{f.more}</p>}
              <div className="row">
                <a
                  className="btn btn-gold btn-split"
                  href={waLink(
                    `Hi! I'd like to ask about a ${f.name} (${f.models.join(", ")}). Is it free on my date, and what is the price?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
                <CopyButton className="btn btn-line btn-split" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
