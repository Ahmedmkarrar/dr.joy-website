'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Smile,
  Heart,
  Microscope,
  Home,
  Shield,
  Sparkles,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Calendar,
  Phone
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { FAQAccordion as Accordion } from '@/components/ui/Accordion'
import { SERVICES_DETAILED, FAQ_INVISALIGN, SITE_INFO } from '@/lib/constants'

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>
        <Container className="relative">
          <div className="max-w-4xl mx-auto text-center text-white">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl opacity-90"
            >
              Comprehensive dental care delivered with a personal touch
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Adult Invisalign */}
      <Section background="white" id="invisalign">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Smile className="w-8 h-8 text-primary" />
                </div>
                <span className="text-accent-dark font-medium">Invisalign</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
                {SERVICES_DETAILED.invisalign.title}
              </h2>
              <p className="text-text-secondary text-lg mb-6">
                {SERVICES_DETAILED.invisalign.intro}
              </p>
              <div className="bg-cream rounded-2xl p-6 mb-6">
                <h4 className="font-semibold mb-4">What's Included:</h4>
                <div className="space-y-2">
                  {SERVICES_DETAILED.invisalign.includes.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-text-secondary italic mb-6">
                "{SERVICES_DETAILED.invisalign.whyOneFee}"
              </p>
              <Link href="/contact">
                <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                  Book Invisalign Consultation
                </Button>
              </Link>
            </div>
            <div className="bg-cream rounded-2xl p-8">
              <h4 className="font-serif text-xl font-semibold mb-6">The Process</h4>
              <div className="space-y-4">
                {SERVICES_DETAILED.invisalign.process.map((step, index) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h5 className="font-semibold text-text-primary">{step.step}</h5>
                      <p className="text-sm text-text-secondary">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Dentures */}
      <Section background="cream" id="dentures">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-accent/20">
                <Heart className="w-8 h-8 text-accent-dark" />
              </div>
              <span className="text-accent-dark font-medium">Dentures</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              {SERVICES_DETAILED.dentures.title}
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              {SERVICES_DETAILED.dentures.intro}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h4 className="font-semibold mb-4">Services Offered:</h4>
                <div className="space-y-2">
                  {SERVICES_DETAILED.dentures.services.map((service) => (
                    <div key={service} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-text-secondary">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h4 className="font-semibold mb-4">Perfect For Patients With:</h4>
                <div className="space-y-2">
                  {SERVICES_DETAILED.dentures.forPatientsWith.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/contact">
              <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Schedule Denture Consultation
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* General & Preventive */}
      <Section background="white" id="general">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <span className="text-primary font-medium">General Dentistry</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              {SERVICES_DETAILED.general.title}
            </h2>
            <p className="text-text-secondary text-lg mb-6">
              {SERVICES_DETAILED.general.intro}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {SERVICES_DETAILED.general.services.map((service) => (
                <div key={service} className="flex items-center gap-2 p-3 bg-cream rounded-xl">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{service}</span>
                </div>
              ))}
            </div>
            <div className="bg-accent/10 rounded-2xl p-6">
              <p className="text-accent-dark font-medium">
                <strong>Same-Day Dentistry:</strong> {SERVICES_DETAILED.general.sameDayNote}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Advanced Periodontal Care */}
      <Section background="cream" id="diagnostics">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <Microscope className="w-8 h-8 text-primary" />
              </div>
              <span className="text-primary font-medium">Advanced Diagnostics</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              {SERVICES_DETAILED.periodontal.title}
            </h2>
            <p className="text-text-secondary text-lg mb-4">
              {SERVICES_DETAILED.periodontal.intro}
            </p>
            <p className="text-text-secondary mb-6">
              {SERVICES_DETAILED.periodontal.description}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {SERVICES_DETAILED.periodontal.treatments.map((treatment) => (
                <span key={treatment} className="px-4 py-2 bg-white rounded-full text-primary font-medium shadow-soft">
                  {treatment}
                </span>
              ))}
            </div>
            <Link href="/contact">
              <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Learn About Salivary Testing
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Mobile & Geriatric Care */}
      <Section background="primary" id="mobile">
        <Container>
          <div className="max-w-4xl mx-auto text-center text-white">
            <Home className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Mobile & Geriatric Dentistry
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Specialized care for seniors, including dementia patients. House calls, nursing homes, assisted living. Compassionate dentistry where you need it.
            </p>
            <Link href="/in-home-care">
              <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Learn More About Mobile Care
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Cosmetic Dentistry */}
      <Section background="white" id="cosmetic">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-accent/20">
                <Sparkles className="w-8 h-8 text-accent-dark" />
              </div>
              <span className="text-accent-dark font-medium">Cosmetic</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              {SERVICES_DETAILED.cosmetic.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SERVICES_DETAILED.cosmetic.services.map((service) => (
                <div key={service} className="p-6 bg-cream rounded-2xl text-center">
                  <Sparkles className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <span className="font-medium text-text-primary">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Emergency Dentistry */}
      <Section background="cream" id="emergency">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-red-100">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <span className="text-red-600 font-medium">Emergency</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              {SERVICES_DETAILED.emergency.title}
            </h2>
            <p className="text-text-secondary text-lg mb-6">
              {SERVICES_DETAILED.emergency.intro}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {SERVICES_DETAILED.emergency.handles.map((item) => (
                <div key={item} className="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-text-secondary mb-6">
              <strong>{SERVICES_DETAILED.emergency.availability}</strong>
            </p>
            <a href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}>
              <Button variant="primary" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                Call for Emergency: {SITE_INFO.phone}
              </Button>
            </a>
          </div>
        </Container>
      </Section>

      {/* Invisalign FAQ */}
      <Section background="white">
        <Container size="md">
          <SectionHeader
            subtitle="Questions?"
            title="Invisalign FAQ"
          />
          <Accordion items={FAQ_INVISALIGN} />
        </Container>
      </Section>

      {/* CTA */}
      <Section background="gradient" padding="lg">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-text-primary mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Whether you need a routine cleaning or specialized treatment, I'm here to help you achieve your best smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button variant="primary" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                  Book an Appointment
                </Button>
              </Link>
              <a href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}>
                <Button variant="secondary" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                  Call {SITE_INFO.phone}
                </Button>
              </a>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
