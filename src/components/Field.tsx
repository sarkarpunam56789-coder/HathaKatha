import type { ReactNode } from 'react'
export default function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      {hint && <p className="mb-1.5 text-sm text-brown/70">{hint}</p>}
      {children}
      {error && <p role="alert" className="mt-1.5 text-sm font-medium text-terracotta-700">{error}</p>}
    </div>
  )
}
