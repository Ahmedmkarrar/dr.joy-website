'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Home,
  Heart,
  Shield,
  Users,
  CheckCircle,
  MapPin,
  Phone,
  Calendar,
  ArrowRight,
  Clock,
  Stethoscope
} from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { FAQAccordion } from '@/components/ui/Accordion'
import { TestimonialCard } from '@/components/ui/Card'
import ContactForm from '@/components/ui/ContactForm'
import Button from '@/components/ui/Button'
import { FAQ_MOBILE, SERVICE_AREAS, TESTIMONIALS } from '@/lib/constants'

export default function MobileDentalPage() {
  const steps = [
    {
      number: '01',
      title: 'Contact Us',
      description: 'Call or fill out our form to discuss your needs. We\'ll answer all your questions.'
    },
    {
      number: '02',
      title: 'We Come to You',
      description: 'Dr. Joy brings all necessary equipment directly to your home or care facility.'
    },
    {
      number: '03',
      title: 'Comfortable Care',
      description: 'Receive professional dental treatment in your comfortable, familiar environment.'
    },
    {
      number: '04',
      title: 'Follow-Up Plan',
      description: 'We create a customized care plan and schedule future visits as needed.'
    }
  ]

  const services = [
    'Comprehensive dental exams',
    'Professional cleanings',
    'Denture fittings & adjustments',
    'Denture repairs',
    'Tooth extractions',
    'Fillings & restorations',
    'Oral health consultations',
    'Treatment planning'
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
                Mobile Dental Services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Dental Care That <span className="text-accent-light">Comes to You</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                Chicago's premier mobile dental specialist serving seniors, homebound patients,
                and long-term care communities with compassionate, professional care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-visit">
                  <Button variant="accent" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                    Request a Home Visit
                  </Button>
                </Link>
                <a href="tel:7737367767">
                  <Button variant="outline" size="lg" icon={<Phone className="w-5 h-5" />} iconPosition="left">
                    Call (773) 736-7767
                  </Button>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl hidden lg:block"
            >
              <Image
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=450&fit=crop"
                alt="Mobile dental care visit"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Who This Is For */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Who We Serve"
            title="Is Mobile Dental Care Right for You?"
            description="Our mobile services are perfect for patients who face challenges getting to a traditional dental office."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: 'Homebound Patients',
                description: 'If leaving home is difficult due to illness, recovery, or mobility issues, we bring care to you.'
              },
              {
                icon: Users,
                title: 'Long-Term Care Residents',
                description: 'We partner with 18+ care communities, providing regular dental services to residents.'
              },
              {
                icon: Heart,
                title: 'Dementia & Alzheimer\'s',
                description: 'Our gentle, patient approach makes dental care accessible for those with cognitive challenges.'
              },
              {
                icon: Shield,
                title: 'Mobility Challenges',
                description: 'Wheelchairs, walkers, or other mobility aids shouldn\'t prevent quality dental care.'
              },
              {
                icon: Clock,
                title: 'Caregiver Convenience',
                description: 'Save time and reduce stress by eliminating transportation logistics.'
              },
              {
                icon: Stethoscope,
                title: 'Complex Medical Needs',
                description: 'For patients managing multiple health conditions, home visits offer comfort and safety.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream rounded-2xl p-6 hover:shadow-soft transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="How It Works"
            title="Simple, Stress-Free Process"
            description="Getting dental care at home is easier than you think."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-serif font-bold text-primary/10 mb-4">
                  {step.number}
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-text-secondary">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-8 -right-4 w-8 h-8 text-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services Available */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Services Available"
                title="Comprehensive Care at Your Location"
                align="left"
              />
              <p className="text-text-secondary text-lg mb-6">
                Dr. Joy brings a complete mobile dental setup, allowing for a wide range of services
                right in your home or care facility.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service) => (
                  <div key={service} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-text-primary">{service}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=600&fit=crop"
                alt="Mobile dental equipment"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Coverage Area */}
      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Service Area"
                title="Where We Serve"
                description="We provide mobile dental services throughout Chicago's North Side and surrounding suburbs."
                align="left"
                light
              />
              <div className="grid grid-cols-2 gap-3 mt-8">
                {SERVICE_AREAS.map((area) => (
                  <div key={area} className="flex items-center gap-2 text-white/90">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/70 mt-6 text-sm">
                Don't see your area? Contact us—we may still be able to help!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl bg-white/10"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl font-serif font-bold mb-2">18+</div>
                  <div className="text-xl">Care Communities Served</div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Patient Stories"
            title="What Families Are Saying"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.filter(t => t.treatment === 'Mobile Dental Care' || t.treatment === 'Senior Care')
              .slice(0, 2)
              .map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TestimonialCard {...testimonial} />
                </motion.div>
              ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="white">
        <Container size="md">
          <SectionHeader
            subtitle="Common Questions"
            title="Frequently Asked Questions"
          />
          <FAQAccordion items={FAQ_MOBILE} />
        </Container>
      </Section>

      {/* Request Form */}
      <Section background="cream" id="request-visit">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Get Started"
                title="Request a Home Visit"
                description="Fill out the form and we'll contact you within 24 hours to discuss your needs and schedule your visit."
                align="left"
              />
              <div className="space-y-4 mt-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Prefer to Call?</h4>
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
                    <h4 className="font-semibold">Response Time</h4>
                    <p className="text-text-secondary">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <ContactForm type="homevisit" />
          </div>
        </Container>
      </Section>
    </>
  )
}
