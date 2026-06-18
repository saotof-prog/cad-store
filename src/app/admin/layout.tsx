'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { Lock, ShieldAlert, LogOut } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, adminLogin, adminLogout } = useStore()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError(false)
    if (!adminLogin(password)) setError(true)
  }

  if (!isAdmin) {
    return (
      <section className="min-h-screen bg-encre flex items-center justify-center">
        <div className="max-w-sm w-full px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 border-2 border-or/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock size={24} className="text-or/60" />
            </div>
            <h1 className="font-serif text-ivoire text-3xl font-light">
              Accès <em className="text-or italic">restreint</em>
            </h1>
            <p className="font-sans text-ivoire/30 text-sm font-light mt-3">
              Espace administrateur — veuillez vous authentifier
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="border-b border-ivoire/20 focus-within:border-or transition-colors duration-300">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Mot de passe administrateur"
                autoFocus
                className="w-full bg-transparent py-4 px-0 font-sans text-ivoire text-sm font-light placeholder-ivoire/30 outline-none"
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 text-bordeaux text-xs">
                <ShieldAlert size={12} />
                <span>Mot de passe incorrect</span>
              </div>
            )}
            <button type="submit" className="btn-or w-full justify-center">
              <Lock size={14} />
              <span>Se connecter</span>
            </button>
          </form>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Admin top bar */}
      <div className="fixed top-0 left-0 right-0 z-[70] bg-encre/90 backdrop-blur-sm border-b border-or/20 py-2 px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldAlert size={12} className="text-or" />
          <span className="text-label text-or">Administration</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="/admin/stock" className="text-label text-ivoire/50 hover:text-or transition-colors">
            Stocks
          </a>
          <button onClick={adminLogout} className="text-label text-ivoire/30 hover:text-or transition-colors flex items-center gap-2">
            <LogOut size={12} />
            Déconnexion
          </button>
        </div>
      </div>
      {children}
    </>
  )
}
