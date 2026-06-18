import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Clock, MessageCircle, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez Campus Accoutrement Divers — Campus 2, Bambey, Sénégal. WhatsApp, téléphone, adresse.',
}

export default function ContactPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '221775844772'
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+221 77 584 47 72'
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@campusaccoutrement.com'
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Campus 2, Cantine Gris'
  const contactLocation = process.env.NEXT_PUBLIC_CONTACT_LOCATION || 'À gauche du Pavillon D'
  const contactCity = process.env.NEXT_PUBLIC_CONTACT_CITY || 'Bambey, Diourbel, Sénégal'

  return (
    <>
      <section className="pt-40 pb-16 bg-encre">
        <div className="max-w-screen-xl mx-auto px-8 text-center">
          <span className="text-label text-or/60 flex items-center justify-center gap-3 mb-4">
            <span className="gold-line" />
            Nous Contacter
            <span className="gold-line" />
          </span>
          <h1 className="font-serif text-ivoire" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
            À votre <em className="text-or italic">service</em>
          </h1>
          <p className="font-sans text-ivoire/40 text-sm font-light mt-4 max-w-md mx-auto">
            Une question, une commande, un conseil ? Notre équipe est là pour vous.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivoire">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Coordonnées */}
            <div>
              <h2 className="font-serif text-encre text-3xl font-light mb-10">Nos coordonnées</h2>
              <div className="space-y-8">
                <div className="flex gap-5">
                  <MapPin size={18} className="text-or flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-sans text-sm font-medium text-encre uppercase tracking-widest mb-1">Adresse</p>
                    <p className="font-serif text-lg text-gris">
                      {contactAddress}<br />
                      {contactLocation}<br />
                      {contactCity}
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Phone size={18} className="text-or flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-sans text-sm font-medium text-encre uppercase tracking-widest mb-1">Téléphone</p>
                    <a href={`tel:+221${whatsappNumber}`} className="font-serif text-lg text-gris hover:text-or transition-colors">
                      {contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Clock size={18} className="text-or flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-sans text-sm font-medium text-encre uppercase tracking-widest mb-1">Horaires</p>
                    <p className="font-serif text-lg text-gris">
                      Lun — Sam : 9h — 19h<br />
                      Dimanche : Fermé
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Mail size={18} className="text-or flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-sans text-sm font-medium text-encre uppercase tracking-widest mb-1">Email</p>
                    <a href={`mailto:${contactEmail}`} className="font-serif text-lg text-gris hover:text-or transition-colors">
                      {contactEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-or"
                >
                  <MessageCircle size={14} />
                  <span>Nous écrire sur WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Carte / Image */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-3/4 h-3/4 border border-or/20 z-0" />
              <div className="relative z-10 bg-encre aspect-[4/3] flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={40} className="text-or/40 mx-auto mb-4" />
                  <p className="font-serif text-or text-xl font-light italic">{contactAddress}</p>
                  <div className="divider-or my-6" />
                  <p className="font-serif text-ivoire/40 text-sm">
                    {contactLocation}<br />
                    {contactAddress}
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 z-20 bg-bordeaux p-6 text-center">
                <p className="font-serif text-ivoire text-2xl font-light italic">Depuis</p>
                <p className="font-serif text-or text-4xl font-light">2020</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
