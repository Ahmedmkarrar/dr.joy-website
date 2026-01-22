'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Heart,
  Home,
  Users,
  Shield,
  Brain,
  Phone,
  Calendar,
  CheckCircle,
  Download,
  ArrowRight
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { FAQAccordion } from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'

export default function SeniorDentalCarePage() {
  const considerations = [
    {
      icon: Brain,
      title: 'Dementia & Alzheimer\'s Care',
      description: 'Dr. Joy is a nationally recognized speaker on dental care for dementia patients. She uses gentle, patient approaches that work with cognitive challenges, not against them.'
    },
    {
      icon: Heart,
      title: 'Medication Management',
      description: 'Many medications affect oral health. We carefully review your medication list and adjust treatment accordingly.'
    },
    {
      icon: Home,
      title: 'Mobility Challenges',
      description: 'Our mobile services bring complete dental care to you, eliminating transportation stress and accessibility concerns.'
    },
    {
      icon: Users,
      title: 'Family Involvement',
      description: 'We welcome family members and caregivers to appointments. Your support team is our team too.'
    }
  ]

  const resources = [
    {
      title: 'Caregiver\'s Guide to Oral Health',
      description: 'Practical tips for helping loved ones maintain dental hygiene.',
      type: 'PDF Guide'
    },
    {
      title: 'Dementia & Dental Care',
      description: 'Understanding the unique needs of dementia patients.',
      type: 'PDF Guide'
    },
    {
      title: 'Menopause & Oral Health',
      description: 'How hormonal changes affect your dental health.',
      type: 'PDF Guide'
    }
  ]

  const faqItems = [
    {
      question: 'How do you handle patients with dementia during dental visits?',
      answer: 'Dr. Joy uses specialized techniques developed over years of experience with dementia patients. This includes creating a calm environment, using simple clear communication, allowing extra time, and working with familiar caregivers present. Her gentle approach helps patients feel safe and cooperative.'
    },
    {
      question: 'Can you see patients who are bedridden?',
      answer: 'Yes! Our mobile dental equipment is designed to provide complete dental care wherever you are—whether in a bed, wheelchair, or recliner. We can perform exams, cleanings, denture work, and many other procedures right in your home or care facility.'
    },
    {
      question: 'Do you accept Medicare for dental services?',
      answer: 'While traditional Medicare doesn\'t cover routine dental care, we accept many Medicare Advantage plans that include dental benefits. We also work with Medicaid and offer affordable payment options for patients without coverage.'
    },
    {
      question: 'How often should elderly patients see the dentist?',
      answer: 'We typically recommend checkups every 6 months, but some seniors may benefit from more frequent visits—especially those with dry mouth, gum disease, or who wear dentures. We\'ll create a personalized schedule based on your specific needs.'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark/95" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1920&h=800&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <Container className="relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
                Senior Dental Care
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Compassionate Care for <span className="text-accent-light">Our Seniors</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Specialized dental care for seniors, dementia patients, and their caregivers.
                Expert, gentle treatment in your home or our office.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/mobile-dental-care">
                  <Button variant="accent" size="lg" icon={<Home className="w-5 h-5" />} iconPosition="left">
                    Request Home Visit
                  </Button>
                </Link>
                <a href="tel:7737367767">
                  <Button variant="outline" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                    Call (773) 736-7767
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Special Considerations */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Understanding Your Needs"
            title="Special Considerations for Senior Care"
            description="We understand the unique challenges that come with aging. Here's how we address them."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {considerations.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 p-6 bg-cream rounded-2xl"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Dementia Care Spotlight */}
      <Section background="cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Expert Care"
                title="Dental Care for Dementia Patients"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  Dr. Joy is a nationally recognized speaker on dental care for patients with
                  Alzheimer's and other forms of dementia. Her expertise comes from years of
                  hands-on experience in long-term care settings.
                </p>
                <p>
                  "Patients with dementia deserve the same quality dental care as anyone else.
                  It just requires patience, understanding, and specialized techniques that
                  I've developed over my career."
                </p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Calm, quiet environment that reduces anxiety',
                  'Simple, clear communication at every step',
                  'Familiar caregivers welcome in the room',
                  'Flexible scheduling for best times of day',
                  'Mobile visits to eliminate transportation stress'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=450&fit=crop"
                alt="Caring for senior patients"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Menopause & Oral Health */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=450&fit=crop"
                alt="Women's dental health"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <SectionHeader
                subtitle="Women's Health"
                title="Menopause & Oral Health"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  Did you know that hormonal changes during menopause can significantly impact
                  your dental health? Dr. Joy is a recognized speaker on this important topic.
                </p>
                <p>
                  Common oral health changes during menopause include:
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  'Dry mouth (xerostomia)',
                  'Burning mouth syndrome',
                  'Increased gum sensitivity',
                  'Bone loss affecting jaw and teeth',
                  'Changes in taste perception'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-medium mt-6">
                Read More About This Topic <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Resources for Caregivers */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Resources"
            title="For Caregivers"
            description="We've created these guides to help you support your loved one's oral health."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs text-accent-dark font-medium">{resource.type}</span>
                <h3 className="font-serif text-lg font-semibold mt-1 mb-2">{resource.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{resource.description}</p>
                <button className="text-primary font-medium text-sm hover:underline">
                  Download PDF
                </button>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="white">
        <Container size="md">
          <SectionHeader
            subtitle="Questions"
            title="Frequently Asked Questions"
          />
          <FAQAccordion items={faqItems} />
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
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Let Us Care for Your Loved One
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Whether at home, in a care facility, or in our office, we're here to provide
              compassionate, expert dental care for seniors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/mobile-dental-care">
                <Button variant="accent" size="lg" icon={<Home className="w-5 h-5" />} iconPosition="left">
                  Request Home Visit
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                  Schedule Office Visit
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
