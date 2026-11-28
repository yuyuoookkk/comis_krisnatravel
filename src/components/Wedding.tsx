import { weddingCars } from "@/lib/data"
import { waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import Plumeria from "./Plumeria"
import SectionHead from "./SectionHead"

export default function Wedding() {
  return (
    <section className="sec sec-red" id="wedding">
      <div className="wrap">
        <SectionHead label="Wedding cars" title="A decorated car for your wedding day">
          Our cars can be customised and decorated to your request. Tell us the date, the venue
          and the style you want. We reply with the price on WhatsApp or WeChat.
        </SectionHead>

        <div className="cards">
          {weddingCars.map((c) => (
            <article className="card" key={c.id}>
              <div className="ph">
                <img src={c.img} alt={c.alt} />
              </div>
              <div className="body">
                <h3>{c.name}</h3>
                <p className="spec">{c.spec}</p>
                <div className="por">
                  <Plumeria />
                  Price on request
                </div>
                <div className="row">
                  <a
                    className="btn btn-gold btn-split"
                    href={waLink(`Hi! I'd like a wedding car quote: ${c.name}. Could you send me the price?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp
                  </a>
                  <CopyButton className="btn btn-line btn-split" />
                </div>
              </div>
            </article>
          ))}

          <div className="card-ask">
            <h3>Need a different car?</h3>
            <p>Ask which wedding cars are free on your date, and which decoration styles we can do.</p>
            <div className="row">
              <a
                className="btn btn-gold btn-split"
                href={waLink("Hi! I'd like a wedding car. Which cars are free on my date, and what is the price?")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
              <CopyButton className="btn btn-line btn-split" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
