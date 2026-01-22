// Site Information
export const SITE_INFO = {
  name: 'Joyful Dental Care',
  tagline: 'Building trust through personalized care since 2006',
  description: 'North Side Chicago\'s only dentist who does your cleaning herself. Dr. Joy Poskozim brings expert dental care to your home or our welcoming office.',
  phone: '(773) 736-7767',
  email: 'info@joyfuldentalcare.com',
  address: {
    street: '4116 W. Peterson Ave',
    city: 'Chicago',
    state: 'IL',
    zip: '60646',
    full: '4116 W. Peterson Ave, Chicago, IL 60646'
  },
  hours: {
    monday: 'Monday: 8:00 AM - 6:00 PM',
    tuesday: 'Tuesday: 8:00 AM - 6:00 PM',
    wednesday: 'Wednesday: 9:00 AM - 7:00 PM',
    thursday: 'Thursday: 12:00 PM - 8:00 PM',
    friday: 'Friday: House Calls/Emergencies Only',
    saturday: 'Saturday: Emergencies Only',
    sunday: 'Sunday: Closed'
  },
  social: {
    facebook: 'https://facebook.com/joyfuldentalcare',
    instagram: 'https://instagram.com/joyfuldentalcare',
    linkedin: 'https://linkedin.com/in/drjoyposkozim',
    youtube: 'https://youtube.com/@joyfuldentalcare'
  }
}

// Navigation Links - Simplified structure (no mega-menu)
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Dr. Joy', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'In-Home Care', href: '/in-home-care' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
]

// Trust Bar Stats - Displayed immediately below hero
export const TRUST_STATS = [
  { icon: 'Star', number: '5', label: 'Star Rating on OpenCare' },
  { icon: 'Home', number: '2006', label: 'Serving Chicago Since' },
  { icon: 'Heart', number: '10+', label: 'Year Patient Relationships' },
  { icon: 'Mic', number: '', label: 'National Speaker on Geriatric Dentistry' }
]

// Hero Content
export const HERO_CONTENT = {
  badge: 'Chicago\'s Only Dentist Who Does Your Cleaning Herself',
  headline: 'The Dentist Who Actually Listens',
  subheadline: 'Building trust through personalized care since 2006. North Side Chicago\'s only dentist who does your cleaning herself.',
  cta1: { label: 'Book Your Visit', href: '/contact' },
  cta2: { label: 'Learn About House Calls', href: '/in-home-care' }
}

// What Makes Us Different - 3 Key Differentiators
export const DIFFERENTIATORS = [
  {
    title: 'I See You First, Not a Hygienist',
    description: 'Dr. Joy personally does your cleaning. This isn\'t about speed—it\'s about building a relationship and truly understanding your oral health.',
    icon: 'User'
  },
  {
    title: 'Same-Day Dentistry When You Need It',
    description: 'Find a cavity during your cleaning? I\'ll fix it right then. No second appointment, no waiting, no hassle.',
    icon: 'Calendar'
  },
  {
    title: 'Coming to You',
    description: 'Can\'t come to us? I bring the dental office to your home, assisted living facility, or nursing home. Serving 18 facilities across Chicago.',
    icon: 'Home'
  }
]

// Services - 4 Main Service Cards (not 20+ pages)
export const SERVICES = [
  {
    id: 'invisalign',
    title: 'Adult Invisalign: One Fee, Zero Surprises',
    shortDescription: 'Stop worrying about hidden costs. One flat fee includes all refinements, all retainers, all appointments. See your new smile with our iTero scanner before you commit.',
    icon: 'Smile',
    href: '/services#invisalign',
    features: ['All-inclusive pricing', 'iTero virtual preview', 'All refinements included', '4 sets of retainers']
  },
  {
    id: 'dentures',
    title: 'Denture Expertise',
    shortDescription: 'Your Denture Girl. From new dentures to repairs to relines—if it involves dentures, I\'ve perfected it.',
    icon: 'Heart',
    href: '/services#dentures',
    features: ['Full & partial dentures', 'Same-day repairs', 'Implant-supported options', 'Custom fittings']
  },
  {
    id: 'diagnostics',
    title: 'Advanced Diagnostics',
    shortDescription: 'Not all cavities and gum disease are the same. Oral DNA salivary testing identifies exactly which bacteria we\'re fighting, so we can target treatment precisely.',
    icon: 'Microscope',
    href: '/services#diagnostics',
    features: ['Oral DNA testing', 'Targeted treatment', 'Higher success rates', 'Personalized care']
  },
  {
    id: 'mobile',
    title: 'Mobile & Geriatric Care',
    shortDescription: 'Specialized care for seniors, including dementia patients. House calls, nursing homes, assisted living. Compassionate dentistry where you need it.',
    icon: 'Home',
    href: '/in-home-care',
    features: ['House calls', '18 facilities served', 'Dementia-trained', 'Full services on-site']
  }
]

