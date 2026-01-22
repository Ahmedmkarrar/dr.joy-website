'use client'

import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Calendar,
  Home
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import ContactForm from '@/components/ui/ContactForm'
import Button from '@/components/ui/Button'
import { SITE_INFO } from '@/lib/constants'

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark/95" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
              Contact Us
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Whether you need an office visit or a home appointment, we're here for you.
              Reach out and we'll respond within 24 hours.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Options */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: Phone,
                title: 'Call Us',
                content: SITE_INFO.phone,
                href: `tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`,
                description: 'Mon-Fri, 9am-5pm'
              },
              {
                icon: MessageSquare,
                title: 'Text Us',
                content: SITE_INFO.phone,
                href: `sms:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`,
                description: 'Quick questions welcome'
              },
              {
                icon: Mail,
                title: 'Email Us',
                content: SITE_INFO.email,
                href: `mailto:${SITE_INFO.email}`,
                description: 'Response within 24hrs'
              },
              {
                icon: Home,
                title: 'Home Visits',
                content: 'Request a visit',
                href: '/mobile-dental-care',
                description: 'We come to you'
              }
            ].map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="block p-6 bg-cream rounded-2xl hover:shadow-soft transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-primary font-medium mb-1">{item.content}</p>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Send a Message"
                title="Request an Appointment"
                align="left"
              />
              <ContactForm type="appointment" className="mt-0" />
            </motion.div>

            {/* Office Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Visit Our Office"
                title="Office Information"
                align="left"
              />

              {/* Map */}
              <div className="aspect-video rounded-2xl overflow-hidden shadow-soft mb-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2964.5!2d-87.7349!3d41.9916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s4116+W+Peterson+Ave%2C+Chicago%2C+IL+60646!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Address</h4>
                    <p className="text-text-secondary">
                      {SITE_INFO.address.street}<br />
                      {SITE_INFO.address.city}, {SITE_INFO.address.state} {SITE_INFO.address.zip}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Office Hours</h4>
                    <div className="text-text-secondary space-y-1">
                      <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                      <p>Saturday: By Appointment</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Parking</h4>
                    <p className="text-text-secondary">
                      Free street parking available on Peterson Ave.
                      Accessible entrance available.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Emergency Contact */}
      <Section background="primary" padding="md">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
              Dental Emergency?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              If you're experiencing a dental emergency during office hours, call us immediately.
              We'll do our best to see you the same day.
            </p>
            <a href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}>
              <Button variant="accent" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                Call Now: {SITE_INFO.phone}
              </Button>
            </a>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
