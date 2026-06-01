'use client'

import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

interface UseCountUpOptions {
  end: number
  duration?: number
  startOnView?: boolean
}

export function useCountUp({
  end,
  duration = 2000,
  startOnView = true,
}: UseCountUpOptions) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [count, setCount] = useState(0)
  const shouldAnimate = startOnView ? isInView : true

  useEffect(() => {
    if (!shouldAnimate) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      setCount(end)
      return
    }

    let startTime: number | null = null
    let frameId = 0

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.round(easeOutExpo(progress) * end))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setCount(end)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [shouldAnimate, end, duration])

  return { count, ref }
}