// Testimonials - Focused on trust, relationships, and unique services
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Margaret Thompson',
    role: 'Patient for 15 years',
    content: 'I\'ve been with Dr. Joy for over 15 years now. She\'s not just my dentist—she\'s someone I trust completely. She takes the time to actually listen, and I\'ve never once felt pressured into any treatment. Finding someone like her is rare.',
    rating: 5,
    treatment: 'Family Dentistry',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Robert Chen',
    role: 'Invisalign Patient, Age 58',
    content: 'At 58, I never thought I\'d straighten my teeth. Dr. Joy showed me exactly what my smile would look like before I committed, and the one-price policy meant no surprises. I love my new smile!',
    rating: 5,
    treatment: 'Adult Invisalign',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Susan Williams',
    role: 'Daughter of House Call Patient',
    content: 'When my mother could no longer travel to dental appointments, Dr. Joy came to her nursing home. The patience and care she showed with my mom\'s dementia was extraordinary. She treated her with such dignity. She\'s a true angel.',
    rating: 5,
    treatment: 'Mobile Dental Care',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 4,
    name: 'James Martinez',
    role: 'Denture Patient',
    content: 'I\'d given up on ever having a natural-looking smile after losing my teeth. Other dentists just pushed implants, but Dr. Joy listened to my situation and created dentures that look and feel amazing. She really is "the denture girl!"',
    rating: 5,
    treatment: 'Dentures',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 5,
    name: 'Patricia O\'Brien',
    role: 'Patient for 12 years',
    content: 'What I love about Dr. Joy is that she actually does my cleanings herself. She knows my mouth better than anyone, and she catches things early because she\'s the one seeing me every time. You can\'t put a price on that continuity of care.',
    rating: 5,
    treatment: 'Preventive Care',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face'
  }
]

// Dr. Joy's Philosophy Section
export const PHILOSOPHY = {
  title: 'The 80/20 Rule: You Talk, I Listen',
  quote: 'I spend 20% of our time talking, and 80% listening to you. Because the best treatment plan starts with understanding what you want, what you\'re worried about, and what matters most to you.',
  description: 'No one questions my treatment plans—not because I\'m pushy, but because we\'ve built trust. You know I have your best interests at heart.',
  author: 'Dr. Joy Poskozim, DDS'
}

// Team Members
export const TEAM_MEMBERS = [
  {
    name: 'Dr. Joy Poskozim, DDS',
    role: 'Dentist & Owner',
    bio: 'Dr. Joy has been transforming smiles and building relationships for over 18 years. She\'s a nationally recognized speaker on geriatric dentistry and passionate about bringing care to those who need it most.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop',
    specialties: ['General Dentistry', 'Geriatric Care', 'Invisalign', 'Dentures']
  },
  {
    name: 'Maria Santos',
    role: 'Office Manager',
    bio: 'Maria has been with our team for over 12 years. She ensures every patient feels welcomed and helps coordinate care, especially for our mobile dental services.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop',
    tenure: '12+ years'
  },
  {
    name: 'Lisa Chen',
    role: 'Dental Assistant',
    bio: 'Lisa\'s gentle approach and attention to detail make every patient comfortable. She\'s been part of our family for 10 years.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=500&fit=crop',
    tenure: '10+ years'
  }
]

