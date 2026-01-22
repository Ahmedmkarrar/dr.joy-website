'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Phone, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS, SITE_INFO } from '@/lib/constants'
import Button from '../ui/Button'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-safe shadow-soft py-3'
            : 'bg-transparent py-4 md:py-6'
        )}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3"
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center font-serif font-bold text-xl transition-colors',
                  isScrolled ? 'bg-primary text-white' : 'bg-white text-primary'
                )}>
                  JD
                </div>
                <div className={cn(
                  'hidden sm:block transition-colors',
                  isScrolled ? 'text-text-primary' : 'text-white'
                )}>
                  <span className="font-serif text-xl font-semibold">Joyful</span>
                  <span className="block text-sm -mt-1 opacity-80">Dental Care</span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.href)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.children ? (
                    <>
                      <button
                        className={cn(
                          'flex items-center gap-1.5 font-medium transition-colors py-2',
                          isScrolled
                            ? 'text-text-primary hover:text-primary'
                            : 'text-white/90 hover:text-white',
                          isActive(link.href) && (isScrolled ? 'text-primary' : 'text-white')
                        )}
                      >
                        {link.label}
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform',
                            activeDropdown === link.href && 'rotate-180'
                          )}
                        />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {activeDropdown === link.href && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 pt-2 w-72"
                          >
                            <div className="bg-white rounded-xl shadow-soft-lg p-4 space-y-1">
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={cn(
                                    'block p-3 rounded-lg transition-colors hover:bg-cream',
                                    isActive(child.href) && 'bg-primary/5'
                                  )}
                                >
                                  <span className={cn(
                                    'font-medium',
                                    isActive(child.href) ? 'text-primary' : 'text-text-primary'
                                  )}>
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span className="block text-sm text-text-secondary mt-0.5">
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        'font-medium transition-colors py-2',
                        isScrolled
                          ? 'text-text-primary hover:text-primary'
                          : 'text-white/90 hover:text-white',
                        isActive(link.href) && (isScrolled ? 'text-primary' : 'text-white')
                      )}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}
                className={cn(
                  'flex items-center gap-2 font-medium transition-colors',
                  isScrolled
                    ? 'text-text-primary hover:text-primary'
                    : 'text-white/90 hover:text-white'
                )}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">{SITE_INFO.phone}</span>
              </a>
              <Button
                variant={isScrolled ? 'primary' : 'outline'}
                size="md"
                icon={<Calendar className="w-4 h-4" />}
                iconPosition="left"
              >
                <Link href="/contact">Book Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'lg:hidden p-2 rounded-lg transition-colors',
                isScrolled
                  ? 'text-text-primary hover:bg-cream'
                  : 'text-white hover:bg-white/10'
              )}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-serif font-bold">
                      JD
                    </div>
                    <span className="font-serif text-lg font-semibold text-text-primary">
                      Joyful Dental
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-cream text-text-secondary"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Links */}
                <nav className="space-y-2">
                  {NAV_LINKS.map((link) => (
                    <div key={link.href}>
                      {link.children ? (
                        <div>
                          <button
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === link.href ? null : link.href
                              )
                            }
                            className={cn(
                              'flex items-center justify-between w-full p-3 rounded-lg font-medium transition-colors',
                              activeDropdown === link.href
                                ? 'bg-primary/5 text-primary'
                                : 'text-text-primary hover:bg-cream'
                            )}
                          >
                            {link.label}
                            <ChevronDown
                              className={cn(
                                'w-5 h-5 transition-transform',
                                activeDropdown === link.href && 'rotate-180'
                              )}
                            />
                          </button>
                          <AnimatePresence>
                            {activeDropdown === link.href && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 py-2 space-y-1">
                                  {link.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className={cn(
                                        'block p-3 rounded-lg transition-colors',
                                        isActive(child.href)
                                          ? 'bg-primary/5 text-primary'
                                          : 'text-text-secondary hover:bg-cream hover:text-text-primary'
                                      )}
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={cn(
                            'block p-3 rounded-lg font-medium transition-colors',
                            isActive(link.href)
                              ? 'bg-primary/5 text-primary'
                              : 'text-text-primary hover:bg-cream'
                          )}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Contact Info */}
                <div className="mt-8 pt-8 border-t border-warmNeutral/30">
                  <p className="text-sm text-text-secondary mb-4">Get in touch</p>
                  <a
                    href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-cream text-text-primary font-medium mb-3"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    {SITE_INFO.phone}
                  </a>
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    icon={<Calendar className="w-5 h-5" />}
                    iconPosition="left"
                  >
                    <Link href="/contact">Book an Appointment</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
