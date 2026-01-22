'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Calendar, Home } from 'lucide-react'
import Link from 'next/link'
import Button from '../ui/Button'
import { HERO_CONTENT } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop')`
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-primary-dark/90" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.15, 0.1, 0.15]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-accent/20 blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4 py-20 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-6"
          >
            {HERO_CONTENT.badge}
          </motion.span>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-shadow-lg">
            {HERO_CONTENT.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto text-shadow leading-relaxed">
            {HERO_CONTENT.subheadline}
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href={HERO_CONTENT.cta1.href}>
              <Button
                variant="accent"
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                iconPosition="left"
              >
                {HERO_CONTENT.cta1.label}
              </Button>
            </Link>
            <Link href={HERO_CONTENT.cta2.href}>
              <Button
                variant="outline"
                size="lg"
                icon={<Home className="w-5 h-5" />}
                iconPosition="left"
              >
                {HERO_CONTENT.cta2.label}
              </Button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base"
          >
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold text-lg">5★</span>
              <span className="opacity-80">OpenCare Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold text-lg">2006</span>
              <span className="opacity-80">Serving Chicago Since</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold text-lg">10+</span>
              <span className="opacity-80">Year Relationships</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-sm">Scroll to explore</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  )
}