// Blog Posts
export const BLOG_POSTS = [
  {
    id: 1,
    slug: 'why-i-do-your-cleaning-myself',
    title: 'Why I Do Your Cleaning Myself (And Why It Matters)',
    excerpt: 'Most dentists hand off cleanings to hygienists. I do them myself. Here\'s why this approach leads to better care and stronger patient relationships.',
    category: 'Patient Care',
    author: 'Dr. Joy Poskozim',
    date: '2024-01-15',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=500&fit=crop',
    featured: true
  },
  {
    id: 2,
    slug: 'real-cost-of-invisalign',
    title: 'The Real Cost of Invisalign: Why One Fee Makes Sense',
    excerpt: 'Tired of getting surprised by extra charges? Learn why transparent, all-inclusive pricing means better results and no stress for you.',
    category: 'Invisalign',
    author: 'Dr. Joy Poskozim',
    date: '2024-01-10',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=500&fit=crop',
    featured: true
  },
  {
    id: 3,
    slug: 'dentures-dont-have-to-be-enemy',
    title: 'Dentures Don\'t Have to Be Your Enemy: A Complete Guide',
    excerpt: 'Not everyone can have implants—and that\'s okay. Modern dentures can give you a beautiful, comfortable smile. Here\'s everything you need to know.',
    category: 'Dentures',
    author: 'Dr. Joy Poskozim',
    date: '2024-01-05',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=500&fit=crop',
    featured: false
  },
  {
    id: 4,
    slug: 'medications-oral-health',
    title: 'What Your Dentist Should Know About Your Medications',
    excerpt: 'Over 500 medications cause dry mouth, and many more affect your oral health. Learn what to discuss with your dentist.',
    category: 'Senior Care',
    author: 'Dr. Joy Poskozim',
    date: '2023-12-28',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop',
    featured: false
  },
  {
    id: 5,
    slug: 'aging-in-place-mobile-dentistry',
    title: 'Aging in Place: How Mobile Dentistry Can Help',
    excerpt: 'Dental care shouldn\'t stop because you can\'t easily travel. Learn how in-home dental visits work and who they\'re right for.',
    category: 'Mobile Dental',
    author: 'Dr. Joy Poskozim',
    date: '2023-12-20',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop',
    featured: false
  },
  {
    id: 6,
    slug: 'oral-dna-test-gum-disease',
    title: 'The Oral DNA Test That Changed How I Treat Gum Disease',
    excerpt: 'When traditional periodontal treatment fails, salivary testing can identify exactly which bacteria are causing the problem—and how to fight them.',
    category: 'Periodontal',
    author: 'Dr. Joy Poskozim',
    date: '2023-12-15',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=500&fit=crop',
    featured: false
  },
  {
    id: 7,
    slug: 'dental-care-alzheimers-patients',
    title: 'Dental Care for Alzheimer\'s Patients: A Caregiver\'s Guide',
    excerpt: 'Caring for a loved one with Alzheimer\'s presents unique challenges, including maintaining their oral health. Learn practical strategies for compassionate care.',
    category: 'Geriatric Care',
    author: 'Dr. Joy Poskozim',
    date: '2023-12-10',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop',
    featured: false
  },
  {
    id: 8,
    slug: 'menopause-oral-health',
    title: 'How Menopause Affects Your Oral Health',
    excerpt: 'Hormonal changes during menopause can significantly impact your dental health. Discover what to watch for and how to protect your smile.',
    category: 'Women\'s Health',
    author: 'Dr. Joy Poskozim',
    date: '2023-12-05',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop',
    featured: false
  }
]

