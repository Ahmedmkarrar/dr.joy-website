'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Home,
  Heart,
  Phone,
  CheckCircle,
  Users,
  Stethoscope,
  Calendar,
  ArrowRight,
  MapPin
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { FAQAccordion as Accordion } from '@/components/ui/Accordion'
import { IN_HOME_CARE, FAQ_MOBILE, SERVICE_AREAS, SITE_INFO } from '@/lib/constants'

export default function InHomeCare() {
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
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-2 rounded-full bg-white/20 text-sm font-medium mb-6"
            >
              Mobile Dental Services
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              {IN_HOME_CARE.hero.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl opacity-90 mb-8"
            >
              {IN_HOME_CARE.hero.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/contact">
                <Button variant="accent" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                  Schedule a House Call
                </Button>
              </Link>
              <a href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}>
                <Button variant="outline" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                  Call {SITE_INFO.phone}
                </Button>
              </a>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Who This Is For */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                subtitle="Who This Is For"
                title="Dental Care Where You Need It"
                align="left"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {IN_HOME_CARE.whoItsFor.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-text-secondary">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=600&fit=crop"
                alt="Dr. Joy providing mobile dental care"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* What We Bring */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Full-Service Care"
            title="What I Bring to You"
            description="I bring everything needed to provide comprehensive dental care right where you are."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IN_HOME_CARE.whatWeBring.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-soft flex items-start gap-4"
              >
                <div className="p-2 rounded-xl bg-primary/10">
                  <Stethoscope className="w-6 h-6 text-primary" />
                </div>
                <span className="text-text-primary font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services Available */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=800&fit=crop"
                alt="Dental services"
                fill
                className="object-cover"
              />
            </motion.div>
            <div>
              <SectionHeader
                subtitle="Services Available On-Site"
                title="Complete Care, Complete Convenience"
                align="left"
              />
              <div className="space-y-4 mt-8">
                {IN_HOME_CARE.servicesAvailable.map((service, index) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-cream rounded-xl"
                  >
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-text-primary">{service}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Dementia Care Expertise */}
      <Section background="primary">
        <Container>
          <div className="max-w-4xl mx-auto text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Heart className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                Dementia Care Expertise
              </h2>
              <p className="text-xl opacity-90 mb-8">
                {IN_HOME_CARE.dementiaExpertise}
              </p>
              <Link href="/speaking">
                <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                  Learn About My Training
                </Button>
              </Link>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Service Areas */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Coverage Area"
            title="Areas We Serve"
            description="I provide mobile dental services throughout the Chicago area."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SERVICE_AREAS.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-2 p-3 bg-white rounded-xl shadow-soft"
              >
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-text-primary text-sm">{area}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* For Facility Administrators */}
      <Section background="white">
        <Container>
          <div className="bg-accent/10 rounded-3xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <Users className="w-12 h-12 mx-auto mb-6 text-accent-dark" />
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
                Facility Administrators
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                I currently serve 18 long-term care communities across Chicago. If you'd like to bring quality dental care to your residents, let's talk.
              </p>
              <Link href="/contact">
                <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                  Contact About Facility Services
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="cream">
        <Container size="md">
          <SectionHeader
            subtitle="Questions?"
            title="Mobile Dental Care FAQ"
          />
          <Accordion items={FAQ_MOBILE} />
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
              Ready for Care That Comes to You?
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Whether it's your home, an assisted living facility, or a nursing home—I'll bring expert dental care right to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${SITE_INFO.phone.replace(/[^0-9]/g, '')}`}>
                <Button variant="primary" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                  Call {SITE_INFO.phone}
                </Button>
              </a>
              <Link href="/contact">
                <Button variant="secondary" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                  Request a House Call
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
