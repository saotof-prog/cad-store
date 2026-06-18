'use client'

import Link from 'next/link'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-ivoire">
      <div className="text-center">
        <h1 className="font-serif text-3xl text-encre font-light mb-4">Erreur de chargement</h1>
        <div className="flex gap-4 justify-center">
          <button onClick={reset} className="btn-or"><span>Réessayer</span></button>
          <Link href="/boutique" className="text-label text-gris hover:text-or">Boutique</Link>
        </div>
      </div>
    </section>
  )
}