// FAQ Data
export const FAQ_GENERAL = [
  {
    question: 'What makes Dr. Joy\'s practice different from other dental offices?',
    answer: 'Dr. Joy personally does your cleanings—she doesn\'t hand them off to a hygienist. This means she builds a true relationship with you and catches potential issues early because she\'s the one examining you every visit. Her practice also offers mobile dental care for seniors who can\'t easily travel, and her team has been together for over 10 years because they\'re like family.'
  },
  {
    question: 'Do you accept dental insurance?',
    answer: 'Yes! We accept most PPO dental insurance plans. We don\'t accept HMO or Medicaid. Our team will help verify your coverage and explain your benefits before treatment. We also offer flexible payment options and CareCredit for those without insurance.'
  },
  {
    question: 'What are your office hours?',
    answer: 'Monday: 8am-6pm, Tuesday: 8am-6pm, Wednesday: 9am-7pm, Thursday: 12pm-8pm. Friday and Saturday are reserved for house calls and emergencies by appointment only.'
  },
  {
    question: 'How do I schedule an appointment?',
    answer: 'You can call us at (773) 736-7767, use our online booking form, or text us to schedule. For mobile dental visits, please call to discuss your specific needs so we can coordinate properly.'
  },
  {
    question: 'Can you treat emergencies?',
    answer: 'Yes! We handle dental emergencies including severe toothaches, broken teeth, lost fillings, abscesses, and trauma. We\'re available for emergencies on Fridays and Saturdays by appointment. Call (773) 736-7767.'
  }
]

export const FAQ_MOBILE = [
  {
    question: 'What dental services can be done during a home visit?',
    answer: 'I bring everything needed for comprehensive care: cleanings, exams, x-rays, fillings, extractions, denture services (fittings, adjustments, repairs), and fluoride treatments. My portable setup allows full dental capabilities wherever you are.'
  },
  {
    question: 'How does mobile dental care work?',
    answer: 'Simply contact us to schedule. I bring all necessary equipment—portable dental chair, instruments, x-ray equipment, anesthesia supplies—to your home or care facility. The visit takes place in your comfortable environment, and we coordinate follow-up care as needed.'
  },
  {
    question: 'Who is mobile dentistry for?',
    answer: 'Mobile dental care is perfect for homebound seniors, assisted living residents, memory care patients, nursing home residents, post-surgery recovery patients, and anyone who can\'t easily travel to a dental office.'
  },
  {
    question: 'Do you work with long-term care facilities?',
    answer: 'Yes! I currently serve 18 long-term care communities across Chicago, including assisted living facilities, memory care units, and skilled nursing facilities. Facility administrators can contact me to discuss bringing regular dental care to their residents.'
  },
  {
    question: 'How do you handle patients with dementia?',
    answer: 'I\'ve trained extensively in caring for patients with Alzheimer\'s and other dementias. I understand how to communicate effectively, how medications affect oral health, and the importance of gentle, patient-centered care. I speak nationally on this topic.'
  }
]

export const FAQ_INVISALIGN = [
  {
    question: 'Why do you only offer Invisalign to adults?',
    answer: 'I focus on adult patients because they typically have better compliance and are personally invested in the outcome. I don\'t want to fight with non-compliant teenagers and frustrated parents. Adults who choose Invisalign are committed to their treatment, which leads to better results and a more satisfying experience for everyone.'
  },
  {
    question: 'What\'s included in your all-inclusive Invisalign pricing?',
    answer: 'Everything! Your one fee covers: initial consultation and iTero scan, virtual smile preview, all aligner trays, all refinements needed (no extra charge), 4 sets of retainers, and all progress monitoring appointments. No hidden fees, no surprises.'
  },
  {
    question: 'How does the iTero scanner work?',
    answer: 'The iTero scanner creates a precise 3D digital model of your teeth in minutes—no goopy impressions. Best of all, you can see a simulation of what your smile will look like after treatment before you commit to anything.'
  },
  {
    question: 'Am I too old for Invisalign?',
    answer: 'Absolutely not! There\'s no upper age limit for Invisalign. I\'ve successfully treated patients in their 50s, 60s, and beyond. It\'s never too late to love your smile.'
  },
  {
    question: 'How long does Invisalign treatment take?',
    answer: 'Treatment time varies based on your specific needs, typically ranging from 6-18 months. During your consultation, I\'ll show you a 3D simulation of your expected results and give you a personalized timeline.'
  }
]

