"use client"

import { useState } from "react"
import { airport, tours } from "@/lib/data"
import { WECHAT_ID, waLink } from "@/lib/contact"
import CopyButton from "./CopyButton"
import SectionHead from "./SectionHead"
import WhatsAppIcon from "./WhatsAppIcon"

interface Service {
  id: string
  group: "airport" | "tours"
  label: string
  line: string
}

const services: Service[] = [
  ...airport.map((a) => ({
    id: `a-${a.id}`,
    group: "airport" as const,
    label: a.price ? `${a.dest} · ${a.price}k` : a.dest,
    line: a.price ? `Airport pickup to ${a.dest} (IDR ${a.price}k)` : `Airport pickup to ${a.dest} (please send me the fare)`,
  })),
  ...tours.map((t) => ({
    id: `t-${t.id}`,
    group: "tours" as const,
    label: t.name,
    line: `${t.name} (please send me the price)`,
  })),
]

export default function Booking() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const [date, setDate] = useState("")
  const [pax, setPax] = useState(2)
  const [flight, setFlight] = useState("")
  const [hotel, setHotel] = useState("")
  const [name, setName] = useState("")

  const current = services.find((s) => s.id === serviceId) ?? services[0]

  const lines = [`Hi! I'd like to book: ${current.line}.`]
  if (date) lines.push(`Date: ${date}`)
  lines.push(`Passengers: ${pax}`)
  if (flight.trim()) lines.push(`Flight / pickup time: ${flight.trim()}`)
  if (hotel.trim()) lines.push(`Hotel / pickup point: ${hotel.trim()}`)
  if (name.trim()) lines.push(`Name: ${name.trim()}`)
  const message = lines.join("\n")

  const pills = (group: Service["group"]) =>
    services
      .filter((s) => s.group === group)
      .map((s) => (
        <button
          key={s.id}
          type="button"
          className="pill"
          aria-pressed={s.id === serviceId}
          onClick={() => setServiceId(s.id)}
        >
          {s.label}
        </button>
      ))

  return (
    <section className="sec sec-stone-2" id="book">
      <div className="wrap">
        <SectionHead label="Transport booking" title="Book your ride in one message">
          Fill in the details and we write the message for you. Send it on WhatsApp, or copy it
          into WeChat. We confirm the car, the time and the price in that chat, and payment is
          arranged there too.
        </SectionHead>

        <div className="book">
          <div className="form">
            <div>
              <p className="group-label">AIRPORT PICKUP</p>
              <div className="pills">{pills("airport")}</div>
            </div>
            <div>
              <p className="group-label">TOURS</p>
              <div className="pills">{pills("tours")}</div>
            </div>

            <div className="fields">
              <div className="field">
                <label htmlFor="f-date">Travel date</label>
                <input id="f-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="field">
                <span className="lbl" id="pax-lbl">
                  Passengers
                </span>
                <div className="stepper" role="group" aria-labelledby="pax-lbl">
                  <button
                    type="button"
                    aria-label="One fewer passenger"
                    onClick={() => setPax((p) => Math.max(1, p - 1))}
                  >
                    -
                  </button>
                  <output aria-live="polite">{pax}</output>
                  <button
                    type="button"
                    aria-label="One more passenger"
                    onClick={() => setPax((p) => Math.min(15, p + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="fields">
              <div className="field">
                <label htmlFor="f-flight">Flight number or pickup time</label>
                <input
                  id="f-flight"
                  type="text"
                  value={flight}
                  onChange={(e) => setFlight(e.target.value)}
                  placeholder="Flight number and arrival time"
                />
              </div>
              <div className="field">
                <label htmlFor="f-hotel">Hotel or pickup point</label>
                <input
                  id="f-hotel"
                  type="text"
                  value={hotel}
                  onChange={(e) => setHotel(e.target.value)}
                  placeholder="Hotel, villa or address"
                />
              </div>
            </div>

            <div className="fields">
              <div className="field" style={{ maxWidth: 440 }}>
                <label htmlFor="f-name">Your name</label>
                <input
                  id="f-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name for the booking"
                />
              </div>
            </div>
          </div>

          <div className="lontar-wrap">
            <p className="group-label" style={{ margin: 0 }}>
              YOUR MESSAGE
            </p>
            <div className="lontar">{message}</div>
            <a
              className="btn btn-gold btn-lg"
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Send on WhatsApp
            </a>
            <CopyButton
              className="btn btn-line btn-lg"
              text={message}
              idleLabel="Copy message for WeChat"
              doneLabel="Message copied"
            />
            <CopyButton className="btn btn-line btn-lg" />
            <p className="id">
              WeChat ID <b>{WECHAT_ID}</b>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
