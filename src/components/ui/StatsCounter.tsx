'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Stat {
  number: string
  label: string
  suffix?: string
  prefix?: string
}

interface StatsCounterProps {
  stats: Stat[]
  className?: string
  light?: boolean
  columns?: 2 | 3 | 4 | 5
}

function AnimatedNumber({ value, suffix = '', prefix = '' }: { value: string, suffix?: string, prefix?: string }) {
  const [displayValue, setDisplayValue] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!isInView) return

    // Check if value is a number or a symbol
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''))

    if (isNaN(numericValue)) {
      // It's a symbol like ✓ or 🎤, just show it
      setDisplayValue(value)
      return
    }

    // Animate the number
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps
      const easeProgress = 1 - Math.pow(1 - progress, 3) // Ease out cubic
      const currentValue = Math.round(numericValue * easeProgress)
      setDisplayValue(currentValue.toString())

      if (currentStep >= steps) {
        clearInterval(timer)
        setDisplayValue(value)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  )
}

export default function StatsCounter({
  stats,
  className,
  light = false,
  columns = 4
}: StatsCounterProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
    5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        'grid gap-8 md:gap-12',
        gridCols[columns],
        className
      )}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="text-center"
        >
          <div
            className={cn(
              'font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-2',
              light ? 'text-white' : 'text-primary'
            )}
          >
            <AnimatedNumber
              value={stat.number}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
          </div>
          <div
            className={cn(
              'text-sm md:text-base',
              light ? 'text-white/80' : 'text-text-secondary'
            )}
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

// Trust Bar Component
interface TrustBarProps {
  stats: { number: string; label: string; icon?: string }[]
  className?: string
}

export function TrustBar({ stats, className }: TrustBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={cn(
        'bg-white/95 backdrop-blur-safe rounded-2xl shadow-soft-lg py-6 px-8',
        className
      )}
    >
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 divide-x divide-warmNeutral/30">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={cn(
              'flex items-center gap-3 text-center',
              index > 0 && 'pl-8'
            )}
          >
            <span className="text-2xl font-serif font-bold text-primary">
              {stat.number}
            </span>
            <span className="text-sm text-text-secondary whitespace-nowrap">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
