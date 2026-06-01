'use client'

import { useCountUp } from '@/hooks/use-count-up'
import { cn } from '@/lib/utils'

interface CountUpProps {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}

export function CountUp({
  value,
  suffix = '',
  prefix = '',
  duration = 2000,
  className,
}: CountUpProps) {
  const { count, ref } = useCountUp({ end: value, duration })

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
