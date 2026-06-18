'use client'

import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-ivoire">
      <div className="text-center px-8 max-w-lg">
        <p className="font-serif text-or text-8xl font-light leading-none mb-4">!</p>
        <div className="divider-or my-8" />
        <h1 className="font-serif text-encre text-3xl font-light mb-4">
          Une erreur est survenue
        </h1>
        <p className="font-sans text-gris text-sm font-light leading-relaxed mb-10">
          Désolé, quelque chose s&rsquo;est mal passé. Veuillez réessayer ou revenir à l&rsquo;accueil.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={reset} className="btn-or">
            <span>Réessayer</span>
          </button>
          <Link href="/" className="text-label text-gris hover:text-or transition-colors duration-300">
            Retour à l&rsquo;accueil
          </Link>
        </div>
      </div>
    </section>
  )
}
