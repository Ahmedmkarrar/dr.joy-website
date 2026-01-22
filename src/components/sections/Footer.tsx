'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Heart
} from 'lucide-react'
import { SITE_INFO, NAV_LINKS } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Dr. Joy', href: '/about' },
    { label: 'Mobile Dental Care', href: '/mobile-dental-care' },
    { label: 'Adult Invisalign', href: '/invisalign' },
    { label: 'Denture Services', href: '/dentures' },
    { label: 'Contact', href: '/contact' }
  ]

  const patientResources = [
    { label: 'Blog', href: '/blog' },
    { label: 'Patient Forms', href: '/forms' },
    { label: 'Insurance Info', href: '/insurance' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy' }
  ]

  const socialLinks = [
    { icon: Facebook, href: SITE_INFO.social.facebook, label: 'Facebook' },
    { icon: Instagram, href: SITE_INFO.social.instagram, label: 'Instagram' },
    { icon: Linkedin, href: SITE_INFO.social.linkedin, label: 'LinkedIn' },
    { icon: Youtube, href: SITE_INFO.social.youtube, label: 'YouTube' }
  ]

  return (
    <footer className="bg-text-primary text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center font-serif font-bold text-xl">
                JD
              </div>
              <div>
                <span className="font-serif text-xl font-semibold">Joyful</span>
                <span className="block text-sm -mt-1 text-white/70">Dental Care</span>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Compassionate dental care in our office or yours. Serving Chicago's North Side and surrounding communities.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/10 hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Patient Resources</h3>
            <ul className="space-y-3">
              {patientResources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-primary" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-primary" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <span>{SITE_INFO.address.full}</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <Clock className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <div>
                  <p>Mon - Fri: 9am - 5pm</p>
                  <p>Sat: By Appointment</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {currentYear} Joyful Dental Care. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> in Chicago
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
