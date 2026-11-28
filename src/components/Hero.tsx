import { BRAND_NAME, GENERAL_MESSAGE, WECHAT_ID, waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import Plumeria from "./Plumeria"
import WhatsAppIcon from "./WhatsAppIcon"

const facts = ["Cars 2022 and newer", "Mineral water on airport pickups", "Petrol included on tours"]

// One half of the split gate (candi bentar). The right half is the left one mirrored in CSS.
function Gate({ side }: { side: "l" | "r" }) {
  return (
    <div className={`gate gate-${side}`} aria-hidden="true">
      <svg viewBox="0 0 120 400" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 400V330H20V270H40V210H60V150H80V90H100V30H120V400Z" />
        <path
          fill="none"
          stroke="#e0a93b"
          strokeOpacity=".55"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          d="M0 330H20V270H40V210H60V150H80V90H100V30H120"
        />
        <path
          fill="none"
          stroke="#e0a93b"
          strokeOpacity=".28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          d="M10 330V400M30 270V400M50 210V400M70 150V400M90 90V400M110 30V400"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Gate side="l" />
      <Gate side="r" />

      <div className="wrap">
        <div className="hero-core">
          <p className="om">Om Swastiastu</p>
          <h1>{BRAND_NAME}</h1>
          <p className="lede">
            Airport pickup, island tours and wedding cars with a private driver. Message us to
            book. We confirm and take payment on WhatsApp or WeChat.
          </p>

          <div className="cta">
            <a
              className="btn btn-gold btn-lg"
              href={waLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Book on WhatsApp
            </a>
            <CopyButton className="btn btn-line btn-lg" />
          </div>
          <p className="wechat-line">
            WeChat ID <b>{WECHAT_ID}</b>
          </p>

          <ul className="facts">
            {facts.map((f) => (
              <li key={f}>
                <Plumeria />
                {f}
              </li>
            ))}
          </ul>

          <figure className="gateway">
            <div className="in">
              <img src="/assets/dest-canggu.jpg" alt="Canggu" width={880} height={495} />
              <figcaption className="tag">
                <span>AIRPORT TO CANGGU</span>
                <b>IDR 350k</b>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
