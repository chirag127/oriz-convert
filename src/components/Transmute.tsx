import { useState } from 'react'

export function TransmuteButton({ busy, onClick, title }: { busy: boolean; onClick: () => void; title: string }) {
  return (
    <button className="transmute" data-busy={busy} onClick={onClick} disabled={busy} title={title} aria-label={title}>
      <span aria-hidden="true">{busy ? '…' : '⇌'}</span>
    </button>
  )
}

export function useCopy(): [boolean, (text: string) => void] {
  const [copied, setCopied] = useState(false)
  const copy = (text: string) => {
    if (!text) return
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    })
  }
  return [copied, copy]
}
