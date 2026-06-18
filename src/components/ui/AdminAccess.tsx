'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export function AdminAccess() {
  const router = useRouter()

  const goToAdmin = useCallback(() => {
    router.push('/admin/stock')
  }, [router])

  useEffect(() => {
    let pressed = ''

    const onKeyDown = (e: KeyboardEvent) => {
      pressed += e.key.toLowerCase()
      if (pressed.length > 10) pressed = pressed.slice(-10)

      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault()
        goToAdmin()
        return
      }

      if (pressed.endsWith('admin')) {
        goToAdmin()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [goToAdmin])

  // Expose la fonction globalement pour qu'elle puisse être appelée depuis n'importe où
  useEffect(() => {
    (window as any).__goToAdmin = goToAdmin
    return () => { delete (window as any).__goToAdmin }
  }, [goToAdmin])

  return null
}

