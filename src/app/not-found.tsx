import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-encre relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `repeating-linear-gradient(-45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 28px)` }} />
      <div className="relative z-10 text-center px-8 max-w-lg">
        <p className="font-serif text-or text-8xl font-light leading-none mb-4">404</p>
        <div className="divider-or my-8" />
        <h1 className="font-serif text-ivoire text-3xl font-light mb-4">
          Page introuvable
        </h1>
        <p className="font-sans text-ivoire/40 text-sm font-light leading-relaxed mb-10">
          Désolé, cette page n&rsquo;existe pas. Mais peut-être cherchez-vous notre nouvelle collection ?
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/boutique" className="btn-or">
            <span>Découvrir la boutique</span>
          </Link>
          <Link href="/" className="text-label text-ivoire/40 hover:text-or transition-colors duration-300">
            Retour à l&rsquo;accueil
          </Link>
        </div>
        <p className="font-serif text-ivoire/20 italic text-lg mt-12">
          &ldquo;Luxury in Every Stitch&rdquo;
        </p>
      </div>
    </section>
  )
}
