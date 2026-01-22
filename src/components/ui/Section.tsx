'use client'

import { ReactNode, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'white' | 'cream' | 'gradient' | 'primary' | 'dark' | 'accent'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  id?: string
  animate?: boolean
}

const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      className,
      background = 'white',
      padding = 'lg',
      id,
      animate = true
    },
    ref
  ) => {
    const backgrounds = {
      white: 'bg-white',
      cream: 'bg-cream',
      gradient: 'bg-warm-gradient',
      primary: 'bg-primary text-white',
      dark: 'bg-text-primary text-white',
      accent: 'bg-accent text-white'
    }

    const paddings = {
      none: '',
      sm: 'py-12 md:py-16 lg:py-20',
      md: 'py-16 md:py-20 lg:py-24',
      lg: 'py-20 md:py-28 lg:py-32'
    }

    const content = (
      <section
        ref={ref}
        id={id}
        className={cn(
          backgrounds[background],
          paddings[padding],
          className
        )}
      >
        {children}
      </section>
    )

    if (animate) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {content}
        </motion.div>
      )
    }

    return content
  }
)

Section.displayName = 'Section'

export default Section

// Container Component
interface ContainerProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

export function Container({ children, className, size = 'lg' }: ContainerProps) {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[1400px]',
    full: 'max-w-full'
  }

  return (
    <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', sizes[size], className)}>
      {children}
    </div>
  )
}

// Section Header Component
interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  light?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className,
  light = false
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      {subtitle && (
        <span
          className={cn(
            'inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4',
            light
              ? 'bg-white/20 text-white'
              : 'bg-accent/10 text-accent-dark'
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          'font-serif text-3xl md:text-4xl lg:text-5xl font-semibold',
          light ? 'text-white' : 'text-text-primary',
          align === 'center' && 'max-w-3xl mx-auto'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-lg md:text-xl',
            light ? 'text-white/80' : 'text-text-secondary',
            align === 'center' && 'max-w-2xl mx-auto'
          )}
        >
          {description}
        </p>
      )}
      <div
        className={cn(
          'mt-6 w-20 h-1 rounded-full',
          light ? 'bg-white/40' : 'bg-accent',
          align === 'center' && 'mx-auto'
        )}
      />
    </motion.div>
  )
}
