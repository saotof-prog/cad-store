import { Suspense } from 'react'
import BoutiqueContent from './BoutiqueContent'

export default function BoutiquePage() {
  return (
    <Suspense fallback={
      <section className="min-h-screen bg-ivoire pt-40 flex items-center justify-center">
        <p className="font-serif text-xl text-gris/60">Chargement...</p>
      </section>
    }>
      <BoutiqueContent />
    </Suspense>
  )
}