// Speaking & Education
export const SPEAKING_TOPICS = [
  {
    title: 'Geriatric Dentistry: Serving Our Aging Population',
    description: 'Comprehensive approach to dental care for seniors, including mobility challenges, medication interactions, and building trust with elderly patients.'
  },
  {
    title: 'Understanding Dementia: How to Care for Patients with Alzheimer\'s & Other Dementias',
    description: 'Practical strategies for providing dental care to patients with cognitive decline, including communication techniques and behavioral management.'
  },
  {
    title: 'Medications & Oral Health in Older Adults',
    description: 'How common medications affect oral health, recognizing drug-induced conditions, and coordinating care with other healthcare providers.'
  },
  {
    title: 'Menopause & Oral Health: What Every Dentist Should Know',
    description: 'The impact of hormonal changes on oral health, common presentations, and how to address women\'s concerns during this life transition.'
  },
  {
    title: 'Building a Mobile Dentistry Practice',
    description: 'Practical guidance on starting and growing a mobile dental practice, including equipment, logistics, and serving long-term care facilities.'
  }
]

export const SPEAKING_ENGAGEMENTS = [
  { event: 'Midwinter Dental Meeting', location: 'Chicago', year: '2024' },
  { event: 'Greater New York Dental Meeting', location: 'New York', year: '2023' },
  { event: 'Midwest Dental Conference', location: 'Kansas City', year: 'April 2026' },
  { event: 'American Dental Association Annual Meeting', location: 'Various', year: '2022' }
]

// Awards and Recognition
export const AWARDS = [
  { title: 'Midwinter Meeting Speaker', organization: 'Chicago Dental Society', year: '2024' },
  { title: 'Greater New York Dental Meeting Speaker', organization: 'GNYDM', year: '2023' },
  { title: 'Midwest Dental Conference Presenter', organization: 'MDC', year: '2022' },
  { title: '18+ Years of Service', organization: 'Chicago Community', year: '2024' }
]

// Mobile Service Coverage Areas
export const SERVICE_AREAS = [
  'Chicago North Side',
  'Edgebrook',
  'Sauganash',
  'Lincolnwood',
  'Skokie',
  'Evanston',
  'Morton Grove',
  'Park Ridge',
  'Des Plaines',
  'Niles',
  'Glenview',
  'Wilmette'
]

// In-Home Care Content
export const IN_HOME_CARE = {
  hero: {
    title: 'Bringing Expert Dental Care to Your Doorstep',
    subtitle: 'Comprehensive dental services in the comfort of your home or care facility'
  },
  whoItsFor: [
    'Homebound seniors',
    'Assisted living residents',
    'Memory care patients',
    'Nursing home residents',
    'Post-surgery recovery patients',
    'Anyone who can\'t easily travel to a dental office'
  ],
  whatWeBring: [
    'Portable dental chair',
    'All instruments and tools',
    'Portable x-ray equipment',
    'Anesthesia supplies',
    'Everything for extractions, fillings, denture work, and more'
  ],
  servicesAvailable: [
    'Cleanings & exams',
    'Fillings',
    'Extractions',
    'Denture services (fittings, adjustments, repairs)',
    'Fluoride treatments',
    'Oral health assessments'
  ],
  dementiaExpertise: 'I\'ve trained extensively in caring for patients with Alzheimer\'s and other dementias. I understand how to communicate effectively, how medications affect oral health, and the importance of gentle, patient-centered care.'
}

