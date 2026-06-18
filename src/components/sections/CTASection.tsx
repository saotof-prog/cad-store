'use client'

import { useState, useCallback } from 'react'
import { MessageCircle, ArrowRight, MapPin, Phone, CheckCircle, AlertCircle } from 'lucide-react'
import { clsx } from 'clsx'

export function CTASection() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '221775844772'
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Campus 2, Cantine Gris'
  const contactLocation = process.env.NEXT_PUBLIC_CONTACT_LOCATION || 'À gauche du Pavillon D'
  const contactCity = process.env.NEXT_PUBLIC_CONTACT_CITY || 'Bambey, Diourbel'
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+221 77 584 47 72'

  const handleNewsletter = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMsg('Veuillez entrer une adresse email valide')
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: firstName, email }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Erreur lors de l\'inscription')
      }

      setStatus('success')
      setFirstName('')
      setEmail('')
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }, [firstName, email])

  const openWhatsApp = useCallback(() => {
    const msg = encodeURIComponent("Bonjour CAD 👋\n\nJe souhaite en savoir plus sur vos collections.\nPouvez-vous m'aider ?")
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank')
  }, [whatsappNumber])

  return (
    <section className="bg-encre py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `repeating-linear-gradient(-45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 32px)` }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bordeaux to-transparent" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* WhatsApp */}
          <div>
            <span className="text-label text-or flex items-center gap-3 mb-6">
              <span className="gold-line" />
              Commander maintenant
            </span>
            <h2 className="font-serif text-ivoire leading-tight mb-6"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 300 }}>
              Votre style,<br /><em className="text-or">livré en un message</em>
            </h2>
            <p className="font-sans text-ivoire/50 text-sm font-light leading-relaxed mb-10 max-w-sm">
              Contactez-nous directement sur WhatsApp. Notre équipe vous guide, confirme les disponibilités et organise votre commande.
            </p>
            <button onClick={openWhatsApp} className="btn-or mb-12">
              <MessageCircle size={16} />
              <span>Discuter sur WhatsApp</span>
              <ArrowRight size={14} />
            </button>
            <div className="space-y-4 border-t border-ivoire/10 pt-10">
              <div className="flex items-start gap-4">
                <MapPin size={16} className="text-or mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-sans text-ivoire/70 text-sm font-light">{contactAddress}</p>
                  <p className="font-sans text-ivoire/40 text-xs font-light mt-0.5">{contactLocation} · {contactCity}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={16} className="text-or flex-shrink-0" />
                <p className="font-sans text-ivoire/70 text-sm font-light">{contactPhone}</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:border-l lg:border-ivoire/10 lg:pl-20">
            <span className="text-label text-or flex items-center gap-3 mb-6">
              <span className="gold-line" />
              Restez informé
            </span>
            <h2 className="font-serif text-ivoire leading-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 300 }}>
              Nouvelles collections,<br /><em className="text-or">offres exclusives</em>
            </h2>
            <p className="font-sans text-ivoire/50 text-sm font-light leading-relaxed mb-10">
              Soyez le premier informé de nos nouvelles arrivées et promotions.
            </p>

            {status === 'success' ? (
              <div className="border border-or/30 p-6 text-center">
                <CheckCircle size={24} className="text-or mx-auto mb-3" />
                <p className="font-serif text-or text-xl font-light italic">Merci {firstName || '!'}</p>
                <p className="text-label text-ivoire/40 mt-2">Vous êtes abonné à la newsletter CAD.</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-4">
                <div className="border-b border-ivoire/20 focus-within:border-or transition-colors duration-300">
                  <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                    placeholder="Votre prénom"
                    className="w-full bg-transparent py-3 px-0 font-sans text-ivoire text-sm font-light placeholder-ivoire/30 outline-none" />
                </div>
                <div className="border-b border-ivoire/20 focus-within:border-or transition-colors duration-300">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="Votre adresse email" required
                    className="w-full bg-transparent py-3 px-0 font-sans text-ivoire text-sm font-light placeholder-ivoire/30 outline-none" />
                </div>
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-bordeaux text-xs mt-2">
                    <AlertCircle size={12} />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <button type="submit" disabled={status === 'loading'}
                  className={clsx(
                    'btn-or w-full justify-center mt-6 transition-all',
                    status === 'loading' && 'opacity-50 pointer-events-none'
                  )}>
                  <span>{status === 'loading' ? 'Envoi...' : 'S\'abonner'}</span>
                  <ArrowRight size={14} />
                </button>
                <p className="text-label text-ivoire/20 text-center mt-3">Confidentialité garantie · Désabonnement libre</p>
              </form>
            )}

            <div className="mt-12 pt-10 border-t border-ivoire/10">
              <p className="text-label text-ivoire/30 mb-5">Suivez-nous</p>
              <div className="flex gap-4">
                {[
                  { name: 'Facebook',  url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '#' },
                  { name: 'Instagram', url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '#' },
                  { name: 'TikTok',    url: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || '#' },
                ].map(s => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="group flex flex-col p-4 border border-ivoire/10 hover:border-or transition-all duration-300 flex-1">
                    <span className="text-label text-ivoire/40 group-hover:text-or transition-colors duration-300">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}