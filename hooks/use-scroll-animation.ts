'use client'

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollAnimation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-100px' })

  return { ref, isInView }
}
