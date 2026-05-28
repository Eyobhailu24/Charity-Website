'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function AnimatedCard({ children, className = '', delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(16, 185, 129, 0.1)' }}
      className={`bg-card border border-border rounded-lg overflow-hidden transition-all ${className}`}
    >
      {children}
    </motion.div>
  )
}
