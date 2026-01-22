'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import Button from './Button'
import { cn } from '@/lib/utils'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
  preferredContact?: string
}

interface ContactFormProps {
  type?: 'general' | 'appointment' | 'homevisit'
  className?: string
  onSubmit?: (data: FormData) => Promise<void>
}

export default function ContactForm({
  type = 'general',
  className,
  onSubmit
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormData>()

  const serviceOptions = {
    general: [
      { value: '', label: 'Select a service...' },
      { value: 'general', label: 'General Dentistry' },
      { value: 'invisalign', label: 'Adult Invisalign' },
      { value: 'dentures', label: 'Denture Services' },
      { value: 'periodontal', label: 'Periodontal Care' },
      { value: 'mobile', label: 'Mobile Dental Visit' },
      { value: 'other', label: 'Other' }
    ],
    appointment: [
      { value: '', label: 'What brings you in?' },
      { value: 'new-patient', label: 'New Patient Exam' },
      { value: 'cleaning', label: 'Cleaning & Checkup' },
      { value: 'invisalign', label: 'Invisalign Consultation' },
      { value: 'dentures', label: 'Denture Consultation' },
      { value: 'urgent', label: 'Urgent Care' },
      { value: 'other', label: 'Other' }
    ],
    homevisit: [
      { value: '', label: 'Type of care needed...' },
      { value: 'cleaning', label: 'Cleaning & Exam' },
      { value: 'dentures', label: 'Denture Services' },
      { value: 'extraction', label: 'Extraction' },
      { value: 'consultation', label: 'Consultation' },
      { value: 'ongoing', label: 'Ongoing Care' },
      { value: 'other', label: 'Other' }
    ]
  }

  const titles = {
    general: 'Send Us a Message',
    appointment: 'Request an Appointment',
    homevisit: 'Request a Home Visit'
  }

  const handleFormSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      if (onSubmit) {
        await onSubmit(data)
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
      }
      setSubmitStatus('success')
      reset()
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={cn('bg-white rounded-2xl shadow-soft p-6 md:p-8', className)}>
      <h3 className="font-serif text-2xl font-semibold text-text-primary mb-6">
        {titles[type]}
      </h3>

      <AnimatePresence mode="wait">
        {submitStatus === 'success' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-8"
          >
            <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
            <h4 className="font-serif text-xl font-semibold text-text-primary mb-2">
              Thank You!
            </h4>
            <p className="text-text-secondary mb-6">
              {type === 'homevisit'
                ? "We've received your home visit request. Our team will contact you within 24 hours."
                : type === 'appointment'
                ? "We've received your appointment request. We'll confirm your appointment soon."
                : "We've received your message. We'll get back to you shortly."}
            </p>
            <Button
              variant="secondary"
              onClick={() => setSubmitStatus(null)}
            >
              Send Another Message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(handleFormSubmit)}
            className="space-y-5"
          >
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                {...register('name', { required: 'Name is required' })}
                className={cn(
                  'input',
                  errors.name && 'border-red-500 focus:border-red-500 focus:ring-red-200'
                )}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-primary mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className={cn(
                    'input',
                    errors.email && 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  )}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-text-primary mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...register('phone', { required: 'Phone number is required' })}
                  className={cn(
                    'input',
                    errors.phone && 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  )}
                  placeholder="(773) 555-0123"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Service Selection */}
            <div>
              <label
                htmlFor="service"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                {type === 'homevisit' ? 'Type of Care Needed' : 'Service of Interest'}
              </label>
              <select
                id="service"
                {...register('service')}
                className="input appearance-none bg-white"
              >
                {serviceOptions[type].map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Contact Method (for home visits) */}
            {type === 'homevisit' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  Preferred Contact Method
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="phone"
                      {...register('preferredContact')}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-text-secondary">Phone</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="email"
                      {...register('preferredContact')}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-text-secondary">Email</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="text"
                      {...register('preferredContact')}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-text-secondary">Text</span>
                  </label>
                </div>
              </div>
            )}

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                {type === 'homevisit'
                  ? 'Tell us about your situation'
                  : 'Message'}
              </label>
              <textarea
                id="message"
                rows={4}
                {...register('message')}
                className="input resize-none"
                placeholder={
                  type === 'homevisit'
                    ? 'Please share any relevant details about the patient, location, and care needs...'
                    : 'How can we help you?'
                }
              />
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-lg">
                <AlertCircle className="w-5 h-5" />
                <span>Something went wrong. Please try again.</span>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
              icon={<Send className="w-5 h-5" />}
            >
              {isSubmitting
                ? 'Sending...'
                : type === 'homevisit'
                ? 'Request Home Visit'
                : type === 'appointment'
                ? 'Request Appointment'
                : 'Send Message'}
            </Button>

            <p className="text-sm text-text-light text-center">
              We'll respond within 24 hours. For urgent matters, call{' '}
              <a href="tel:7737367767" className="text-primary hover:underline">
                (773) 736-7767
              </a>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