// Services Page Detailed Content
export const SERVICES_DETAILED = {
  invisalign: {
    title: 'Adult Invisalign: The Transparent Pricing Approach',
    intro: 'Invisalign with complete transparency. One fee covers everything—no surprises, no nickel-and-diming.',
    includes: [
      'Initial consultation and iTero scan',
      'Virtual smile preview (see your results before committing)',
      'All aligner trays',
      'All refinements (no surprise charges)',
      '4 sets of retainers',
      'All follow-up appointments'
    ],
    process: [
      { step: 'Free Consultation', description: 'We scan your teeth with iTero and show you a virtual preview' },
      { step: 'Approve Your Smile', description: 'If you love it, we proceed. If not, we adjust until you do.' },
      { step: 'One Payment', description: 'That\'s it. Everything included.' },
      { step: 'Start Treatment', description: 'Trays arrive, we get started' },
      { step: 'Check-ins', description: 'Regular progress monitoring' },
      { step: 'Refinements If Needed', description: 'Already included' },
      { step: 'Retainers', description: 'All four sets included' }
    ],
    whyOneFee: 'Because I want you focused on your smile, not your wallet. And because I believe in earning trust, not nickel-and-diming.'
  },
  dentures: {
    title: 'Denture Services: Your Denture Girl',
    intro: 'If it involves dentures, I\'ve perfected it.',
    services: [
      'Full dentures',
      'Partial dentures',
      'Implant-supported dentures',
      'Immediate dentures',
      'Denture repairs & relines',
      'Denture adjustments'
    ],
    forPatientsWith: [
      'Waited too long for implants (insufficient bone)',
      'Osteoporosis (brittle bone)',
      'Medical conditions preventing implants',
      'Simply prefer dentures'
    ]
  },
  general: {
    title: 'General & Preventive Dentistry',
    intro: 'Comprehensive care delivered personally.',
    services: [
      'Cleanings (Dr. Joy does these herself)',
      'Full mouth x-rays & exams',
      'Fillings (same-day when possible)',
      'Crowns & bridges',
      'Root canals',
      'Extractions',
      'Fluoride treatments'
    ],
    sameDayNote: 'Found a cavity during your cleaning? I\'ll fix it right then. No second appointment needed.'
  },
  periodontal: {
    title: 'Advanced Periodontal Care',
    intro: 'When gum disease doesn\'t respond to traditional treatment.',
    description: 'I identify exactly which bacteria are causing your gum disease (aerobic vs. anaerobic), then target treatment specifically to those bacteria. This is the future of dentistry: precision medicine for your mouth.',
    treatments: [
      'Oral DNA Salivary Testing',
      'Laser Therapy',
      'Chlorhexidine Treatment'
    ]
  },
  cosmetic: {
    title: 'Cosmetic Dentistry',
    services: [
      'Teeth whitening',
      'Veneers',
      'Smile makeovers'
    ]
  },
  emergency: {
    title: 'Emergency Dentistry',
    intro: 'Dental emergencies don\'t wait for business hours.',
    handles: [
      'Severe toothaches',
      'Broken teeth',
      'Lost fillings/crowns',
      'Abscesses',
      'Trauma'
    ],
    availability: 'Friday/Saturday emergencies: Available by appointment'
  }
}

// About Page Story Content
export const ABOUT_STORY = {
  journey: [
    'I got braces when I was a kid. My parents were teachers with four children, and they saved every penny to give me straight teeth. I saw the value in their sacrifice, and I wanted to give that same gift to others.',
    'When I started practicing, I thought I\'d be an orthodontist. Then I realized something: I didn\'t want to fight with non-compliant teenagers and frustrated parents. I wanted to work with adults who valued their dental health and were invested in their own care.',
    'So I became a general dentist who specializes in adult Invisalign—the best of both worlds.',
    'But the real turning point came when I started my own practice in 2006 (on 6/6/06—yes, really). I learned that the only way to truly care for patients the way I wanted was to be in control. Not because I\'m a control freak, but because I wanted to ensure every patient got the attention, respect, and comprehensive care they deserved.',
    'That\'s why I do your cleaning myself. That\'s why I take full mouth x-rays (how else can I find what needs fixing?). That\'s why I\'ll do same-day dentistry when you need it.',
    'And as my practice grew, I realized there was a huge underserved population: seniors who couldn\'t come to me. So I started bringing dentistry to them—to nursing homes, assisted living facilities, and private homes.',
    'Now I\'m not just a dentist. I speak at national conferences about geriatric dentistry, dementia care, and even menopause\'s impact on oral health. Because education and compassion should extend beyond my practice.'
  ],
  credentials: [
    'DDS, University of Illinois at Chicago',
    'Invisalign Certified Provider',
    'Oral DNA Testing Certified',
    'Specialized Training in Geriatric Dentistry',
    'Dementia Care Specialist'
  ],
  philosophyPoints: [
    'Patients first see ME, not a hygienist',
    '80% listening, 20% talking',
    'Same-day treatment when possible',
    'Full diagnostics every time—no shortcuts'
  ]
}
