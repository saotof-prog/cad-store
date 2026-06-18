'use client'

import { useEffect } from 'react'

export function Analytics() {
  useEffect(() => {
    // Plausible Analytics (si configuré)
    const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
    if (!domain) return

    const script = document.createElement('script')
    script.src = 'https://plausible.io/js/script.js'
    script.setAttribute('data-domain', domain)
    script.defer = true
    document.head.appendChild(script)
  }, [])

  return null
}
