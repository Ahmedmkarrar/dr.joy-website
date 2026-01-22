'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Mic,
  Calendar,
  MapPin,
  ArrowRight,
  Mail,
  Users,
  Award
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import ContactForm from '@/components/ui/ContactForm'
import { SPEAKING_TOPICS, SPEAKING_ENGAGEMENTS, AWARDS } from '@/lib/constants'

export default function Speaking() {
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
              Speaking & Education
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              Educating the Dental Community on Geriatric Care & Women's Health
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl opacity-90"
            >
              Sharing knowledge and experience with dental professionals nationwide
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Speaking Photo & Intro */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop"
                alt="Dr. Joy speaking at a conference"
                fill
                className="object-cover"
              />
            </motion.div>
            <div>
              <SectionHeader
                subtitle="National Speaker"
                title="Passionate About Education"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg">
                <p>
                  As a practicing dentist who specializes in geriatric care, I've seen firsthand the gaps in dental education when it comes to treating our aging population.
                </p>
                <p>
                  I speak at dental conferences across the country to share practical strategies for serving seniors, patients with dementia, and understanding how medications and hormonal changes affect oral health.
                </p>
                <p>
                  My goal is to help other dental professionals provide better, more compassionate care to the patients who need it most.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Speaking Topics */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Topics"
            title="Speaking Topics"
            description="I present on topics I'm deeply passionate about—issues that affect real patients every day."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPEAKING_TOPICS.map((topic, index) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-soft"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    <Mic className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-2">{topic.title}</h3>
                    <p className="text-text-secondary">{topic.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Past Engagements */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Experience"
            title="Past Speaking Engagements"
          />
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {SPEAKING_ENGAGEMENTS.map((engagement, index) => (
                <motion.div
                  key={engagement.event}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-cream rounded-xl"
                >
                  <div className="p-2 rounded-lg bg-accent/20">
                    <Award className="w-5 h-5 text-accent-dark" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-text-primary">{engagement.event}</h4>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {engagement.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {engagement.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Awards & Recognition */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Recognition"
            title="Awards & Achievements"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AWARDS.map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-soft"
              >
                <Award className="w-10 h-10 mx-auto mb-4 text-accent" />
                <h4 className="font-semibold text-text-primary mb-1">{award.title}</h4>
                <p className="text-sm text-text-secondary">{award.organization}</p>
                <p className="text-xs text-text-light mt-1">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Book Dr. Joy */}
      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Users className="w-12 h-12 mb-6 opacity-80" />
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                  Want Dr. Joy to Speak at Your Event?
                </h2>
                <p className="text-xl opacity-90 mb-8">
                  I'm passionate about sharing knowledge with dental professionals. Whether it's a large conference or a smaller professional gathering, I'd love to discuss how I can contribute to your event.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="mailto:info@joyfuldentalcare.com">
                    <Button variant="accent" size="lg" icon={<Mail className="w-5 h-5" />} iconPosition="left">
                      Email About Speaking
                    </Button>
                  </a>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-soft-xl"
            >
              <h3 className="font-serif text-2xl font-semibold mb-6 text-text-primary">Speaking Inquiry</h3>
              <ContactForm type="general" />
            </motion.div>
          </div>
        </Container>
      </Section>
    </>
  )
}
