'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Home,
  Heart,
  DollarSign,
  Smile,
  Calendar,
  Shield,
  Microscope,
  ArrowRight,
  Play,
  Star,
  Award,
  Users,
  Clock,
  Phone,
  MapPin,
  CheckCircle,
  User
} from 'lucide-react'
import Hero from '@/components/sections/Hero'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { ServiceCard, TestimonialCard, BlogCard } from '@/components/ui/Card'
import StatsCounter, { TrustBar } from '@/components/ui/StatsCounter'
import ContactForm from '@/components/ui/ContactForm'
import Button from '@/components/ui/Button'
import { SERVICES, TESTIMONIALS, BLOG_POSTS, DIFFERENTIATORS, TRUST_STATS, PHILOSOPHY } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  DollarSign: <DollarSign className="w-8 h-8" />,
  Smile: <Smile className="w-8 h-8" />,
  Calendar: <Calendar className="w-8 h-8" />,
  Shield: <Shield className="w-8 h-8" />,
  Microscope: <Microscope className="w-8 h-8" />,
  User: <User className="w-8 h-8" />
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Trust Bar */}
      <Section padding="none" background="white" className="relative -mt-20 z-20">
        <Container>
          <TrustBar stats={TRUST_STATS} />
        </Container>
      </Section>

      {/* What Makes Us Different */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Why Choose Us"
            title="What Makes Us Different"
            description="We're not your typical dental office. Here's why patients love Dr. Joy."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIFFERENTIATORS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  {iconMap[item.icon]}
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Meet Dr. Joy */}
      <Section background="cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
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
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-soft-lg p-6 max-w-xs"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                    ))}
                  </div>
                  <span className="text-sm text-text-secondary">5.0 Rating</span>
                </div>
                <p className="text-sm text-text-secondary italic">
                  "Dr. Joy is the most caring dentist I've ever had. She truly listens."
                </p>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent-dark text-sm font-medium mb-4">
                Your Dentist
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                Meet Dr. Joy Poskozim
              </h2>
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed mb-8">
                <p>
                  "I believe that patients should talk 80% of the time, and I should talk 20%.
                  When you truly listen to someone, you understand not just their dental needs,
                  but who they are as a person."
                </p>
                <p>
                  With over 18 years of experience, I've built my practice on relationships—not
                  procedures. My staff has been with me for over a decade because we're family here.
                  And I want you to feel like family too.
                </p>
                <p>
                  Whether you visit our North Side office or I come to you through our mobile
                  services, you'll experience dentistry the way it should be: personal, caring,
                  and completely focused on you.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/about">
                  <Button variant="primary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                    Learn More About Dr. Joy
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section background="white">
        <Container>
          <SectionHeader
            subtitle="Our Services"
            title="Comprehensive Care for Every Need"
            description="From routine cleanings to specialized treatments, we offer a full range of dental services."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.slice(0, 4).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceCard
                  icon={iconMap[service.icon]}
                  title={service.title}
                  description={service.shortDescription}
                  href={service.href}
                  features={service.features}
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="Patient Stories"
            title="What Our Patients Say"
            description="Don't just take our word for it—hear from the patients who've experienced our care."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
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
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/testimonials">
              <Button variant="secondary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Read More Reviews
              </Button>
            </Link>
          </motion.div>
        </Container>
      </Section>

      {/* Senior Care CTA */}
      <Section background="primary" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                subtitle="For Seniors & Caregivers"
                title="Why Seniors Love Us"
                description="We understand the unique challenges of senior dental care. Let us help."
                align="left"
                light
              />
              <div className="grid grid-cols-2 gap-6 mt-8">
                {[
                  { icon: Home, text: 'No Travel Required' },
                  { icon: Heart, text: 'Dementia-Friendly Care' },
                  { icon: Shield, text: 'Medicare Accepted' },
                  { icon: Users, text: 'Family Consultation Welcome' }
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="p-2 rounded-lg bg-white/20">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white/90">{item.text}</span>
                  </motion.div>
                ))}
              </div>
              <Link href="/in-home-care" className="block mt-8">
                <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                  Learn About Home Visits
                </Button>
              </Link>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=450&fit=crop"
                alt="Dr. Joy with senior patient"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section background="white">
        <Container>
          <StatsCounter
            stats={[
              { number: '18', suffix: '+', label: 'Years of Experience' },
              { number: '5000', suffix: '+', label: 'Happy Patients' },
              { number: '18', suffix: '+', label: 'Care Communities' },
              { number: '10', suffix: '+', label: 'Years Team Tenure' }
            ]}
          />
        </Container>
      </Section>

      {/* Blog Preview */}
      <Section background="cream">
        <Container>
          <SectionHeader
            subtitle="From Our Blog"
            title="Helpful Resources"
            description="Expert advice and insights on dental health from Dr. Joy."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <BlogCard
                  title={post.title}
                  excerpt={post.excerpt}
                  image={post.image}
                  category={post.category}
                  date={post.date}
                  readTime={post.readTime}
                  href={`/blog/${post.slug}`}
                />
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/blog">
              <Button variant="secondary" size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                View All Articles
              </Button>
            </Link>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Section */}
      <Section background="white" id="contact">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <SectionHeader
                subtitle="Get in Touch"
                title="Ready to Schedule?"
                description="Whether you need an office visit or a home appointment, we're here for you."
                align="left"
              />
              <div className="space-y-6 mt-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Visit Our Office</h4>
                    <p className="text-text-secondary">4116 W. Peterson Ave<br />Chicago, IL 60646</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">Call or Text</h4>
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
                    <h4 className="font-semibold text-text-primary mb-1">Office Hours</h4>
                    <p className="text-text-secondary">
                      Monday - Friday: 9am - 5pm<br />
                      Saturday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
              {/* Map Placeholder */}
              <div className="mt-8 aspect-video rounded-2xl overflow-hidden bg-warmNeutral/30 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2964.5!2d-87.7349!3d41.9916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s4116+W+Peterson+Ave%2C+Chicago%2C+IL+60646!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm type="appointment" />
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section background="gradient" padding="lg">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-text-primary mb-4">
              Experience Dentistry Done Differently
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of patients who've discovered what compassionate, relationship-focused dental care feels like.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button variant="primary" size="lg" icon={<Calendar className="w-5 h-5" />} iconPosition="left">
                  Book Your Appointment
                </Button>
              </Link>
              <Link href="/in-home-care">
                <Button variant="secondary" size="lg" icon={<Home className="w-5 h-5" />} iconPosition="left">
                  Request Home Visit
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
