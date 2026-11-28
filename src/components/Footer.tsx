import { BRAND_NAME, EMAIL, GENERAL_MESSAGE, WECHAT_ID, WHATSAPP_DISPLAY, waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="col">
          <p className="name">{BRAND_NAME}</p>
          <p className="suksma">
            Suksma, thank you for visiting. Every booking and every payment goes through WhatsApp
            or WeChat.
          </p>
        </div>

        <div className="col">
          <div className="line">
            <span>WhatsApp</span>
            <b>{WHATSAPP_DISPLAY}</b>
            <a
              className="btn btn-gold btn-sm"
              href={waLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open chat
            </a>
          </div>
          <div className="line">
            <span>WeChat</span>
            <b>{WECHAT_ID}</b>
            <CopyButton className="btn btn-line btn-sm" />
          </div>
          <div className="line">
            <span>Email</span>
            <b>{EMAIL}</b>
          </div>
        </div>
      </div>
      <div className="wrap copy">© {BRAND_NAME}. All rights reserved.</div>
    </footer>
  )
}
