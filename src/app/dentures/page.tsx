'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Heart,
  CheckCircle,
  Calendar,
  Phone,
  Clock,
  Shield,
  Star,
  Wrench,
  Users
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { TestimonialCard } from '@/components/ui/Card'
import ContactForm from '@/components/ui/ContactForm'
import Button from '@/components/ui/Button'
import { TESTIMONIALS } from '@/lib/constants'

export default function DenturesPage() {
  const services = [
    {
      title: 'Complete Dentures',
      description: 'Full upper or lower dentures for patients missing all teeth in an arch.',
      icon: Star
    },
    {
      title: 'Partial Dentures',
      description: 'Custom-fitted partials that blend seamlessly with your natural teeth.',
      icon: Heart
    },
    {
      title: 'Immediate Dentures',
      description: 'Same-day dentures placed immediately after extractions.',
      icon: Clock
    },
    {
      title: 'Denture Relines',
      description: 'Adjustments to improve fit as your mouth changes over time.',
      icon: Wrench
    },
    {
      title: 'Denture Repairs',
      description: 'Same-day repairs when possible to get you back to normal quickly.',
      icon: Shield
    },
    {
      title: 'Implant-Supported',
      description: 'Overdentures that snap onto implants for superior stability.',
      icon: Users
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We discuss your needs, examine your mouth, and explain all options available to you.'
    },
    {
      step: '02',
      title: 'Impressions',
      description: 'Precise measurements and impressions ensure your dentures fit perfectly.'
    },
    {
      step: '03',
      title: 'Try-In Appointments',
      description: 'You\'ll try on wax models so we can perfect the fit, bite, and appearance.'
    },
    {
      step: '04',
      title: 'Final Fitting',
      description: 'Your finished dentures are carefully adjusted for comfort and function.'
    },
    {
      step: '05',
      title: 'Follow-Up Care',
      description: 'We schedule check-ups and adjustments to ensure lasting comfort.'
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
            backgroundImage: `url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&h=800&fit=crop')`,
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
                Denture Services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Meet Your <span className="text-accent-light">"Denture Girl"</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Not everyone can have implants—and that's okay. Dr. Joy specializes in creating
                beautiful, comfortable dentures that restore your confidence and quality of life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#consultation">
                  <Button variant="accent" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                    Schedule Consultation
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

      {/* Why Dentures Matter */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Understanding Your Options"
                title="Why Dentures Matter"
                align="left"
              />
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  "I call myself the 'denture girl' because I understand something important:
                  <strong className="text-text-primary"> implants aren't for everyone.</strong>
                </p>
                <p>
                  Many patients come to me after being told they can't have implants due to bone
                  loss, osteoporosis, medical conditions, or cost concerns. They feel like they're
                  out of options.
                </p>
                <p>
                  The truth is, modern dentures can be life-changing. With the right fit and care,
                  they can restore your ability to eat, speak, and smile with confidence.
                </p>
                <p>
                  I take pride in creating dentures that look natural and feel comfortable—because
                  everyone deserves a smile they're proud of."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-soft-xl">
                <Image
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=600&fit=crop"
                  alt="Denture services"
                  fill
                  className="object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 bg-primary text-white rounded-2xl p-6 shadow-soft-lg"
              >
                <div className="text-3xl font-serif font-bold">Thousands</div>
                <div className="text-sm opacity-90">Of Happy Denture Patients</div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Our Services"
            title="Complete Denture Care"
            description="From new dentures to repairs, we offer comprehensive denture services."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-text-secondary">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* The Process */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="What to Expect"
            title="The Denture Process"
            description="Creating your perfect dentures takes time and care. Here's our process."
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-accent text-white flex items-center justify-center font-serif text-xl font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="font-serif text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Lab Partnership */}
      <Section background="primary">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Expert Lab Partnership
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              We partner with a specialized dental lab that understands geriatric patients.
              Every denture is crafted with attention to detail for natural appearance and optimal comfort.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Custom Craftsmanship', 'Natural-Looking Results', 'Quality Materials', 'Attention to Detail'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Testimonial */}
      <Section background="cream">
        <Container size="md">
          <SectionHeader
            subtitle="Patient Story"
            title="Smiling with Confidence Again"
          />
          {TESTIMONIALS.filter(t => t.treatment === 'Dentures')
            .slice(0, 1)
            .map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
        </Container>
      </Section>

      {/* CTA Section */}
      <Section background="white" id="consultation">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Get Started"
                title="Schedule Your Denture Consultation"
                description="Whether you need new dentures, repairs, or adjustments, we're here to help restore your smile."
                align="left"
              />
              <div className="space-y-4 mt-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Call Us Today</h4>
                    <a href="tel:7737367767" className="text-primary hover:underline text-lg">
                      (773) 736-7767
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Same-Day Repairs</h4>
                    <p className="text-text-secondary">Available when possible</p>
                  </div>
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
