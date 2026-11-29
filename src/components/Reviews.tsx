"use client"

import { useEffect, useState } from "react"
import { fetchApprovedReviews, reviewsEnabled, type Review } from "@/lib/reviews"
import { waLink } from "@/lib/contact"
import ReviewModal from "./ReviewModal"
import SectionHead from "./SectionHead"
import Stars from "./Stars"

function month(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!reviewsEnabled) return
    let active = true
    fetchApprovedReviews()
      .then((d) => active && setReviews(d))
      .catch(() => {})
      .finally(() => active && setLoaded(true))
    return () => {
      active = false
    }
  }, [])

  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0

  return (
    <section className="sec sec-stone" id="reviews">
      <div className="wrap">
        <SectionHead label="Guest reviews" title="What our guests say">
          Every review is read by us before it goes on this page.
        </SectionHead>

        {reviews.length > 0 && (
          <p className="avg">
            <b>{average.toFixed(1)}</b>
            <Stars rating={Math.round(average)} />
            <span>from {reviews.length} review{reviews.length > 1 ? "s" : ""}</span>
          </p>
        )}

        {reviews.length > 0 ? (
          <div className="rv-grid">
            {reviews.map((r) => (
              <figure className="rv" key={r.id}>
                <Stars rating={r.rating} />
                <blockquote>{r.comment}</blockquote>
                <figcaption>
                  <span className="av" aria-hidden="true">{r.name.charAt(0).toUpperCase()}</span>
                  <span>
                    <b>{r.name}</b>
                    <small>{month(r.created_at)}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          loaded && <p className="rv-empty">No reviews yet. Be the first to tell us about your trip.</p>
        )}

        <div className="rv-actions">
          {reviewsEnabled ? (
            <button type="button" className="btn btn-gold btn-lg" onClick={() => setOpen(true)}>
              Write a review
            </button>
          ) : (
            <a className="btn btn-gold btn-lg" href={waLink("Hi! I'd like to leave a review.")} target="_blank" rel="noopener noreferrer">
              Send a review on WhatsApp
            </a>
          )}
        </div>
      </div>
      {open && <ReviewModal onClose={() => setOpen(false)} />}
    </section>
  )
}
