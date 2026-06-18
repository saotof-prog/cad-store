'use client'

import { useEffect, useRef, useState } from 'react'

function CursorInner() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const raf  = useRef<number>(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top  = `${e.clientY}px`
      }
    }

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`
        ringRef.current.style.top  = `${ring.current.y}px`
      }
      raf.current = requestAnimationFrame(animate)
    }

    const onEnter = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('a, button, [data-cursor="hover"]')) setHovering(true)
    }
    const onLeave = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('a, button, [data-cursor="hover"]')) setHovering(false)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    raf.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={dotRef} style={{ position: 'fixed', zIndex: 9999, pointerEvents: 'none' }}>
        <div className="cursor-dot" />
      </div>
      <div className="cursor" ref={ringRef} style={{ position: 'fixed', zIndex: 9998, pointerEvents: 'none' }}>
        <div className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
      </div>
    </>
  )
}

export function CustomCursor() {
  const [isTouch] = useState(() => typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0))
  const [isFirefox] = useState(() => typeof window !== 'undefined' && navigator.userAgent.includes('Firefox'))
  // Ne pas afficher sur touch, Firefox (causes des problèmes de performance), ou petite résolution
  if (isTouch || isFirefox || (typeof window !== 'undefined' && window.innerWidth < 768)) return null

  return <CursorInner />
}
