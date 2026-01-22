'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Smile,
  CheckCircle,
  DollarSign,
  Calendar,
  ArrowRight,
  Star,
  Clock,
  Shield,
  Phone
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { FAQAccordion } from '@/components/ui/Accordion'
import { TestimonialCard } from '@/components/ui/Card'
import ContactForm from '@/components/ui/ContactForm'
import Button from '@/components/ui/Button'
import { FAQ_INVISALIGN, TESTIMONIALS } from '@/lib/constants'

export default function InvisalignPage() {
  const includedItems = [
    'All aligners needed (Invisalign Go or Comprehensive)',
    'All refinement aligners—as many as you need',
    '4 sets of custom retainers',
    'iTero digital scans',
    '3D smile simulation',
    'All progress monitoring appointments',
    'Direct access to Dr. Joy throughout treatment'
  ]

  const process = [
    {
      step: '01',
      title: 'Consultation & Scan',
      description: 'Meet Dr. Joy, discuss your goals, and get a painless iTero digital scan of your teeth.'
    },
    {
      step: '02',
      title: 'See Your Future Smile',
      description: 'Review your 3D ClinCheck simulation showing exactly how your teeth will move.'
    },
    {
      step: '03',
      title: 'Get Your Aligners',
      description: 'Receive your custom aligners with clear instructions. Wear them 20-22 hours daily.'
    },
    {
      step: '04',
      title: 'Progress Check-ins',
      description: 'Regular appointments ensure your treatment stays on track. Adjustments included.'
    },
    {
      step: '05',
      title: 'Reveal Your Smile',
      description: 'Complete treatment and receive your retainers to maintain your beautiful new smile.'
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
            backgroundImage: `url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&h=800&fit=crop')`,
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
                Adult Invisalign
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                It's Never Too Late to <span className="text-accent-light">Love Your Smile</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Transparent, all-inclusive Invisalign pricing for adults. One fee covers everything—
                no surprises, no hidden costs, no nickel-and-diming.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#consultation">
                  <Button variant="accent" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                    Book Free Consultation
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

      {/* Why Adults Only */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Our Approach"
                title="Why We Focus on Adults"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  You might wonder why we only offer Invisalign to adults. The answer is simple:
                  adults make better Invisalign patients.
                </p>
                <p>
                  When you choose to straighten your teeth as an adult, you're personally invested
                  in the outcome. You wear your aligners consistently. You follow instructions.
                  And the results speak for themselves.
                </p>
                <p>
                  Plus, I find that working exclusively with adults allows me to build the kind of
                  relationships I value most. We're partners in your smile journey—and I love
                  celebrating your transformation with you.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl">
                <Image
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=450&fit=crop"
                  alt="Beautiful smile with Invisalign"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Transparent Pricing */}
      <Section background="accent" className="text-white">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <DollarSign className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                One Fee. Everything Included.
              </h2>
              <p className="text-xl opacity-90 mb-10">
                No surprises, no nickel-and-diming. When I quote you a price, that's the price.
                Here's what's included:
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                {includedItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* The Process */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="The Process"
            title="Your Invisalign Journey"
            description="From consultation to your final reveal, here's what to expect."
          />
          <div className="space-y-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 md:gap-10"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center font-serif text-2xl font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-secondary text-lg">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why Invisalign */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Why Invisalign"
            title="The Clear Choice for Adults"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Smile,
                title: 'Virtually Invisible',
                description: 'Clear aligners are nearly undetectable, so you can smile confidently throughout treatment.'
              },
              {
                icon: Clock,
                title: 'Faster Results',
                description: 'Many adult patients complete treatment in 6-18 months, depending on their needs.'
              },
              {
                icon: Shield,
                title: 'Comfortable',
                description: 'Smooth plastic aligners are gentler on your mouth than traditional metal braces.'
              },
              {
                icon: Star,
                title: 'Proven Technology',
                description: 'Invisalign has transformed over 14 million smiles worldwide with industry-leading technology.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonial */}
      <Section background="cream">
        <Container size="md">
          <SectionHeader
            subtitle="Success Story"
            title="Real Results, Real Smiles"
          />
          {TESTIMONIALS.filter(t => t.treatment === 'Adult Invisalign')
            .slice(0, 1)
            .map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="white">
        <Container size="md">
          <SectionHeader
            subtitle="Questions"
            title="Invisalign FAQ"
          />
          <FAQAccordion items={FAQ_INVISALIGN} />
        </Container>
      </Section>

      {/* CTA Section */}
      <Section background="primary" id="consultation">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Get Started"
                title="Start Your Smile Journey"
                description="Schedule your free consultation to see if Invisalign is right for you. We'll show you a 3D preview of your future smile."
                align="left"
                light
              />
              <div className="space-y-4 mt-8">
                <div className="flex items-center gap-3 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>Free 3D smile preview</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>No obligation consultation</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>Financing options available</span>
                </div>
              </div>
            </motion.div>

            <ContactForm type="appointment" />
          </div>
        </Container>
      </Section>
    </>
  )
}
