import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À Propos',
  description: 'Découvrez l\'histoire de Campus Accoutrement Divers — né d\'une passion pour l\'élégance masculine à Bambey, Sénégal.',
}

const values = [
  { number: '01', title: 'Qualité Premium', desc: 'Nous sélectionnons chaque pièce pour sa matière, sa coupe et sa finition. Rien n\'est laissé au hasard.' },
  { number: '02', title: 'Style Intemporel', desc: 'Pas de modes éphémères. Chaque article est conçu pour traverser les saisons avec élégance.' },
  { number: '03', title: 'Service Proche', desc: 'Basés au Campus 2 de Bambey, nous connaissons notre clientèle et la conseillons avec attention.' },
]

export default function AProposPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-encre">
        <div className="max-w-screen-xl mx-auto px-8">
          <span className="text-label text-or/60 flex items-center gap-3 mb-6">
            <span className="gold-line" />
            Notre Histoire
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-end">
            <h1 className="font-serif text-ivoire leading-tight" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 300 }}>
              L&rsquo;Art de s&rsquo;habiller,<br />
              <em className="text-or italic">une passion</em>
            </h1>
            <p className="font-sans text-ivoire/40 text-sm font-light leading-relaxed">
              Campus Accoutrement Divers est né d&rsquo;une conviction simple : chaque homme mérite de s&rsquo;habiller avec classe, sans compromis sur la qualité.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-ivoire">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h2 className="font-serif text-encre leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 300 }}>
                Né d&rsquo;une passion pour<br />
                <em className="text-or">l&rsquo;élégance masculine</em>
              </h2>
              <div className="space-y-5 font-sans text-gris text-sm font-light leading-relaxed">
                <p>
                  Installés au cœur du Campus 2 de Bambey, nous proposons une sélection rigoureuse de pièces haut de gamme — des costumes taillés avec soin aux accessoires qui font la différence.
                </p>
                <p>
                  Chaque article que nous proposons est choisi pour sa qualité irréprochable, son design intemporel et son rapport qualité-prix. Nous croyons que l&rsquo;élégance n&rsquo;est pas une question de budget, mais de choix éclairés.
                </p>
                <p className="font-serif text-encre text-lg italic">
                  &ldquo;Luxury in Every Stitch&rdquo; — c&rsquo;est notre promesse, à chaque visite, à chaque pièce.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-3/4 h-3/4 border border-or/20 z-0" />
              <div className="relative z-10 bg-encre aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/CAD.png"
                  alt="Campus Accoutrement Divers — Magasin"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 z-20 bg-bordeaux p-6 text-center">
                <p className="font-serif text-ivoire text-2xl font-light italic">Since</p>
                <p className="font-serif text-or text-4xl font-light">2020</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-parchemin">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="text-center mb-16">
            <span className="text-label text-or flex items-center justify-center gap-3 mb-4">
              <span className="gold-line" />
              Nos Valeurs
              <span className="gold-line" />
            </span>
            <h2 className="font-serif text-encre" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, lineHeight: 1.05 }}>
              Ce qui nous <em className="text-or italic">définit</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map(v => (
              <div key={v.number} className="text-center">
                <span className="font-serif text-or text-6xl font-light block mb-4">{v.number}</span>
                <h3 className="font-serif text-2xl font-light text-encre mb-4">{v.title}</h3>
                <p className="font-sans text-gris text-sm font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-encre text-center">
        <div className="max-w-screen-xl mx-auto px-8">
          <span className="text-label text-or/60 flex items-center justify-center gap-3 mb-6">
            <span className="gold-line" />
            Nous Trouver
            <span className="gold-line" />
          </span>
          <address className="not-italic">
            <p className="font-serif text-ivoire" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, fontStyle: 'italic' }}>
              Campus 2, Cantine Gris<br />
              À gauche du Pavillon D
            </p>
            <p className="font-serif text-or text-xl mt-4 font-light">Bambey, Diourbel, Sénégal</p>
            <p className="font-sans text-ivoire/40 text-sm mt-6">+221 77 584 47 72</p>
          </address>
          <div className="mt-12">
            <Link href="/boutique" className="btn-or">
              <span>Découvrir la collection</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
