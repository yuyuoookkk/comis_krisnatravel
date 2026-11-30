import { airport } from "@/lib/data"
import { waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import Plumeria from "./Plumeria"
import SectionHead from "./SectionHead"

export default function Airport() {
  return (
    <section className="sec sec-stone" id="airport">
      <div className="wrap">
        <SectionHead label="Airport pickup · Ngurah Rai (DPS)" title="Pick your area, see the fare">
          A fixed price per vehicle. Your driver waits at the airport with mineral water, in a car
          from 2022 or newer.
        </SectionHead>

        <ul className="plaques">
          {airport.map((a) => (
            <li className="plaque" key={a.id}>
              <div className="name">
                <Plumeria />
                <div>
                  <strong>{a.dest}</strong>
                  <span>{a.sub}</span>
                </div>
              </div>
              {a.price ? (
                <div className="price" aria-label={`IDR ${a.price}k`}>
                  <small>IDR</small>
                  <b>{a.price}k</b>
                </div>
              ) : (
                <div className="price ask">Ask for fare</div>
              )}
              <a
                className="btn btn-gold"
                href={waLink(
                  a.price
                    ? `Hi! I'd like an airport pickup: Airport to ${a.dest} (IDR ${a.price}k).`
                    : `Hi! I'd like an airport pickup: Airport to ${a.dest}. Could you send me the fare?`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book on WhatsApp
              </a>
            </li>
          ))}
        </ul>

        <div className="more">
          <p>Staying somewhere else? Ask for the fare to your hotel.</p>
          <div className="row">
            <a
              className="btn btn-gold"
              href={waLink("Hi! I need an airport pickup to another area. Could you send me the fare?")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp
            </a>
            <CopyButton className="btn btn-line" />
          </div>
        </div>
      </div>
    </section>
  )
}
