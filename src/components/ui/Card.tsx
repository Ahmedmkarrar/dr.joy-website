'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

interface BaseCardProps {
  className?: string
  hover?: boolean
  children?: ReactNode
}

interface ServiceCardProps extends BaseCardProps {
  icon: ReactNode
  title: string
  description: string
  href?: string
  features?: string[]
}

interface TestimonialCardProps extends BaseCardProps {
  name: string
  role: string
  content: string
  rating: number
  image?: string
  treatment?: string
}

interface BlogCardProps extends BaseCardProps {
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  readTime: string
  href: string
  featured?: boolean
}

interface TeamCardProps extends BaseCardProps {
  name: string
  role: string
  bio: string
  image: string
  tenure?: string
  specialties?: string[]
}

// Base Card
export function Card({ className, hover = true, children }: BaseCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -8 } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'bg-white rounded-2xl shadow-soft p-6 md:p-8 transition-shadow duration-300',
        hover && 'hover:shadow-soft-lg',
        className
      )}
    >
      {children}
    </motion.div>
  )
}

// Service Card
export function ServiceCard({
  icon,
  title,
  description,
  href,
  features,
  className,
  hover = true
}: ServiceCardProps) {
  const content = (
    <motion.div
      whileHover={hover ? { y: -8 } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'group bg-white rounded-2xl shadow-soft p-8 text-center transition-all duration-300',
        hover && 'hover:shadow-soft-lg cursor-pointer',
        className
      )}
    >
      <div className="w-16 h-16 mx-auto mb-6 p-4 rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-serif text-xl md:text-2xl font-semibold mb-3 text-text-primary">
        {title}
      </h3>
      <p className="text-text-secondary mb-4 leading-relaxed">{description}</p>
      {features && features.length > 0 && (
        <ul className="text-sm text-text-secondary space-y-2 mb-4">
          {features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
          Learn More <ArrowRight className="w-4 h-4" />
        </span>
      )}
    </motion.div>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}

// Testimonial Card
export function TestimonialCard({
  name,
  role,
  content,
  rating,
  image,
  treatment,
  className
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'bg-white rounded-3xl shadow-soft-lg p-8 md:p-10 relative overflow-hidden',
        className
      )}
    >
      {/* Decorative Quote */}
      <span className="absolute -top-4 -left-2 text-[120px] font-serif text-primary/10 leading-none pointer-events-none select-none">
        "
      </span>

      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={cn(
              'w-5 h-5',
              i < rating ? 'text-accent fill-accent' : 'text-warmNeutral fill-warmNeutral'
            )}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Content */}
      <p className="text-text-primary text-lg leading-relaxed mb-6 relative z-10">
        "{content}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {image && (
          <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <p className="font-semibold text-text-primary">{name}</p>
          <p className="text-sm text-text-secondary">{role}</p>
          {treatment && (
            <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
              {treatment}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// Blog Card
export function BlogCard({
  title,
  excerpt,
  image,
  category,
  date,
  readTime,
  href,
  featured = false,
  className
}: BlogCardProps) {
  return (
    <Link href={href}>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={cn(
          'group bg-white rounded-2xl shadow-soft overflow-hidden transition-all duration-300 hover:shadow-soft-lg',
          featured && 'md:flex',
          className
        )}
      >
        {/* Image */}
        <div className={cn(
          'relative overflow-hidden',
          featured ? 'md:w-1/2 h-64 md:h-auto' : 'h-48'
        )}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-primary text-white text-sm rounded-full">
              {category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={cn(
          'p-6',
          featured && 'md:w-1/2 md:p-8 flex flex-col justify-center'
        )}>
          <div className="flex items-center gap-3 text-sm text-text-secondary mb-3">
            <span>{date}</span>
            <span className="w-1 h-1 rounded-full bg-text-light" />
            <span>{readTime}</span>
          </div>
          <h3 className={cn(
            'font-serif font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors',
            featured ? 'text-2xl md:text-3xl' : 'text-xl'
          )}>
            {title}
          </h3>
          <p className="text-text-secondary line-clamp-2">{excerpt}</p>
          <span className="inline-flex items-center gap-2 text-primary font-medium mt-4 group-hover:gap-3 transition-all">
            Read More <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </motion.article>
    </Link>
  )
}

// Team Card
export function TeamCard({
  name,
  role,
  bio,
  image,
  tenure,
  specialties,
  className
}: TeamCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'group bg-white rounded-2xl shadow-soft overflow-hidden transition-all duration-300 hover:shadow-soft-lg',
        className
      )}
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="font-serif text-xl font-semibold">{name}</h3>
          <p className="text-white/80">{role}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-text-secondary mb-4 line-clamp-3">{bio}</p>
        {tenure && (
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent-dark text-sm rounded-full mb-3">
            {tenure} with us
          </span>
        )}
        {specialties && specialties.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
              >
                {specialty}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Card
