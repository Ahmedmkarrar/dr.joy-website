import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm teal/turquoise - calming, trustworthy, not clinical
        primary: {
          DEFAULT: '#4A9B9B',
          light: '#6BB5B5',
          dark: '#3A7A7A',
          50: '#EEF7F7',
          100: '#D6EBEB',
          200: '#ADD7D7',
          300: '#84C3C3',
          400: '#5BAFAF',
          500: '#4A9B9B',
          600: '#3B7C7C',
          700: '#2C5D5D',
          800: '#1E3E3E',
          900: '#0F1F1F',
        },
        // Soft coral/peach - warmth, approachability
        accent: {
          DEFAULT: '#E89B7D',
          light: '#F0B9A2',
          dark: '#D97D58',
          50: '#FDF5F2',
          100: '#FAE6DE',
          200: '#F5CDBD',
          300: '#F0B9A2',
          400: '#E89B7D',
          500: '#D97D58',
          600: '#C45F3B',
          700: '#9D4C2F',
          800: '#763923',
          900: '#4F2617',
        },
        // Gold/honey for CTAs - premium but not flashy
        cta: {
          DEFAULT: '#D4A574',
          light: '#E3BE96',
          dark: '#B88B52',
        },
        // Cream backgrounds - warm, inviting
        cream: {
          DEFAULT: '#FAF9F6',
          light: '#FFFFFE',
          dark: '#F0EDE7',
        },
        warmNeutral: {
          DEFAULT: '#D4C5B9',
          light: '#E5DDD4',
          dark: '#B8A799',
        },
        // Warmer grays for text
        text: {
          primary: '#3A3A3A',
          secondary: '#5A5A5A',
          light: '#7A7A7A',
        },
        success: {
          DEFAULT: '#82C0A8',
          light: '#A3D4C0',
          dark: '#5AA88A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Nunito Sans', 'Open Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Cormorant', 'Lora', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.25' }],
        'body-xl': ['1.25rem', { lineHeight: '1.7' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body-md': ['1.125rem', { lineHeight: '1.7' }], // Bumped to 18px for older demographic
        'body-sm': ['1rem', { lineHeight: '1.6' }], // Bumped to 16px minimum
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.1), 0 20px 25px -5px rgba(0, 0, 0, 0.05)',
        'soft-xl': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 40px -10px rgba(74, 155, 155, 0.3)',
        'glow-accent': '0 0 40px -10px rgba(232, 155, 125, 0.4)',
        'glow-cta': '0 0 40px -10px rgba(212, 165, 116, 0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, rgba(74, 155, 155, 0.9) 0%, rgba(58, 122, 122, 0.95) 100%)',
        'warm-gradient': 'linear-gradient(135deg, #FAF9F6 0%, #F0EDE7 100%)',
        'accent-gradient': 'linear-gradient(135deg, #E89B7D 0%, #D97D58 100%)',
        'cta-gradient': 'linear-gradient(135deg, #D4A574 0%, #B88B52 100%)',
      },
    },
  },
  plugins: [],
}

export default config
