'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  GraduationCap,
  Award,
  Users,
  Heart,
  Star,
  Calendar,
  Mic,
  Quote,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { TeamCard } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { TEAM_MEMBERS, AWARDS } from '@/lib/constants'

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark/95" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=800&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Meet Dr. Joy Poskozim
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Dedicated to building lasting relationships through compassionate,
              personalized dental care for over 18 years.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Dr. Joy's Story */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft-xl">
                <Image
                  src="/dr-joy.png"
                  alt="Dr. Joy Poskozim"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Experience Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl p-6 shadow-soft-lg"
              >
                <div className="text-4xl font-serif font-bold">18+</div>
                <div className="text-sm opacity-90">Years Experience</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="My Story"
                title="Why I Became a Dentist"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  I'll be honest—I became a dentist for revenge! When I was young, I had terrible
                  teeth and needed braces. I spent so much time in the dental chair that I became
                  fascinated with the profession.
                </p>
                <p>
                  During my education, I considered becoming an orthodontist. But I realized
                  something important: I wanted to build relationships with my patients, not just
                  straighten teeth and send them on their way.
                </p>
                <p>
                  That's why I chose general dentistry—and specifically, why I do my own cleanings.
                  Most practices have hygienists do cleanings, but I believe that time is sacred.
                  It's when I really get to know my patients.
                </p>
                <p className="font-medium text-text-primary">
                  "My philosophy is simple: patients talk 80%, I talk 20%. When you truly listen,
                  you understand not just teeth—you understand people."
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Philosophy Section */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="My Philosophy"
            title="Dentistry Done Differently"
            description="What sets our practice apart isn't just skill—it's how we approach care."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Relationships First',
                description:
                  'I do my own cleanings because those appointments are where real connections happen. Your dental health is important, but so is knowing you as a person.'
              },
              {
                icon: Users,
                title: 'Family Atmosphere',
                description:
                  'My team has been with me for over 10 years. We\'re not just coworkers—we\'re family. And we want you to feel like part of that family too.'
              },
              {
                icon: Quote,
                title: 'Listen More, Talk Less',
                description:
                  'I believe patients should talk 80% of the time. When you feel heard, trust develops. And when there\'s trust, we can achieve amazing results together.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Speaking & Recognition */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Speaker & Educator"
                title="Sharing Knowledge Nationwide"
                align="left"
              />
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                As a nationally recognized speaker, I've had the privilege of sharing my expertise
                at major dental conferences across the country. My topics include:
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Geriatric Dentistry & Mobile Care',
                  'Dental Care for Dementia Patients',
                  'Menopause and Oral Health',
                  'Building Patient Relationships'
                ].map((topic) => (
                  <li key={topic} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-text-primary">{topic}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                {AWARDS.map((award, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-cream rounded-full text-sm text-text-secondary"
                  >
                    <Mic className="w-4 h-4 inline mr-2 text-primary" />
                    {award.title}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=450&fit=crop"
                alt="Dr. Joy speaking at conference"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-soft-lg hover:bg-white transition-colors">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Meet the Team */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Our Team"
            title="Meet the Joyful Dental Family"
            description="Our team's longevity speaks volumes. We're not just coworkers—we're family."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TeamCard {...member} />
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section background="primary">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4">
              Ready to Experience the Difference?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join our dental family and discover what compassionate, relationship-focused care feels like.
            </p>
            <Link href="/contact">
              <Button variant="accent" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                Schedule Your Visit
              </Button>
            </Link>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
