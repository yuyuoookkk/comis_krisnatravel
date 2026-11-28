"use client"

import { useState } from "react"
import { WECHAT_ID } from "@/lib/contact"

interface CopyButtonProps {
  className: string
  /** What gets copied. Defaults to the WeChat ID. */
  text?: string
  idleLabel?: string
  doneLabel?: string
}

// Copies text to the clipboard. If the browser refuses, it asks the visitor to
// select the text themselves (the WeChat ID is always shown as text nearby).
export default function CopyButton({
  className,
  text = WECHAT_ID,
  idleLabel = "Copy WeChat ID",
  doneLabel = "WeChat ID copied",
}: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("done")
    } catch {
      setState("failed")
    }
    setTimeout(() => setState("idle"), 2200)
  }

  return (
    <button type="button" onClick={copy} className={className}>
      {state === "done" ? doneLabel : state === "failed" ? "Select the text to copy" : idleLabel}
    </button>
  )
}
