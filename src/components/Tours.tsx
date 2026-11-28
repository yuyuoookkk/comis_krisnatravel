import { tours } from "@/lib/data"
import { waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import Plumeria from "./Plumeria"
import SectionHead from "./SectionHead"

export default function Tours() {
  return (
    <section className="sec sec-paras" id="tours">
      <div className="wrap">
        <SectionHead label="Tours with a private driver" title="Choose a tour, then ask for the price">
          Tour prices depend on your dates and group size. Message us and we send you a quote.
        </SectionHead>

        <div className="cards cards-grid">
          {tours.map((t) => (
            <article className="card" key={t.id}>
              <div className="ph">
                <img src={t.img} alt={t.alt} />
              </div>
              <div className="body">
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <div className="por">
                  <Plumeria />
                  Price on request
                </div>
                <div className="row">
                  <a
                    className="btn btn-ink btn-split"
                    href={waLink(`Hi! I'm interested in the ${t.name}. Could you send me the price?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp
                  </a>
                  <CopyButton className="btn btn-line-ink btn-split" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
