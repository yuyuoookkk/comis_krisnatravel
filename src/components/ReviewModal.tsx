"use client"

import { useEffect, useState } from "react"
import { submitReview } from "@/lib/reviews"
import { waLink } from "@/lib/contact"
import Stars from "./Stars"

const MAX_COMMENT = 1000

export default function ReviewModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("")
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [comment, setComment] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
  const [error, setError] = useState(false)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  const n = name.trim()
  const c = comment.trim()
  const valid = n.length >= 2 && n.length <= 60 && rating >= 1 && c.length >= 10 && c.length <= MAX_COMMENT

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!valid || status === "sending") return
    setStatus("sending")
    setError(false)
    try {
      await submitReview({ name: n, rating, comment: c })
      setStatus("sent")
    } catch {
      setStatus("idle")
      setError(true)
    }
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Write a review"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>

        {status === "sent" ? (
          <div className="modal-done">
            <h3>Suksma, thank you!</h3>
            <p>Your review has been sent. It will appear on the site once we have read it.</p>
            <button type="button" className="btn btn-gold btn-lg" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <p className="eyebrow">Your experience</p>
            <h3>Write a review</h3>
            <p className="modal-sub">Tell other travellers how your trip went. We read every review before it goes up.</p>

            <p className="lbl" id="rate-lbl">Your rating</p>
            <div className="rate" role="group" aria-labelledby="rate-lbl" onMouseLeave={() => setHovered(0)}>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-label={`${v} star${v > 1 ? "s" : ""}`}
                  aria-pressed={rating === v}
                  onClick={() => setRating(v)}
                  onMouseEnter={() => setHovered(v)}
                >
                  <Stars rating={v <= (hovered || rating) ? 5 : 0} size={36} single />
                </button>
              ))}
            </div>

            <div className="field">
              <label htmlFor="rv-name">Your name</label>
              <input id="rv-name" type="text" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sarah from Australia" />
            </div>
            <div className="field">
              <label htmlFor="rv-text">Your review</label>
              <textarea id="rv-text" rows={5} value={comment} maxLength={MAX_COMMENT} onChange={(e) => setComment(e.target.value)} placeholder="What did you enjoy? How was your driver?" />
              <p className="count">{c.length}/{MAX_COMMENT}</p>
            </div>

            {error && (
              <p className="modal-err">
                Something went wrong. Please try again, or{" "}
                <a href={waLink("Hi! I'd like to leave a review.")} target="_blank" rel="noopener noreferrer">
                  message us on WhatsApp
                </a>
                .
              </p>
            )}

            <button type="submit" className="btn btn-gold btn-lg" disabled={!valid || status === "sending"}>
              {status === "sending" ? "Sending…" : "Submit review"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
