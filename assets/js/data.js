/**
 * EGMS EDUTECH Pvt. Ltd. — Central Configurable Site Data & Content Registry
 * -------------------------------------------------------------------------
 * Edit this file to confirm office addresses, add social media handles,
 * connect a backend API endpoint, or populate verified universities &
 * student testimonials without modifying HTML templates.
 */

window.EGMS_DATA = {
  siteConfig: {
    companyName: 'EGMS EDUTECH Pvt. Ltd.',
    brandShort: 'EGMS EDUTECH',
    tagline: 'Overseas Education & MBBS Abroad Consultancy',
    locationLabel: 'Jaipur, Rajasthan',
    canonicalOrigin: 'https://egmsedutech.com',

    // Contact Details
    phonePrimary: '+91 99293 02832',
    phonePrimaryRaw: '+919929302832',
    whatsappNumber: '919929302832',
    phoneAlternate: '+91 95094 40212',
    phoneAlternateRaw: '+919509440212',
    email: 'egmsedu@gmail.com',

    // Office Address Configuration
    // Confirm active branch address & paste verified Google Maps embed URL before production deployment.
    officeAddress: '10, Sukh Vihar, near Gurjar Ki Thadi Underpass / Holiday Inn, Jaipur, Rajasthan 302019',
    alternateOfficeAddress: 'Plot No. 515, Katewa Nagar, New Sanganer Road, Jaipur',
    showAlternateAddressNote: true,
    addressConfirmed: false,
    mapEmbedUrl: '',
    officeHours: 'Monday – Saturday · 10:00 AM to 7:00 PM IST',

    // Optional Backend Form Endpoint (leave empty to use direct WhatsApp submission)
    apiEndpoint: '',

    // Configurable Social Media URLs (leave url empty '' until official handle is verified)
    socials: {
      whatsapp: {
        label: 'WhatsApp',
        url: 'https://wa.me/919929302832'
      },
      instagram: {
        label: 'Instagram',
        url: ''
      },
      facebook: {
        label: 'Facebook',
        url: ''
      },
      linkedin: {
        label: 'LinkedIn',
        url: ''
      },
      youtube: {
        label: 'YouTube',
        url: ''
      }
    }
  },

  destinations: [
    {
      id: 'kazakhstan',
      name: 'Kazakhstan',
      slug: 'destinations/kazakhstan.html',
      region: 'Central Asia',
      image: 'assets/images/dest-kazakhstan.webp',
      imageAlt: 'Contemporary medical university campus and mountain backdrop in Almaty, Kazakhstan',
      shortDesc: 'Modern academic infrastructure, welcoming student communities, and structured medical pathways across major university cities.',
      highlights: [
        'Contemporary campus and laboratory environments',
        'Dedicated support for Indian student orientation and housing',
        'Direct air connectivity from major Indian hubs'
      ],
      configurableInfo: {
        languageNote: 'Program medium details vary by institution and intake; confirm directly during counselling.',
        recognitionNote: 'Students should verify current NMC guidelines and official university credentials prior to admission.',
        feesNote: 'Shared transparently from official university fee schedules during personalized counselling.'
      }
    },
    {
      id: 'kyrgyzstan',
      name: 'Kyrgyzstan',
      slug: 'destinations/kyrgyzstan.html',
      region: 'Central Asia',
      image: 'assets/images/dest-kyrgyzstan.webp',
      imageAlt: 'Neoclassical medical university courtyard in Bishkek, Kyrgyzstan with mountain horizon',
      shortDesc: 'Established academic centers in scenic university cities offering accessible international medical study options.',
      highlights: [
        'Academic campuses centered around vibrant student districts',
        'Structured guidance on hostels, student meals, and city orientation',
        'Step-by-step documentation and student visa preparation'
      ],
      configurableInfo: {
        languageNote: 'Confirm program language structure and clinical rotation details per university.',
        recognitionNote: 'Always cross-verify latest NMC FMGL regulations and university eligibility criteria.',
        feesNote: 'Verified tuition and hostel schedules are discussed individually with families.'
      }
    },
    {
      id: 'armenia',
      name: 'Armenia',
      slug: 'destinations/armenia.html',
      region: 'South Caucasus',
      image: 'assets/images/dest-armenia.webp',
      imageAlt: 'Historic pink tuff stone university architecture in sunlit Yerevan, Armenia',
      shortDesc: 'Rich cultural heritage paired with historic academic institutions and safe, student-friendly urban campuses.',
      highlights: [
        'Culturally rich European-Caucasus academic environment',
        'Calm, walkable student cities with strong public safety',
        'End-to-end assistance from shortlist to arrival support'
      ],
      configurableInfo: {
        languageNote: 'Program language options and academic calendars are reviewed per institution.',
        recognitionNote: 'Verify current NMC circulars and licensing pathways in India or abroad.',
        feesNote: 'Exact official fee details are confirmed per intake during counselling.'
      }
    },
    {
      id: 'tajikistan',
      name: 'Tajikistan',
      slug: 'destinations/tajikistan.html',
      region: 'Central Asia',
      image: 'assets/images/dest-tajikistan.webp',
      imageAlt: 'Landscaped medical university avenue and academic facade in Dushanbe, Tajikistan',
      shortDesc: 'Growing medical education hubs offering focused academic instruction and supportive international student services.',
      highlights: [
        'Structured campus learning with dedicated international student offices',
        'Close geographical proximity and cultural warmth for Indian students',
        'Guided hostel, travel, and documentation planning'
      ],
      configurableInfo: {
        languageNote: 'Verify medium of instruction and clinical training arrangements per university.',
        recognitionNote: 'Review latest NMC eligibility requirements and official university documentation.',
        feesNote: 'Transparent cost planning shared during family counselling sessions.'
      }
    },
    {
      id: 'west-indies',
      name: 'West Indies',
      slug: 'destinations/west-indies.html',
      region: 'Caribbean',
      image: 'assets/images/dest-west-indies.webp',
      imageAlt: 'Coastal contemporary medical university campus with palms in the West Indies',
      shortDesc: 'English-speaking Caribbean academic settings tailored for students exploring global medical education avenues.',
      highlights: [
        'English-speaking environment easing academic and clinical transition',
        'Modern campus facilities in serene coastal island settings',
        'Comprehensive guidance on international admissions and travel readiness'
      ],
      configurableInfo: {
        languageNote: 'English-speaking academic and everyday living environment.',
        recognitionNote: 'Students should verify NMC rules and respective medical licensing pathways.',
        feesNote: 'Detailed official tuition breakdowns provided according to selected campus.'
      }
    }
  ],

  services: [
    {
      id: 'career-counselling',
      title: 'Career Counselling',
      description: 'Personalized guidance based on students\' educational interests and goals.',
      icon: 'compass',
      featured: true
    },
    {
      id: 'university-selection',
      title: 'University Selection',
      description: 'Support in exploring suitable international medical universities.',
      icon: 'building-2',
      featured: false
    },
    {
      id: 'admission-assistance',
      title: 'Admission Assistance',
      description: 'Guidance throughout the application and admission process.',
      icon: 'file-check-2',
      accentDark: true
    },
    {
      id: 'documentation-support',
      title: 'Documentation Support',
      description: 'Assistance with organizing required application documents.',
      icon: 'folder-open',
      featured: false
    },
    {
      id: 'visa-assistance',
      title: 'Visa Assistance',
      description: 'Guidance throughout the student visa application process.',
      icon: 'shield-check',
      tintBlush: true
    },
    {
      id: 'travel-guidance',
      title: 'Travel Guidance',
      description: 'Support with travel planning and departure preparation.',
      icon: 'plane-takeoff',
      featured: false
    },
    {
      id: 'accommodation-food',
      title: 'Accommodation & Food',
      description: 'Guidance regarding accommodation and food arrangements.',
      icon: 'home',
      featured: false
    },
    {
      id: 'student-support',
      title: 'Student Support',
      description: 'Assistance throughout the overseas education journey.',
      icon: 'heart-handshake',
      featured: true
    }
  ],

  admissionSteps: [
    {
      step: '01',
      title: 'Free Counselling',
      icon: 'message-circle',
      summary: 'One-on-one orientation for students and parents to discuss academic profile, career aspirations, and preferred study destinations.'
    },
    {
      step: '02',
      title: 'University Selection',
      icon: 'landmark',
      summary: 'Compare verified destination environments, academic structures, and current regulatory considerations to shortlist suitable universities.'
    },
    {
      step: '03',
      title: 'Application & Documentation',
      icon: 'file-text',
      summary: 'Structured organization and verification of academic transcripts, identity documents, and formal university application submissions.'
    },
    {
      step: '04',
      title: 'Admission Confirmation',
      icon: 'award',
      summary: 'Track institutional review milestones and review official admission correspondence and invitation requirements carefully.'
    },
    {
      step: '05',
      title: 'Visa & Travel Preparation',
      icon: 'plane',
      summary: 'Step-by-step student visa file readiness, pre-departure briefing, travel coordination, and accommodation guidance.'
    },
    {
      step: '06',
      title: 'Begin Your Medical Journey',
      icon: 'graduation-cap',
      summary: 'Smooth onboarding with continuous student support as you settle into campus life and begin your medical studies abroad.'
    }
  ],

  /**
   * VERIFIED UNIVERSITIES REGISTRY
   * ------------------------------
   * Intentionally left empty until verified institutional records are confirmed.
   * Example entry structure:
   * {
   *   id: 'example-med-uni',
   *   name: 'Verified Medical University Name',
   *   country: 'Kazakhstan', // Matches destination name
   *   city: 'Almaty',
   *   program: 'MBBS / MD General Medicine',
   *   image: 'assets/images/dest-kazakhstan.webp',
   *   summary: 'Concise factual overview of the verified program and campus environment.',
   *   highlights: ['Medium of instruction', 'Campus location', 'Academic intake note'],
   *   officialNote: 'Students should confirm latest NMC and university admission eligibility.'
   * }
   */
  universities: [],

  /**
   * VERIFIED STUDENT TESTIMONIALS
   * -----------------------------
   * Section remains hidden automatically while this array is empty.
   * Example entry structure:
   * {
   *   id: 'student-1',
   *   name: 'Verified Student Name',
   *   destination: 'Kazakhstan',
   *   photo: 'assets/images/why-choose-student.webp',
   *   quote: 'Genuine verified feedback from an actual student or parent.',
   *   videoUrl: '' // Optional verified video URL
   * }
   */
  testimonials: [],

  faqs: [
    {
      question: 'How can I apply for MBBS abroad?',
      answer: 'Begin by booking a free counselling session with EGMS Edutech so our team can review your academic background, explain destination options, and help prepare your documents for formal university applications according to official timelines.'
    },
    {
      question: 'Which countries can I explore for medical education?',
      answer: 'Through EGMS Edutech, Indian students can explore medical education opportunities across Kazakhstan, Kyrgyzstan, Armenia, Tajikistan, and the West Indies. Each destination offers distinct academic environments and campus cultures.'
    },
    {
      question: 'What documents are required for admission?',
      answer: 'Core documents typically include 10th and 12th mark sheets, a valid passport, recent passport-size photographs, relevant eligibility scorecards (such as NEET where applicable), and standard medical/identity records. Exact requirements vary by university and intake.'
    },
    {
      question: 'Is NEET required for Indian students pursuing MBBS abroad?',
      answer: 'Under prevailing Indian medical education norms, qualifying NEET is mandatory for Indian citizens intending to study MBBS abroad and later seek medical practice licensure in India. Because regulations can be updated, students must always verify the latest official National Medical Commission (NMC) notifications and relevant university requirements.'
    },
    {
      question: 'Does EGMS Edutech provide visa assistance?',
      answer: 'Yes. We guide students and families through the complete student visa preparation checklist, documentation organization, and pre-departure travel readiness once official university admission correspondence is received.'
    },
    {
      question: 'Can students receive accommodation guidance?',
      answer: 'Yes. We provide structured guidance regarding university hostel options, living arrangements, and food availability so students transition smoothly into international campus life.'
    },
    {
      question: 'How can I book a counselling session?',
      answer: 'You can book a free counselling session by clicking "Book Free Counselling" anywhere on the website, submitting the enquiry form via WhatsApp, calling +91 99293 02832 / +91 95094 40212, or emailing egmsedu@gmail.com.'
    },
    {
      question: 'How can parents contact the consultancy?',
      answer: 'Parents are encouraged to participate in every stage of counselling. You can reach our Jaipur office directly by phone at +91 99293 02832 or +91 95094 40212, message us on WhatsApp, or visit our office by prior appointment.'
    }
  ],

  blogPosts: [
    {
      id: 'guide-to-studying-mbbs-abroad',
      title: "A Student's Guide to Studying MBBS Abroad",
      slug: 'blog/guide-to-studying-mbbs-abroad.html',
      category: 'Study Guide',
      readingTime: '6 min read',
      image: 'assets/images/blog-guide-mbbs.webp',
      imageAlt: 'Medical students taking clinical lecture notes inside a bright university hall',
      excerpt: 'Key academic milestones, cultural readiness, and essential questions Indian students and parents should review before choosing medical education overseas.'
    },
    {
      id: 'how-to-choose-international-medical-university',
      title: 'How to Choose an International Medical University',
      slug: 'blog/how-to-choose-international-medical-university.html',
      category: 'University Selection',
      readingTime: '5 min read',
      image: 'assets/images/blog-choose-university.webp',
      imageAlt: 'Contemporary international medical university campus walkway and library facade',
      excerpt: 'A calm, structured framework for evaluating curriculum medium, clinical exposure, student housing, and official regulatory alignment.'
    },
    {
      id: 'preparing-for-overseas-education-journey',
      title: 'Preparing for Your Overseas Education Journey',
      slug: 'blog/preparing-for-overseas-education-journey.html',
      category: 'Pre-Departure',
      readingTime: '5 min read',
      image: 'assets/images/blog-overseas-prep.webp',
      imageAlt: 'Organized travel folio, stethoscope, and notebook prepared for overseas medical study',
      excerpt: 'From document checklists and climate clothing to student banking and family communication plans before your flight abroad.'
    },
    {
      id: 'understanding-mbbs-admission-process',
      title: 'Understanding the Admission Process',
      slug: 'blog/understanding-mbbs-admission-process.html',
      category: 'Admissions',
      readingTime: '4 min read',
      image: 'assets/images/blog-admission-process.webp',
      imageAlt: 'Indian student and parent reviewing organized academic documents with an advisor',
      excerpt: 'A clear overview of every step from initial academic counselling and document organization through visa preparation and arrival.'
    }
  ]
};
