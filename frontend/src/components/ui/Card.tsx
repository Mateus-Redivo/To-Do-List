import type { ReactNode } from 'react'

export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="mb-8 animate-fade-in rounded-xl bg-white p-4 shadow-lg sm:p-6">
      {children}
    </section>
  )
}
