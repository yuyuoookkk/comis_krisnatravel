"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  supabase,
  reviewsEnabled,
  isAdmin,
  fetchAllReviews,
  setReviewApproved,
  deleteReview,
  type AdminReview,
} from "@/lib/reviews"
import Stars from "./Stars"

type Gate = "loading" | "signed-out" | "not-admin" | "ready"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // A successful sign-in fires onAuthStateChange, which re-runs the gate.
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!supabase || busy) return
    setBusy(true)
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setError(error.message)
  }

  return (
    <form onSubmit={onSubmit} className="admin-card admin-login">
      <h1>Review dashboard</h1>
      <p className="muted">Sign in to publish guest reviews.</p>
      <div className="field">
        <label htmlFor="ad-email">Email</label>
        <input id="ad-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="field">
        <label htmlFor="ad-pass">Password</label>
        <input id="ad-pass" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      {error && <p className="modal-err">{error}</p>}
      <button type="submit" className="btn btn-gold btn-lg" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  )
}

function Row({
  review,
  onApproved,
  onDeleted,
}: {
  review: AdminReview
  onApproved: (a: boolean) => void
  onDeleted: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState(false)

  async function run(fn: () => Promise<void>, after: () => void) {
    setBusy(true)
    setError(false)
    try {
      await fn()
      after()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className="admin-card">
      <div className="admin-meta">
        <Stars rating={review.rating} size={16} />
        <b>{review.name}</b>
        <small>{new Date(review.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</small>
        <span className={review.approved ? "tag-pub" : "tag-pend"}>{review.approved ? "Published" : "Pending"}</span>
      </div>
      <p>{review.comment}</p>
      <div className="admin-actions">
        {review.approved ? (
          <button type="button" className="btn btn-line btn-sm" disabled={busy} onClick={() => run(() => setReviewApproved(review.id, false), () => onApproved(false))}>
            Unpublish
          </button>
        ) : (
          <button type="button" className="btn btn-gold btn-sm" disabled={busy} onClick={() => run(() => setReviewApproved(review.id, true), () => onApproved(true))}>
            Publish
          </button>
        )}
        {confirming ? (
          <>
            <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => run(() => deleteReview(review.id), onDeleted)}>
              Delete for good
            </button>
            <button type="button" className="btn btn-line btn-sm" onClick={() => setConfirming(false)}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-line btn-sm" disabled={busy} onClick={() => setConfirming(true)}>
            Delete
          </button>
        )}
        {error && <span className="modal-err-inline">That did not work. Try again.</span>}
      </div>
    </li>
  )
}

export default function AdminDashboard() {
  const [gate, setGate] = useState<Gate>("loading")
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [loadError, setLoadError] = useState(false)

  // Supabase emits the current session on subscribe and on every sign in/out.
  useEffect(() => {
    if (!supabase) return
    let active = true
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      void (async () => {
        if (!session) {
          if (active) {
            setReviews([])
            setGate("signed-out")
          }
          return
        }
        const admin = await isAdmin()
        if (!active) return
        if (!admin) {
          setGate("not-admin")
          return
        }
        setGate("ready")
        try {
          const rows = await fetchAllReviews()
          if (active) {
            setReviews(rows)
            setLoadError(false)
          }
        } catch {
          if (active) setLoadError(true)
        }
      })()
    })
    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  if (!reviewsEnabled) {
    return (
      <p className="muted admin-note">
        Reviews are not set up yet. Add the Supabase environment variables described in <code>supabase/README.md</code>.
      </p>
    )
  }
  if (gate === "loading") return <p className="muted">Loading…</p>
  if (gate === "signed-out") return <LoginForm />

  const signOut = () => supabase?.auth.signOut()

  if (gate === "not-admin") {
    return (
      <div className="admin-note">
        <p className="muted">This account is signed in but is not an admin.</p>
        <button type="button" className="btn btn-line" onClick={signOut}>Sign out</button>
      </div>
    )
  }

  const pending = reviews.filter((r) => !r.approved)
  const published = reviews.filter((r) => r.approved)
  const update = (id: string, approved: boolean) => setReviews((p) => p.map((r) => (r.id === id ? { ...r, approved } : r)))
  const remove = (id: string) => setReviews((p) => p.filter((r) => r.id !== id))

  const list = (rows: AdminReview[], empty: string) =>
    rows.length === 0 ? (
      <p className="muted">{empty}</p>
    ) : (
      <ul className="admin-list">
        {rows.map((r) => (
          <Row key={r.id} review={r} onApproved={(a) => update(r.id, a)} onDeleted={() => remove(r.id)} />
        ))}
      </ul>
    )

  return (
    <div className="admin-wrap">
      <div className="admin-top">
        <div>
          <h1>Review dashboard</h1>
          <p className="muted">{pending.length} pending · {published.length} published</p>
        </div>
        <div className="admin-actions">
          <Link href="/" className="btn btn-line btn-sm">Site</Link>
          <button type="button" className="btn btn-line btn-sm" onClick={signOut}>Sign out</button>
        </div>
      </div>
      {loadError && <p className="modal-err">Could not load reviews. Refresh to try again.</p>}
      <h2 className="admin-h">Pending</h2>
      {list(pending, "Nothing waiting for review.")}
      <h2 className="admin-h">Published</h2>
      {list(published, "Nothing published yet.")}
    </div>
  )
}
