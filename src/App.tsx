import React, { useState, useEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Plane,
  Globe,
  Award,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  Download,
  MessageCircle,
  Play,
  ArrowRight,
  Building2,
  Compass,
  HeartPulse,
  Waves,
  UserCheck,
  Laptop,
  Calendar,
  FileText,
  Star,
  Info,
  Eye,
  EyeOff,
  Check,
  SlidersHorizontal,
  Plus,
  Minus,
} from 'lucide-react';

type PageId =
  | 'home'
  | 'about'
  | 'courses'
  | 'course-detail'
  | 'apt360'
  | 'thailand'
  | 'internship'
  | 'placements'
  | 'fees'
  | 'testimonials'
  | 'contact';

type ModalType = 'enquiry' | 'scholarship' | 'brochure' | 'callback' | 'video';

interface TestimonialItem {
  id: number;
  name: string;
  initials: string;
  course: string;
  role: string;
  quote: string;
  rating: number;
  videoDuration: string;
  provisional: boolean;
}

interface ModalState {
  open: boolean;
  type: ModalType;
  defaultCourse: string;
  payload: TestimonialItem | null;
}

type NavigateFn = (page: PageId, courseId?: string | null) => void;
type OpenModalFn = (type?: ModalType, defaultCourse?: string, payload?: TestimonialItem | null) => void;

// ============================================================================
// 1. CMS-READY STRUCTURED DATA LAYER
// ============================================================================

const SITE_CONFIG = {
  brandName: 'APT Advantage',
  legalName: 'Applied Professional Training',
  tagline: 'Aviation | Travel | Hospitality',
  heroEyebrow: 'CCU • Park Street, Kolkata • Est. 2010',
  established: '2010',
  city: 'Kolkata',
  address: '53A, Arihant Building, 5th Floor, Mirza Ghalib St, Park Street Area, Kolkata, West Bengal 700016',
  shortAddress: 'Park Street, Kolkata',
  phoneDisplay: '+91 81009 44668',
  phoneHref: 'tel:+918100944668',
  whatsappHref:
    'https://wa.me/918100944668?text=Hello%20APT%20Advantage%2C%20I%20would%20like%20to%20enquire%20about%20your%20diploma%20programmes.',
  email: 'admissions@aptadvantage.com',
  hours: 'Mon – Sat: 10:00 AM – 6:30 PM',
};

const IMAGES = {
  heroMain: 'https://images.unsplash.com/photo-1540339832862-474599807836?auto=format&fit=crop&w=1400&q=80',
  heroSecondary: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=900&q=80',
  dasm: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  datm: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80',
  dcct: 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?auto=format&fit=crop&w=900&q=80',
  dhotm: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
  thailand1: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
  thailand2: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80',
  thailand3: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80',
  internship: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
  campus: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
};

interface HeroSlide {
  id: string;
  tabLabel: string;
  image: string;
  imageAlt: string;
  topNumber: string;
  topLines: [string, string, string];
  scriptTitle: string;
  leadPrefix: string;
  subtitle: string;
  primaryCtaText: string;
  primaryAction: { type: 'modal'; mode: Exclude<ModalType, 'video'>; course?: string } | { type: 'page'; page: PageId };
  secondaryCtaText: string;
  secondaryAction: { type: 'page'; page: PageId } | { type: 'modal'; mode: Exclude<ModalType, 'video'>; course?: string };
  panelGradient: string;
  arcFill: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'aviation-careers',
    tabLabel: '01 • Aviation & Hospitality',
    image: IMAGES.heroMain,
    imageAlt: 'Aspiring cabin crew and aviation professionals at APT Advantage',
    topNumber: '2010',
    topLines: ['PARK STREET', 'KOLKATA', 'SINCE'],
    scriptTitle: 'Fly High!',
    leadPrefix: 'With',
    subtitle: 'APT Advantage — Aviation, Travel & Hospitality Career Training Since 2010',
    primaryCtaText: 'ENROLL — FREE COUNSELLING',
    primaryAction: { type: 'modal', mode: 'enquiry' },
    secondaryCtaText: 'FIND YOUR PERFECT COURSE',
    secondaryAction: { type: 'page', page: 'courses' },
    panelGradient: 'from-[#00597B] via-[#074B6B] to-[#194061]',
    arcFill: '#00597B',
  },
  {
    id: 'apt-360',
    tabLabel: '02 • APT 360 Studio Lab',
    image: IMAGES.dcct,
    imageAlt: 'Cabin crew simulation and practical training at APT Advantage',
    topNumber: '360°',
    topLines: ['PRACTICAL', 'STUDIO LABS', 'APT'],
    scriptTitle: 'Cabin Ready!',
    leadPrefix: 'With',
    subtitle: 'Aircraft Cabin Simulation, GDS Galileo, Aviation First Aid, Swimming & Grooming',
    primaryCtaText: 'BOOK A DEMO SESSION',
    primaryAction: { type: 'modal', mode: 'callback' },
    secondaryCtaText: 'EXPLORE APT 360 MODULES',
    secondaryAction: { type: 'page', page: 'apt360' },
    panelGradient: 'from-[#194061] via-[#0D4C6D] to-[#00597B]',
    arcFill: '#194061',
  },
  {
    id: 'thailand-immersion',
    tabLabel: '03 • Thailand Immersion',
    image: IMAGES.thailand1,
    imageAlt: 'Thailand International Immersion programme for APT Advantage students',
    topNumber: 'GLOBAL',
    topLines: ['THAILAND', 'IMMERSION', 'TRACK'],
    scriptTitle: 'Go Global!',
    leadPrefix: 'With',
    subtitle: 'International Hospitality Exposure & Cultural Learning in Thailand',
    primaryCtaText: 'ENQUIRE FOR THAILAND TRACK',
    primaryAction: { type: 'modal', mode: 'enquiry', course: 'DASM - Diploma in Advanced Service Management' },
    secondaryCtaText: 'VIEW THAILAND PROGRAMME',
    secondaryAction: { type: 'page', page: 'thailand' },
    panelGradient: 'from-[#00597B] via-[#0B4A68] to-[#143554]',
    arcFill: '#00597B',
  },
  {
    id: 'placements-scholarships',
    tabLabel: '04 • Placements & EMIs',
    image: IMAGES.dhotm,
    imageAlt: 'Luxury hospitality and airline placement assistance at APT Advantage',
    topNumber: '100%',
    topLines: ['PLACEMENT', 'ASSISTANCE', 'CELL'],
    scriptTitle: 'Launch Fast!',
    leadPrefix: 'With',
    subtitle: 'Short-Duration Diplomas, Merit Scholarships & Flexible Monthly EMI Plans',
    primaryCtaText: 'CHECK SCHOLARSHIP ELIGIBILITY',
    primaryAction: { type: 'modal', mode: 'scholarship' },
    secondaryCtaText: 'EXPLORE PLACEMENT SUPPORT',
    secondaryAction: { type: 'page', page: 'placements' },
    panelGradient: 'from-[#163A59] via-[#0A4E6F] to-[#00597B]',
    arcFill: '#163A59',
  },
];

const USPS_DATA: Array<{
  id: string;
  num: string;
  badge: string;
  title: string;
  shortDesc: string;
  icon: LucideIcon;
  ctaText: string;
  targetPage: PageId;
  verified: boolean;
}> = [
  {
    id: 'placement',
    num: '01',
    badge: 'Since 2010',
    title: '100% Placement Assistance',
    shortDesc:
      'Dedicated placement cell supporting students from CV building to airline, airport & 5-star hospitality interviews since 2010.',
    icon: Briefcase,
    ctaText: 'Explore Placements',
    targetPage: 'placements',
    verified: true,
  },
  {
    id: 'thailand',
    num: '02',
    badge: 'Global Exposure',
    title: 'Thailand International Immersion',
    shortDesc:
      'Signature international exposure programme combining practical hospitality learning with global cultural immersion.',
    icon: Globe,
    ctaText: 'View Thailand Programme',
    targetPage: 'thailand',
    verified: true,
  },
  {
    id: 'apt360',
    num: '03',
    badge: 'Practical Mastery',
    title: 'APT 360 Practical Skill Modules',
    shortDesc:
      'Hands-on training beyond textbooks: GDS/Galileo, First Aid, Swimming Certification, Grooming & Cabin Simulation.',
    icon: Compass,
    ctaText: 'Explore APT 360',
    targetPage: 'apt360',
    verified: true,
  },
  {
    id: 'affordable',
    num: '04',
    badge: 'Transparent & Accessible',
    title: 'Affordable Fees, Scholarships & EMIs',
    shortDesc:
      'Career-focused education designed for students and parents with transparent fee counselling, merit scholarships & EMIs.',
    icon: Award,
    ctaText: 'Check Scholarship',
    targetPage: 'fees',
    verified: true,
  },
  {
    id: 'diplomas',
    num: '05',
    badge: 'Fast-Track Tracks',
    title: 'Short-Duration, Flexible Diplomas',
    shortDesc: 'Four focused diploma tracks (provisional 7 to 11 months) tailored for Class 12 pass-outs and graduates.',
    icon: Clock,
    ctaText: 'Compare Programmes',
    targetPage: 'courses',
    verified: true,
  },
  {
    id: 'internship',
    num: '06',
    badge: 'Industry Readiness',
    title: 'International Paid Internship',
    shortDesc: 'Structured international workplace exposure opportunities to build global hospitality and service credentials.',
    icon: Plane,
    ctaText: 'Internship Details',
    targetPage: 'internship',
    verified: false,
  },
];

const COURSES_DATA = [
  {
    id: 'dasm',
    code: 'DASM',
    shortTag: 'Flagship All-Rounder',
    title: 'Diploma in Advanced Service Management',
    duration: '11 Months',
    durationProvisional: true,
    category: 'Aviation & Hospitality',
    tagline: 'Comprehensive leadership & service mastery across aviation, luxury hospitality, and global travel.',
    eligibility: 'Class 12 Pass / Graduates (Age 18–26)',
    scheduleNote: 'Flexible weekday & weekend batch options (confirmed during counselling)',
    thailandIncluded: true,
    scholarshipEmi: true,
    image: IMAGES.dasm,
    keyLearning: [
      'Aviation & Cabin Crew Operations',
      'Luxury Hotel & Guest Relations',
      'GDS / Galileo Ticketing & Fares',
      'Thailand International Immersion',
    ],
    careerPathways: [
      'Domestic & International Cabin Crew',
      'Airport Guest Services Executive',
      '5-Star Hotel Front Office & Concierge',
      'International Cruise & Travel Operations',
    ],
    apt360Included: ['GDS / Galileo', 'First Aid', 'Swimming Certification', 'Grooming Studio', 'Cabin Simulation', 'Mock HR Interviews'],
    curriculum: [
      {
        module: 'Module 01',
        title: 'Aviation Industry & In-Flight Service Excellence',
        topics: 'Aircraft familiarisation, passenger safety protocols, service etiquette, and emergency handling.',
      },
      {
        module: 'Module 02',
        title: 'Airport Ground Handling & Terminal Operations',
        topics: 'Check-in procedures, boarding gates, baggage handling, and VIP lounge management.',
      },
      {
        module: 'Module 03',
        title: 'Hospitality & Luxury Guest Management',
        topics: 'Front office operations, F&B service standards, and international guest relations.',
      },
      {
        module: 'Module 04',
        title: 'Global Distribution System (GDS / Galileo)',
        topics: 'Live reservation systems, itinerary building, fare calculation, and e-ticketing.',
      },
      {
        module: 'Module 05',
        title: 'APT 360 Grooming, Communication & Thailand Immersion',
        topics: 'Voice modulation, airline interview readiness, and international cultural exposure.',
      },
    ],
  },
  {
    id: 'datm',
    code: 'DATM',
    shortTag: 'Ground & Ticketing',
    title: 'Diploma in Airport & Travel Management',
    duration: '7 Months',
    durationProvisional: true,
    category: 'Airport & Travel',
    tagline: 'Focused operational training for airport ground staff, travel agencies, and global ticketing careers.',
    eligibility: 'Class 12 Pass / Graduates',
    scheduleNote: 'Structured weekday batches (confirm exact timings with counsellor)',
    thailandIncluded: false,
    scholarshipEmi: true,
    image: IMAGES.datm,
    keyLearning: [
      'Airport Terminal & Ramp Operations',
      'GDS / Galileo Reservation Systems',
      'Travel Agency & Tour Operations',
      'Customer Service & Crisis Handling',
    ],
    careerPathways: [
      'Airport Ground Staff / CSA',
      'Ticketing & Reservation Executive',
      'Tour & Travel Operations Coordinator',
      'Airline Cargo & Security Support',
    ],
    apt360Included: ['GDS / Galileo', 'First Aid', 'Grooming Studio', 'Mock HR Interviews'],
    curriculum: [
      {
        module: 'Module 01',
        title: 'Airport Operations & Passenger Handling',
        topics: 'Check-in counters, DCS basics, boarding procedures, and special assistance handling.',
      },
      {
        module: 'Module 02',
        title: 'GDS / Galileo & Airfare Ticketing',
        topics: 'PNR creation, fare rules, re-issuance, and global airline coding.',
      },
      {
        module: 'Module 03',
        title: 'Tourism Geography & Itinerary Planning',
        topics: 'Domestic & international destinations, visa documentation, and tour packaging.',
      },
      {
        module: 'Module 04',
        title: 'Professional Communication & Interview Prep',
        topics: 'Corporate grooming, airport HR rounds, and customer conflict resolution.',
      },
    ],
  },
  {
    id: 'dcct',
    code: 'DCCT',
    shortTag: 'In-Flight Specialist',
    title: 'Diploma in Cabin Crew Training',
    duration: '9 Months',
    durationProvisional: true,
    category: 'Aviation & Cabin Crew',
    tagline: 'Specialised in-flight training engineered for aspiring domestic and international flight attendants.',
    eligibility: 'Class 12 Pass / Graduates (Airline height & medical norms apply)',
    scheduleNote: 'Intensive practical + simulation schedule (confirm with counsellor)',
    thailandIncluded: true,
    scholarshipEmi: true,
    image: IMAGES.dcct,
    keyLearning: [
      'In-Flight Safety & Emergency Drills',
      'Aircraft Cabin Service Simulation',
      'Swimming & Aviation First Aid',
      'Airline Grooming & Voice Modulation',
    ],
    careerPathways: [
      'Domestic Airline Cabin Crew',
      'International Flight Attendant',
      'Private Jet / Charter Cabin Executive',
      'In-Flight Service Supervisor Trainee',
    ],
    apt360Included: ['First Aid', 'Swimming Certification', 'Grooming Studio', 'Cabin Simulation', 'Mock HR Interviews'],
    curriculum: [
      {
        module: 'Module 01',
        title: 'Cabin Crew Roles, Safety & Emergency Procedures',
        topics: 'Safety demonstrations, evacuation drills, decompression, and regulatory compliance.',
      },
      {
        module: 'Module 02',
        title: 'In-Flight Hospitality & Meal Service',
        topics: 'Galley management, business & economy class service, and VIP passenger care.',
      },
      {
        module: 'Module 03',
        title: 'Aviation First Aid & Swimming Certification',
        topics: 'CPR, in-flight medical emergencies, and water survival confidence.',
      },
      {
        module: 'Module 04',
        title: 'Personal Branding, Styling & Airline Interviews',
        topics: 'Uniform presentation, makeup/grooming standards, group discussions, and PI rounds.',
      },
    ],
  },
  {
    id: 'dhotm',
    code: 'DHOTM',
    shortTag: '5-Star Hospitality',
    title: 'Diploma in Hotel Operation & Travel Management',
    duration: '7 Months',
    durationProvisional: true,
    category: 'Hospitality & Travel',
    tagline: 'Dual-sector diploma preparing you for 5-star hotel operations, resorts, and travel management.',
    eligibility: 'Class 12 Pass / Graduates',
    scheduleNote: 'Practical hospitality & travel batches (confirm with counsellor)',
    thailandIncluded: false,
    scholarshipEmi: true,
    image: IMAGES.dhotm,
    keyLearning: [
      'Front Office & Guest Relations',
      'Food & Beverage Service Standards',
      'Housekeeping & Property Operations',
      'Travel & Tour Desk Management',
    ],
    careerPathways: [
      'Hotel Front Office Executive',
      'Guest Relations Associate',
      'F&B Service & Banquet Coordinator',
      'Resort & Travel Desk Specialist',
    ],
    apt360Included: ['GDS / Galileo', 'First Aid', 'Grooming Studio', 'Mock HR Interviews'],
    curriculum: [
      {
        module: 'Module 01',
        title: 'Hotel Front Office & Reservation Management',
        topics: 'Check-in/out cycles, property management systems, and guest loyalty.',
      },
      {
        module: 'Module 02',
        title: 'Food & Beverage Service Excellence',
        topics: 'Fine dining etiquette, banquet operations, and beverage knowledge.',
      },
      {
        module: 'Module 03',
        title: 'Travel & Hospitality Synergy',
        topics: 'Concierge services, corporate travel desks, and destination hospitality.',
      },
      {
        module: 'Module 04',
        title: 'Grooming, Etiquette & Placement Readiness',
        topics: 'Body language, hospitality interviews, and resume craftsmanship.',
      },
    ],
  },
];

const APT360_MODULES = [
  {
    id: 'gds',
    code: 'LAB 01',
    title: 'GDS / Galileo Ticketing',
    subtitle: 'Global Distribution System Lab',
    icon: Laptop,
    description:
      'Hands-on computerised reservation training on Galileo GDS so students master live airline bookings, PNR creation, fare quotes, and itinerary management.',
    outcomes: [
      'Live PNR & e-ticketing proficiency',
      'IATA airport & airline coding mastery',
      'Ready for travel agency & airline desks',
    ],
    readinessTag: 'Technical Core',
  },
  {
    id: 'firstaid',
    code: 'LAB 02',
    title: 'Aviation First Aid',
    subtitle: 'Emergency Medical Readiness',
    icon: HeartPulse,
    description:
      'Practical first-aid and emergency response training designed for in-flight and airport environments, equipping students to handle passenger health situations calmly.',
    outcomes: ['CPR & basic life support fundamentals', 'In-flight medical incident protocols', 'Certified safety confidence'],
    readinessTag: 'Safety Certified',
  },
  {
    id: 'swimming',
    code: 'LAB 03',
    title: 'Swimming Certification',
    subtitle: 'Water Survival & Confidence',
    icon: Waves,
    description:
      'Essential swimming training and certification for cabin crew aspirants, helping students meet key domestic and international airline water-safety prerequisites.',
    outcomes: ['Structured pool training sessions', 'Water treading & safety confidence', 'Cabin crew recruitment readiness'],
    readinessTag: 'Cabin Crew Must-Have',
  },
  {
    id: 'grooming',
    code: 'LAB 04',
    title: 'Grooming & Styling Studio',
    subtitle: 'Executive Presence & Etiquette',
    icon: Sparkles,
    description:
      'Dedicated personal presentation coaching covering airline-standard attire, skincare, makeup/hair styling, posture, dining etiquette, and confident body language.',
    outcomes: ['Airline & 5-star hotel grooming standards', 'Poise, posture & eye-contact mastery', 'Personal brand transformation'],
    readinessTag: 'Signature Polish',
  },
  {
    id: 'cabin',
    code: 'LAB 05',
    title: 'Aircraft Cabin Simulation',
    subtitle: 'Practical In-Flight Drills',
    icon: Plane,
    description:
      'Simulated cabin service practice where students rehearse passenger boarding, safety announcements, trolley service, and handling difficult scenarios.',
    outcomes: ['Real-world service flow rehearsal', 'PA announcement & voice modulation', 'Teamwork under pressure'],
    readinessTag: 'Hands-On Lab',
  },
  {
    id: 'mockhr',
    code: 'LAB 06',
    title: 'Mock Airline HR Interviews',
    subtitle: 'Recruiter-Style Assessments',
    icon: UserCheck,
    description:
      'Repeated mock group discussions, one-on-one HR interviews, and psychometric readiness sessions led by industry-experienced trainers.',
    outcomes: ['Structured CV & portfolio review', 'Group discussion leadership tactics', 'Eliminates interview anxiety'],
    readinessTag: 'Placement Bridge',
  },
];

const PLACEMENT_STEPS = [
  {
    step: '01',
    title: 'Career Profiling',
    desc: 'One-on-one assessment of your strengths, communication style, and target roles across aviation, airports, travel, and hotels.',
  },
  {
    step: '02',
    title: 'CV & Grooming Prep',
    desc: 'Airline-standard resume crafting, professional portfolio guidance, and grooming checks before you face recruiters.',
  },
  {
    step: '03',
    title: 'Mock HR & GD Rounds',
    desc: 'Simulated airline and hospitality panel interviews, voice & accent refinement, and group discussion practice.',
  },
  {
    step: '04',
    title: 'Recruiter Connects',
    desc: 'Ongoing 100% Placement Assistance connecting eligible graduates with hiring drives and verified industry openings.',
  },
];

const RECRUITER_SLOTS = [
  { name: 'Leading Domestic Airlines', sector: 'Aviation Recruiter Slot' },
  { name: 'International Carriers', sector: 'Global Cabin Crew Slot' },
  { name: 'Airport Ground Handling', sector: 'Terminal Operations Slot' },
  { name: '5-Star Luxury Hotels', sector: 'Hospitality Partner Slot' },
  { name: 'Global Travel & OTAs', sector: 'Travel & GDS Partner Slot' },
  { name: 'Cruise & Lounge Brands', sector: 'Premium Service Slot' },
];

const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 1,
    name: 'Ananya Chatterjee',
    initials: 'AC',
    course: 'DASM',
    role: 'Guest Services Associate (Sample Alumni Outcome)',
    quote:
      'APT Advantage transformed my confidence. The APT 360 grooming studio, mock HR interviews, and the Thailand Immersion exposure gave me a real edge during my interviews.',
    rating: 5,
    videoDuration: '1:45',
    provisional: true,
  },
  {
    id: 2,
    name: 'Rohit Sen',
    initials: 'RS',
    course: 'DATM',
    role: 'Airport Customer Service Executive (Sample Alumni Outcome)',
    quote:
      'Learning live GDS/Galileo ticketing alongside airport terminal procedures made my transition into airport operations smooth. The faculty at Park Street is genuinely supportive.',
    rating: 5,
    videoDuration: '2:10',
    provisional: true,
  },
  {
    id: 3,
    name: 'Priyanka Das',
    initials: 'PD',
    course: 'DCCT',
    role: 'Cabin Crew Aspirant & Graduate (Sample Alumni Outcome)',
    quote:
      'From swimming certification and aviation first aid to daily voice modulation drills, APT prepares you for what airlines actually look for—not just textbook theory.',
    rating: 5,
    videoDuration: '1:55',
    provisional: true,
  },
  {
    id: 4,
    name: 'Subhamoy Roy',
    initials: 'SR',
    course: 'DHOTM',
    role: 'Front Office Executive, Luxury Hospitality (Sample Alumni Outcome)',
    quote:
      'My parents were impressed by the transparent fee counselling and EMI support. Within months of completing my diploma, the placement cell helped me crack my dream hotel role.',
    rating: 5,
    videoDuration: '2:05',
    provisional: true,
  },
];

const FAQS_DATA = [
  {
    topic: 'Course Eligibility',
    q: 'What is the minimum eligibility to join diploma programmes at APT Advantage?',
    a: 'Students who have completed Class 12 (any stream) or are pursuing/have completed graduation can apply. Specific roles such as Cabin Crew may have additional airline-prescribed age, height, and medical fitness criteria, which our career advisors explain during counselling.',
  },
  {
    topic: 'Course Duration',
    q: 'How long are the diploma programmes?',
    a: 'Our short-duration diploma tracks are structured for fast-track career readiness. Provisional durations are: DASM (11 months), DCCT (9 months), DATM (7 months), and DHOTM (7 months). Exact batch schedules and durations are confirmed at the time of admission.',
  },
  {
    topic: 'Placement Assistance',
    q: 'Does APT Advantage provide 100% Placement Assistance?',
    a: 'Yes. Since 2010, APT Advantage has provided dedicated 100% Placement Assistance to eligible students—including CV preparation, grooming checks, mock HR & GD rounds, and interview scheduling with aviation, airport, travel, and hospitality recruiters. Note: Final selection depends on candidate performance and recruiter criteria.',
  },
  {
    topic: 'Career Options',
    q: 'What career options are available after completing a course at APT?',
    a: 'APT is much more than an air hostess institute. Depending on your diploma, you can pursue careers as Domestic/International Cabin Crew, Airport Ground Staff, Reservation & Ticketing Executive (GDS), 5-Star Hotel Front Office & Guest Relations Executive, Tour Operations Coordinator, or Cruise & Lounge Service Specialist.',
  },
  {
    topic: 'Scholarships',
    q: 'Are scholarships available for deserving students?',
    a: 'Yes, APT Advantage offers merit-based and aptitude-based scholarship opportunities to make professional career training accessible. Because scholarship criteria and availability vary by intake, please use our "Check Your Scholarship Eligibility" form for official counselling.',
  },
  {
    topic: 'EMI Facilities',
    q: 'Can course fees be paid in instalments or EMIs?',
    a: 'Yes, we offer flexible EMI and instalment options to support students and parents. Our admission counsellors provide a completely transparent fee breakdown and instalment plan during your campus or phone consultation.',
  },
  {
    topic: 'Thailand Immersion',
    q: 'What is the Thailand International Immersion Programme?',
    a: 'It is APT Advantage’s signature international exposure experience where eligible students (such as those enrolled in DASM and designated tracks) participate in practical global hospitality learning, industry observation, and cultural immersion in Thailand.',
  },
  {
    topic: 'International Paid Internships',
    q: 'How do the International Paid Internship opportunities work?',
    a: 'APT Advantage facilitates international workplace exposure opportunities for eligible candidates. Verified details regarding current destinations, partner industries, eligibility criteria, selection process, duration, stipend, and associated costs are shared directly during official admission counselling.',
  },
  {
    topic: 'Admission Procedure',
    q: 'How can I apply for admission at APT Advantage, Kolkata?',
    a: 'You can start by submitting an enquiry form on this website, calling or WhatsApping us at +91 81009 44668, or visiting our Park Street campus (53A, Arihant Building, 5th Floor, Mirza Ghalib St, Kolkata). Our counsellors will guide you through course selection, scholarship assessment, and enrolment.',
  },
];

const INTERNSHIP_CRITERIA = [
  { label: 'Destination Countries', value: 'Shared upon official verification & current intake availability' },
  { label: 'Partner Industries', value: 'International Hospitality, Resorts, Aviation & Guest Services' },
  { label: 'Eligibility & Selection', value: 'Course performance, communication screening & partner interview' },
  { label: 'Duration & Stipend', value: 'Verified programme-specific terms shared during counselling' },
  { label: 'Associated Costs & Visa', value: 'Transparent breakdown provided prior to application' },
];

// ============================================================================
// 2. AUTHENTIC BRAND IDENTITY & REUSABLE UI PRIMITIVES
// ============================================================================

/**
 * Official APT Advantage Logo (extracted clean PNG from user-provided brand mark)
 * On dark backgrounds, renders inside a clean white architectural badge so
 * the true #194061 navy monolith & #00597B teal APT wordmark stay 100% legible.
 */
const AptLogo = ({ onDark = false, size = 'md' }: { onDark?: boolean; size?: 'sm' | 'md' | 'lg' }) => {
  const heightClass = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-12' : 'h-10 sm:h-11';
  if (onDark) {
    return (
      <div className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-sm border border-white/20 select-none">
        <img
          src="/apt-logo.png"
          alt="APT — Aviation | Travel | Hospitality"
          className={`${heightClass} w-auto object-contain`}
        />
      </div>
    );
  }
  return (
    <div className="inline-flex items-center select-none">
      <img
        src="/apt-logo.png"
        alt="APT — Aviation | Travel | Hospitality"
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
};

/**
 * Custom 3-stripe diagonal wing-streak graphic echoing the official APT logo
 */
const WingStreakAccent = ({ className = 'w-14 h-8', light = false }: { className?: string; light?: boolean }) => (
  <svg viewBox="0 0 80 44" fill="none" className={className} aria-hidden="true">
    <path d="M2 6L62 36" stroke={light ? '#FFFFFF' : '#00597B'} strokeWidth="4" strokeLinecap="round" opacity={light ? 0.35 : 0.9} />
    <path d="M8 16L58 41" stroke={light ? '#7DD3FC' : '#194061'} strokeWidth="3.2" strokeLinecap="round" opacity={light ? 0.55 : 0.85} />
    <path d="M14 26L46 42" stroke={light ? '#FFFFFF' : '#00597B'} strokeWidth="2.5" strokeLinecap="round" opacity={light ? 0.25 : 0.6} />
  </svg>
);

const AuditBadge = ({
  auditMode,
  type = 'verified',
  label,
}: {
  auditMode: boolean;
  type?: 'verified' | 'provisional';
  label?: string;
}) => {
  if (!auditMode) return null;
  const isVerified = type === 'verified';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border align-middle ml-2 ${
        isVerified
          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
          : 'bg-amber-50 text-amber-800 border-amber-300'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'}`} />
      {label || (isVerified ? 'Verified APT Data' : 'Provisional / Editable CMS')}
    </span>
  );
};

const SafeImage = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#194061] to-[#00597B] flex items-center justify-center text-white/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Plane className="w-10 h-10" />
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
};

/**
 * Editorial Section Header (left-aligned or split-friendly, zero cookie-cutter dot pills)
 */
const SectionHeader = ({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'left',
  light = false,
  auditMode = false,
  auditType,
  auditLabel,
}: {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
  auditMode?: boolean;
  auditType?: 'verified' | 'provisional';
  auditLabel?: string;
}) => (
  <div className={`${align === 'center' ? 'max-w-2xl mx-auto text-center' : 'max-w-3xl text-left'} mb-11`}>
    {eyebrow && (
      <div className={`inline-flex items-center gap-2.5 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className={`h-[2px] w-7 ${light ? 'bg-sky-300' : 'bg-[#00597B]'}`} />
        <span
          className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] ${
            light ? 'text-sky-200' : 'text-[#00597B]'
          }`}
        >
          {eyebrow}
        </span>
      </div>
    )}
    <h2
      className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] ${
        light ? 'text-white' : 'text-[#112A42]'
      }`}
    >
      {title}
      {accentWord && (
        <>
          {' '}
          <span className={`font-serif-accent italic font-semibold ${light ? 'text-sky-200' : 'text-[#00597B]'}`}>
            {accentWord}
          </span>
        </>
      )}
      {auditType && <AuditBadge auditMode={auditMode} type={auditType} label={auditLabel} />}
    </h2>
    {subtitle && (
      <p className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${light ? 'text-slate-200' : 'text-slate-600'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

// ============================================================================
// 3. GLOBAL ENQUIRY FORM & MODAL SYSTEM
// ============================================================================

const EnquiryFormCore = ({
  mode = 'enquiry',
  defaultCourse = '',
  onSuccessClose,
  compact = false,
}: {
  mode?: Exclude<ModalType, 'video'>;
  defaultCourse?: string;
  onSuccessClose?: () => void;
  compact?: boolean;
}) => {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    qualification: '',
    course: defaultCourse || '',
    contactTime: 'Afternoon (12 PM – 4 PM)',
    consent: true,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultCourse) {
      setForm((prev) => ({ ...prev, course: defaultCourse }));
    }
  }, [defaultCourse]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, '').slice(-10))) {
      e.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (mode !== 'callback' && (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.qualification) e.qualification = 'Please select your highest qualification.';
    if (!form.course) e.course = 'Please select a preferred course.';
    if (!form.consent) e.consent = 'Please provide consent so our counsellors can contact you.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold text-[#194061]">
          {mode === 'brochure'
            ? 'Brochure Request Recorded (Prototype)'
            : mode === 'scholarship'
            ? 'Scholarship Assessment Request Recorded'
            : 'Enquiry Received (Prototype Demo)'}
        </h4>
        <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
          Thank you, <span className="font-semibold text-[#194061]">{form.name}</span>. Your interest in{' '}
          <span className="font-semibold text-[#00597B]">{form.course}</span> has been validated in this frontend prototype.
        </p>

        {mode === 'brochure' && (
          <div className="mt-4 p-4 rounded-xl bg-white border border-[#00597B]/30 text-left">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00597B]">Prototype Brochure Preview</p>
                <p className="text-sm font-bold text-[#194061]">APT Advantage 2026 Diploma Prospectus (PDF)</p>
                <p className="text-xs text-slate-600">Includes DASM, DATM, DCCT, DHOTM & APT 360 Overview</p>
              </div>
              <FileText className="w-8 h-8 text-[#00597B] shrink-0" />
            </div>
          </div>
        )}

        <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left flex gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <span>
            <strong>Prototype Notice:</strong> No live CRM submission or payment has been processed. For immediate official
            counselling, call{' '}
            <a href={SITE_CONFIG.phoneHref} className="underline font-semibold">
              {SITE_CONFIG.phoneDisplay}
            </a>{' '}
            or connect on WhatsApp.
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              if (onSuccessClose) onSuccessClose();
            }}
            className="px-4 py-2.5 rounded-xl bg-[#194061] text-white text-sm font-semibold hover:bg-[#112A42] transition"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
            Student Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Riya Sen"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
          />
          {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
            Mobile Number (WhatsApp) *
          </label>
          <input
            type="tel"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
          />
          {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
        </div>

        {mode !== 'callback' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
            Highest Qualification *
          </label>
          <select
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
          >
            <option value="">Select qualification</option>
            <option value="Appearing Class 12">Appearing Class 12</option>
            <option value="Class 12 Passed">Class 12 Passed</option>
            <option value="Pursuing Graduation">Pursuing Graduation</option>
            <option value="Graduate / Postgraduate">Graduate / Postgraduate</option>
          </select>
          {errors.qualification && <p className="text-xs text-rose-600 mt-1">{errors.qualification}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
            Preferred Course *
          </label>
          <select
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
          >
            <option value="">Select diploma programme</option>
            <option value="DASM - Diploma in Advanced Service Management">DASM – Advanced Service Management</option>
            <option value="DATM - Diploma in Airport & Travel Management">DATM – Airport & Travel Management</option>
            <option value="DCCT - Diploma in Cabin Crew Training">DCCT – Cabin Crew Training</option>
            <option value="DHOTM - Diploma in Hotel Operation & Travel Management">DHOTM – Hotel Operation & Travel</option>
            <option value="Need Career Counselling">Not sure yet – Need Career Guidance</option>
          </select>
          {errors.course && <p className="text-xs text-rose-600 mt-1">{errors.course}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#194061] mb-1.5">
            Preferred Contact Time
          </label>
          <select
            value={form.contactTime}
            onChange={(e) => setForm({ ...form, contactTime: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00597B] focus:border-[#00597B]"
          >
            <option value="Morning (10 AM – 12 PM)">Morning (10 AM – 12 PM)</option>
            <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
            <option value="Evening (4 PM – 6:30 PM)">Evening (4 PM – 6:30 PM)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-1 rounded border-slate-300 text-[#00597B] focus:ring-[#00597B]"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            I authorise APT Advantage (Applied Professional Training), Kolkata to contact me via phone, SMS, WhatsApp, or
            email regarding courses, scholarships, and admissions.
          </span>
        </label>
        {errors.consent && <p className="text-xs text-rose-600 mt-1">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white font-bold text-sm shadow-md shadow-[#00597B]/20 transition flex items-center justify-center gap-2 cursor-pointer"
      >
        {mode === 'scholarship' && 'Check My Scholarship Eligibility'}
        {mode === 'brochure' && 'Unlock Course Brochure'}
        {mode === 'callback' && 'Request Career Advisor Callback'}
        {mode === 'enquiry' && 'Submit Admission Enquiry'}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

const GlobalModalManager = ({ modalState, onClose }: { modalState: ModalState; onClose: () => void }) => {
  useEffect(() => {
    if (!modalState.open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState.open, onClose]);

  if (!modalState.open) return null;

  const titles: Record<Exclude<ModalType, 'video'>, { eyebrow: string; title: string; subtitle: string }> = {
    enquiry: {
      eyebrow: 'Admissions Open • Kolkata',
      title: 'Enquire About APT Diploma Programmes',
      subtitle: 'Get complete details on course curriculum, schedules, and 100% Placement Assistance.',
    },
    scholarship: {
      eyebrow: 'Affordable Education',
      title: 'Check Your Scholarship Eligibility',
      subtitle: 'Speak with our counsellors to understand merit scholarship criteria and flexible EMI options.',
    },
    brochure: {
      eyebrow: 'Official Prospectus',
      title: 'Download Course Brochure',
      subtitle: 'Enter your details below to preview the APT Advantage diploma syllabus and APT 360 guide.',
    },
    callback: {
      eyebrow: 'Free Career Counselling',
      title: 'Talk to a Career Advisor',
      subtitle: 'Unsure which aviation, travel, or hospitality diploma fits you best? Request a callback.',
    },
  };

  if (modalState.type === 'video') {
    const t = modalState.payload;
    return (
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E253A]/80 backdrop-blur-sm"
      >
        <div className="relative w-full max-w-2xl rounded-2xl bg-[#194061] border border-white/15 overflow-hidden shadow-2xl">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="aspect-video bg-gradient-to-br from-[#194061] to-[#00597B] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-white/15 border border-white/40 flex items-center justify-center text-white mb-4">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </div>
            <span className="font-mono-code text-xs uppercase tracking-widest text-sky-200 font-semibold">
              Video Testimonial Preview (Prototype Placeholder)
            </span>
            <h3 className="text-2xl font-bold text-white mt-2">{t?.name}</h3>
            <p className="text-sm text-sky-100 mt-1">
              {t?.role} • {t?.course}
            </p>
            <p className="mt-4 text-sm text-slate-100 max-w-md italic">"{t?.quote}"</p>
            <p className="mt-6 text-xs text-sky-200/80">
              Verified student video embed will be connected here via YouTube / Vimeo CMS field.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const meta = titles[modalState.type] || titles.enquiry;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E253A]/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="bg-[#194061] px-6 py-5 text-white flex items-start justify-between gap-4 relative overflow-hidden">
          <div className="relative z-10">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-200">
              {meta.eyebrow}
            </span>
            <h3 className="text-xl font-bold mt-1">{meta.title}</h3>
            <p className="text-xs text-slate-200 mt-1">{meta.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="relative z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">
          <EnquiryFormCore mode={modalState.type} defaultCourse={modalState.defaultCourse} onSuccessClose={onClose} />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. LAYOUT COMPONENTS (TOP UTILITY BAR, HEADER, FOOTER, MOBILE BAR)
// ============================================================================

const TopUtilityBar = ({
  auditMode,
  setAuditMode,
}: {
  auditMode: boolean;
  setAuditMode: React.Dispatch<React.SetStateAction<boolean>>;
}) => (
  <div className="bg-[#194061] text-slate-200 text-xs border-b border-[#0E253A]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <MapPin className="w-3.5 h-3.5 text-sky-300" />
          Park Street, Kolkata <span className="text-white/30">|</span> Est. 2010
        </span>
        <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
          <Clock className="w-3.5 h-3.5 text-sky-300" />
          {SITE_CONFIG.hours}
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white transition font-semibold">
          <Phone className="w-3.5 h-3.5 text-sky-300" />
          {SITE_CONFIG.phoneDisplay}
        </a>
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition font-medium"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setAuditMode(!auditMode)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-medium border transition cursor-pointer ${
            auditMode
              ? 'bg-amber-300 text-[#112A42] border-amber-200 font-semibold'
              : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
          }`}
          title="Toggle Verified APT Data vs. Provisional CMS Content indicators"
        >
          {auditMode ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          <span>Audit: {auditMode ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </div>
  </div>
);

const Header = ({
  currentPage,
  navigate,
  openModal,
}: {
  currentPage: PageId;
  navigate: NavigateFn;
  openModal: OpenModalFn;
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'courses' | 'global' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isGlobalActive = currentPage === 'thailand' || currentPage === 'internship';
  const isCourseActive = currentPage === 'courses' || currentPage === 'course-detail';

  const linkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-[13px] font-semibold transition whitespace-nowrap cursor-pointer ${
      active ? 'text-[#00597B] bg-[#E8F3F7]' : 'text-slate-700 hover:text-[#194061] hover:bg-slate-100/80'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 gap-4">
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              navigate('home');
            }}
            className="text-left focus:outline-none shrink-0 cursor-pointer"
          >
            <AptLogo />
          </button>

          {/* Clean, non-crowded Desktop Navigation (visible lg+) */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main Navigation" ref={navRef}>
            <button type="button" onClick={() => navigate('home')} className={linkClass(currentPage === 'home')}>
              Home
            </button>
            <button type="button" onClick={() => navigate('about')} className={linkClass(currentPage === 'about')}>
              About
            </button>

            {/* Courses Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'courses' ? null : 'courses')}
                className={`${linkClass(isCourseActive)} inline-flex items-center gap-1`}
              >
                Courses
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'courses' ? 'rotate-180' : ''}`} />
              </button>
              {openMenu === 'courses' && (
                <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-white shadow-xl border border-slate-200 p-2 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigate('courses');
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#E8F3F7] flex items-center justify-between transition cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#194061]">View All Diploma Programmes</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00597B]" />
                  </button>
                  <div className="my-1.5 border-t border-slate-100" />
                  {COURSES_DATA.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        navigate('course-detail', c.id);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 transition block cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-xs font-bold text-[#00597B]">{c.code}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E8F3F7] text-[#194061]">
                          {c.duration}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 truncate mt-0.5">{c.title}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button type="button" onClick={() => navigate('apt360')} className={linkClass(currentPage === 'apt360')}>
              APT 360
            </button>

            {/* Global Exposure Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'global' ? null : 'global')}
                className={`${linkClass(isGlobalActive)} inline-flex items-center gap-1`}
              >
                Global Exposure
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'global' ? 'rotate-180' : ''}`} />
              </button>
              {openMenu === 'global' && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white shadow-xl border border-slate-200 p-2 z-50 space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigate('thailand');
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#E8F3F7] transition cursor-pointer block"
                  >
                    <div className="text-xs font-bold text-[#194061]">Thailand Immersion Programme</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">International hospitality & cultural learning</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigate('internship');
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#E8F3F7] transition cursor-pointer block"
                  >
                    <div className="text-xs font-bold text-[#194061]">International Paid Internship</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Global workplace exposure framework</div>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('placements')}
              className={linkClass(currentPage === 'placements')}
            >
              Placements
            </button>
            <button type="button" onClick={() => navigate('fees')} className={linkClass(currentPage === 'fees')}>
              Fees & EMIs
            </button>
            <button
              type="button"
              onClick={() => navigate('testimonials')}
              className={linkClass(currentPage === 'testimonials')}
            >
              Stories
            </button>
            <button type="button" onClick={() => navigate('contact')} className={linkClass(currentPage === 'contact')}>
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white font-bold text-xs tracking-wide shadow-sm transition cursor-pointer"
            >
              Enquire Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-[#194061] hover:bg-slate-50 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {([
              ['home', 'Home'],
              ['about', 'About APT'],
              ['courses', 'Diploma Programmes'],
              ['apt360', 'APT 360 Practical Lab'],
              ['thailand', 'Thailand Immersion'],
              ['internship', 'International Paid Internship'],
              ['placements', '100% Placement Assistance'],
              ['fees', 'Fees, Scholarships & EMIs'],
              ['testimonials', 'Student Stories'],
              ['contact', 'Contact Campus'],
            ] as Array<[PageId, string]>).map(([id, label]) => (
              <div key={id}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(id);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between ${
                    currentPage === id ? 'bg-[#194061] text-white' : 'text-[#194061] hover:bg-slate-50'
                  }`}
                >
                  {label}
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
                {id === 'courses' && (
                  <div className="pl-4 mt-1 space-y-1">
                    {COURSES_DATA.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          navigate('course-detail', c.id);
                          setMobileOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-50 hover:text-[#194061]"
                      >
                        <span className="font-mono-code font-bold text-[#00597B]">{c.code}</span> – {c.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal('enquiry');
                }}
                className="w-full py-3 rounded-xl bg-[#00597B] text-white font-bold text-sm"
              >
                ENQUIRE NOW
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = ({
  navigate,
  openModal,
  auditMode,
}: {
  navigate: NavigateFn;
  openModal: OpenModalFn;
  auditMode: boolean;
}) => (
  <footer className="bg-[#0F2840] text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-[#194061]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        <div>
          <AptLogo onDark size="sm" />
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Your Gateway to Global Careers in Aviation, Travel &amp; Hospitality. Empowering students in Kolkata and Eastern India
            since {SITE_CONFIG.established}.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-4 py-2 rounded-lg bg-[#00597B] hover:bg-[#0A6E94] text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Apply Now
            </button>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs font-mono-code uppercase tracking-wider mb-4">Diploma Programmes</h4>
          <ul className="space-y-2.5 text-sm">
            {COURSES_DATA.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => navigate('course-detail', c.id)}
                  className="hover:text-sky-200 transition text-left cursor-pointer"
                >
                  <span className="font-mono-code text-sky-300 font-semibold">{c.code}</span> – {c.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs font-mono-code uppercase tracking-wider mb-4">Explore APT</h4>
          <ul className="space-y-2.5 text-sm">
            {([
              ['about', 'About APT Advantage'],
              ['apt360', 'APT 360 Practical Training'],
              ['thailand', 'Thailand Immersion Programme'],
              ['internship', 'International Paid Internship'],
              ['placements', '100% Placement Assistance'],
              ['fees', 'Fees, Scholarships & EMIs'],
              ['testimonials', 'Student Testimonials'],
            ] as Array<[PageId, string]>).map(([id, label]) => (
              <li key={id}>
                <button type="button" onClick={() => navigate(id)} className="hover:text-sky-200 transition cursor-pointer">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs font-mono-code uppercase tracking-wider mb-4">
            Kolkata Campus
            <AuditBadge auditMode={auditMode} type="verified" label="Verified" />
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-1" />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-300 shrink-0" />
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition font-medium">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-sky-300 shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition">
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-sky-300 shrink-0" />
              <span>{SITE_CONFIG.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>
          © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.legalName}), Kolkata. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span>100% Placement Assistance (Terms Apply)</span>
          <span>•</span>
          <button type="button" onClick={() => navigate('contact')} className="hover:text-white cursor-pointer">
            Privacy &amp; Admissions Policy
          </button>
        </div>
      </div>
    </div>
  </footer>
);

const StickyMobileBar = ({ openModal }: { openModal: OpenModalFn }) => (
  <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(25,64,97,0.12)] px-3 py-2">
    <div className="grid grid-cols-3 gap-2">
      <a
        href={SITE_CONFIG.phoneHref}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-[#194061] text-xs font-bold"
      >
        <Phone className="w-4 h-4 text-[#00597B]" />
        Call
      </a>
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold"
      >
        <MessageCircle className="w-4 h-4 text-emerald-600" />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => openModal('enquiry')}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#00597B] text-white text-xs font-bold"
      >
        Enquire
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

// ============================================================================
// 5. APT 360 STUDIO EXPLORER
// ============================================================================

const Apt360Explorer = ({ auditMode, openModal }: { auditMode: boolean; openModal: OpenModalFn }) => {
  const [activeId, setActiveId] = useState(APT360_MODULES[0].id);
  const active = APT360_MODULES.find((m) => m.id === activeId) || APT360_MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-2.5">
        {APT360_MODULES.map((mod) => {
          const Icon = mod.icon;
          const isSelected = mod.id === activeId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveId(mod.id)}
              className={`w-full text-left px-4 py-3.5 rounded-2xl border transition flex items-center gap-4 cursor-pointer ${
                isSelected
                  ? 'bg-[#194061] text-white border-[#194061] shadow-lg shadow-[#194061]/15'
                  : 'bg-white text-[#112A42] border-slate-200 hover:border-[#00597B]/50 hover:bg-[#F5F9FB]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-[#00597B] text-white' : 'bg-[#E8F3F7] text-[#00597B]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-mono-code text-[10px] font-semibold ${isSelected ? 'text-sky-200' : 'text-[#00597B]'}`}>
                    {mod.code}
                  </span>
                </div>
                <div className="font-bold text-sm truncate">{mod.title}</div>
                <div className={`text-xs truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>{mod.subtitle}</div>
              </div>
              <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-sky-200' : 'text-slate-400'}`} />
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-[#FAF9F6] border-b border-slate-200 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-md bg-[#194061] text-white">
              {active.code}
            </span>
            <span className="text-xs font-semibold text-[#00597B]">{active.readinessTag}</span>
          </div>
          <AuditBadge auditMode={auditMode} type="verified" label="Verified APT 360 Module" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#E8F3F7] text-[#00597B] flex items-center justify-center border border-[#00597B]/15">
              <ActiveIcon className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-[#112A42]">{active.title}</h3>
              <p className="text-sm text-slate-500">{active.subtitle}</p>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed">{active.description}</p>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <h4 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#194061] mb-3">
              Practical Career Outcomes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {active.outcomes.map((out, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00597B] shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-800">{out}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-5 rounded-2xl bg-[#194061] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
            <div className="relative z-10">
              <div className="font-mono-code text-[11px] text-sky-200 font-semibold uppercase tracking-wider">
                4-Stage Training Progression
              </div>
              <div className="text-sm text-slate-100 mt-1">
                Classroom Foundation → Studio Lab Drills → Industry Certification → Recruiter Ready
              </div>
            </div>
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="relative z-10 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-[#194061] text-xs font-bold shrink-0 transition cursor-pointer"
            >
              Book a Demo Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. BESPOKE EDITORIAL HOMEPAGE
// ============================================================================

const HomePage = ({
  navigate,
  openModal,
  auditMode,
}: {
  navigate: NavigateFn;
  openModal: OpenModalFn;
  auditMode: boolean;
}) => {
  const [showCompare, setShowCompare] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => setSlideIdx((i) => (i === 0 ? HERO_SLIDES.length - 1 : i - 1));
  const nextSlide = () => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);

  const prevTestimonial = () => setTestimonialIdx((i) => (i === 0 ? TESTIMONIALS_DATA.length - 1 : i - 1));
  const nextTestimonial = () => setTestimonialIdx((i) => (i === TESTIMONIALS_DATA.length - 1 ? 0 : i + 1));

  const currentSlide = HERO_SLIDES[slideIdx] || HERO_SLIDES[0];

  const handleHeroAction = (
    action: HeroSlide['primaryAction'] | HeroSlide['secondaryAction']
  ) => {
    if (action.type === 'modal') {
      openModal(action.mode, action.course || '');
    } else {
      navigate(action.page);
    }
  };

  return (
    <div>
      {/* SECTION 1: CURVED SPLIT HERO SLIDER (INSPIRED BY REFERENCE, 100% APT BRAND) */}
      <section
        className="relative bg-white border-b border-slate-200 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="APT Advantage Highlights"
      >
        <div className="relative w-full min-h-[540px] lg:min-h-[580px] flex flex-col md:flex-row">
          {/* LEFT PHOTO PANEL */}
          <div className="relative w-full md:w-[48%] lg:w-[47%] h-[300px] sm:h-[360px] md:h-auto overflow-hidden bg-slate-100">
            {HERO_SLIDES.map((s, idx) => (
              <div
                key={s.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === slideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <SafeImage
                  src={s.image}
                  alt={s.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle bright daylight sheen so bottom-left badge & photo feel crisp */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-white/15 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-black/10" />
              </div>
            ))}

            {/* Top-left crisp Campus Tag Pill */}
            <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-br-2xl rounded-tl-xl bg-white/95 backdrop-blur-xs shadow-md border border-slate-200/80">
              <span className="w-2 h-2 rounded-full bg-[#00597B]" />
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#194061]">
                Park Street • Kolkata
              </span>
            </div>

            {/* Bottom-left Sculpted Years of Excellence Badge (echoing reference badge in APT Navy & Teal) */}
            <div className="hidden sm:flex absolute bottom-6 left-6 z-20 items-center gap-3 bg-white/92 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-slate-200/90">
              <div className="leading-none">
                <div className="text-3xl font-black tracking-tight text-[#194061]">
                  15<span className="text-[#00597B]">+</span>
                </div>
                <svg viewBox="0 0 64 10" className="w-12 h-2.5 mt-0.5" fill="none" aria-hidden="true">
                  <path d="M2 7C18 1 42 1 62 6" stroke="#00597B" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="border-l border-slate-300 pl-3 leading-tight">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#194061]">Years of</div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#00597B]">Excellence</div>
                <div className="font-mono-code text-[9px] text-slate-500 mt-0.5">EST. 2010</div>
              </div>
            </div>

            {/* Mobile bottom concave wave into colored panel */}
            <svg
              viewBox="0 0 1440 90"
              preserveAspectRatio="none"
              className="md:hidden absolute -bottom-px inset-x-0 w-full h-10 z-20 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0,40 C420,95 1020,0 1440,55 L1440,90 L0,90 Z"
                fill={currentSlide.arcFill}
              />
            </svg>
          </div>

          {/* RIGHT CURVED BRAND PANEL (APT TEAL & DEEP NAVY GRADIENT) */}
          <div
            className={`relative w-full md:w-[52%] lg:w-[53%] bg-gradient-to-br ${currentSlide.panelGradient} text-white flex flex-col justify-center px-6 sm:px-10 md:pl-14 lg:pl-20 md:pr-14 py-12 md:py-14 transition-colors duration-700`}
          >
            {/* Desktop Sweeping Concave Left Curve Overlay (Exact Reference Geometry) */}
            <svg
              viewBox="0 0 140 600"
              preserveAspectRatio="none"
              className="hidden md:block absolute top-0 -left-[96px] lg:-left-[116px] w-[98px] lg:w-[118px] h-full z-20 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M140,0 L42,0 C110,185 110,415 2,600 L140,600 Z"
                fill={currentSlide.arcFill}
              />
            </svg>

            {/* Subtle APT 3-stripe diagonal texture inside right panel */}
            <div className="absolute inset-0 apt-wing-pattern pointer-events-none opacity-65" />

            {/* Top-Right Brand Stat Lockup (matching reference top-right lockup with verified APT facts) */}
            <div className="relative z-20 flex justify-end mb-6 md:mb-4">
              <div className="inline-flex items-center gap-2.5 text-right border-b border-white/20 pb-2">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200 leading-tight text-right">
                  <div>{currentSlide.topLines[2]}</div>
                  <div>{currentSlide.topLines[0]}</div>
                  <div>{currentSlide.topLines[1]}</div>
                </div>
                <div className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-none">
                  {currentSlide.topNumber}
                </div>
              </div>
            </div>

            {/* Centerpiece Brush-Script Headline + Stacked Double Pill CTAs */}
            <div className="relative z-20 max-w-lg mx-auto md:mx-0 text-center flex-1 flex flex-col justify-center py-2">
              <h1
                key={currentSlide.id}
                className="font-script-hero text-5xl sm:text-6xl lg:text-[68px] text-white leading-none drop-shadow-sm"
              >
                {currentSlide.scriptTitle}
              </h1>

              <div className="mt-4">
                <div className="text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-sky-200">
                  {currentSlide.leadPrefix}
                </div>
                <p className="mt-1.5 text-lg sm:text-xl font-bold text-white leading-snug max-w-md mx-auto">
                  {currentSlide.subtitle}
                </p>
              </div>

              <div className="mt-7 flex flex-col items-center gap-3 w-full max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={() => handleHeroAction(currentSlide.primaryAction)}
                  className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-sky-50 text-[#194061] font-extrabold text-xs sm:text-[13px] tracking-wider shadow-lg transition cursor-pointer"
                >
                  {currentSlide.primaryCtaText}
                </button>
                <button
                  type="button"
                  onClick={() => handleHeroAction(currentSlide.secondaryAction)}
                  className="w-full py-3 px-6 rounded-full bg-transparent hover:bg-white/15 border-2 border-white/85 text-white font-bold text-xs sm:text-[13px] tracking-wider transition cursor-pointer"
                >
                  {currentSlide.secondaryCtaText}
                </button>
              </div>
            </div>

            {/* Bottom Slider Indicator Dots & Slide Counter */}
            <div className="relative z-20 mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${s.tabLabel}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono-code text-[11px] font-semibold text-sky-100">
                {currentSlide.tabLabel}
              </span>
            </div>
          </div>

          {/* Left / Right Slider Arrow Buttons */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#194061] shadow-md flex items-center justify-center transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 text-white backdrop-blur-xs border border-white/30 shadow-md flex items-center justify-center transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Premium 6-Pillar Aviation Showcase Band directly below the Slider */}
        <div className="relative bg-[#0F2840] border-t-2 border-[#00597B] overflow-hidden">
          <div className="absolute inset-0 apt-wing-pattern pointer-events-none opacity-45" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {[
              {
                icon: Briefcase,
                stat: '100%',
                label: 'Placement Assistance',
                sub: 'Dedicated Cell • Est. 2010',
                page: 'placements' as PageId,
              },
              {
                icon: Globe,
                stat: 'GLOBAL',
                label: 'Thailand Immersion',
                sub: 'International Exposure',
                page: 'thailand' as PageId,
              },
              {
                icon: Compass,
                stat: '360°',
                label: 'APT 360 Practical Lab',
                sub: '6 Hands-On Studios',
                page: 'apt360' as PageId,
              },
              {
                icon: Award,
                stat: 'EMIs',
                label: 'Scholarships & Fees',
                sub: 'Merit & Parent-Friendly',
                page: 'fees' as PageId,
              },
              {
                icon: Clock,
                stat: '7–11 MO',
                label: 'Fast-Track Diplomas',
                sub: '4 Job-Ready Tracks',
                page: 'courses' as PageId,
              },
              {
                icon: Plane,
                stat: 'PAID',
                label: 'Intl. Internships',
                sub: 'Global Work Credentials',
                page: 'internship' as PageId,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => navigate(item.page)}
                  className="group relative overflow-hidden text-left rounded-2xl bg-white/[0.06] hover:bg-[#00597B] border border-white/15 hover:border-sky-300 p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] shadow-sm hover:shadow-[0_16px_32px_-8px_rgba(0,150,200,0.45)] flex flex-col justify-between cursor-pointer"
                >
                  {/* Animated top accent line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sky-300 via-white to-sky-300 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  {/* Diagonal sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-0 group-hover:translate-x-[350%] transition-transform duration-700 ease-out"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00597B] to-[#194061] group-hover:from-white group-hover:to-sky-50 border border-sky-300/25 group-hover:border-white text-white group-hover:text-[#00597B] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono-code text-[10px] font-bold tracking-wider text-sky-200 group-hover:text-white bg-[#00597B]/50 group-hover:bg-white/20 border border-sky-300/25 group-hover:border-white/50 px-2 py-0.5 rounded-md transition-colors duration-300">
                      {item.stat}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="text-[13px] font-extrabold text-white leading-snug transition-colors duration-200">
                      {item.label}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-1 text-[11px] text-slate-300 group-hover:text-sky-100 transition-colors duration-200">
                      <span className="truncate">{item.sub}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-sky-300 group-hover:text-white shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY APT ADVANTAGE? (ASYMMETRIC EDITORIAL BENTO — NO REPEATED ICON BOXES) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="The APT Difference"
              title="Why Choose APT Over"
              accentWord="Conventional Institutes?"
              subtitle="More than an air hostess institute—combining practical APT 360 studio training, international exposure, transparent affordability, and dedicated career guidance."
              auditMode={auditMode}
              auditType="verified"
              auditLabel="6 Core Pillars"
            />
            <div className="lg:mb-11 shrink-0">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00597B] hover:text-[#194061] border-b-2 border-[#00597B]/30 pb-1 transition cursor-pointer"
              >
                Read Our Kolkata Story <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Flagship Deep Navy Monolith (Inspired by the official APT mark) */}
            <div className="lg:col-span-5 bg-[#194061] text-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-6 right-6 opacity-40">
                <WingStreakAccent className="w-20 h-12" light />
              </div>

              <div>
                <span className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-sky-200">
                  01 &amp; 02 • Signature Pillars
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-3 leading-snug">
                  100% Placement Assistance &amp; Thailand Immersion
                  <AuditBadge auditMode={auditMode} type="verified" label="Verified USPs" />
                </h3>
                <p className="mt-4 text-sm text-slate-200 leading-relaxed">
                  Since 2010, our Placement Cell has guided students from CV crafting to airline &amp; luxury hotel
                  interviews—paired with global hospitality exposure through our Thailand International Immersion
                  Programme.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5">
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-100">
                      Dedicated mock HR rounds, grooming checks &amp; recruiter scheduling
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-100">
                      Cross-cultural international hospitality observation in Thailand
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('placements')}
                  className="px-4 py-2.5 rounded-xl bg-white text-[#194061] hover:bg-sky-50 text-xs font-bold transition cursor-pointer"
                >
                  Explore Placements
                </button>
                <button
                  type="button"
                  onClick={() => navigate('thailand')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition cursor-pointer"
                >
                  Thailand Programme
                </button>
              </div>
            </div>

            {/* Right 2x2 Numbered Editorial Tiles */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {USPS_DATA.slice(2).map((usp) => {
                const Icon = usp.icon;
                return (
                  <div
                    key={usp.id}
                    className="rounded-3xl bg-[#FAF9F6] border border-slate-200/90 p-6 hover:bg-white hover:border-[#00597B]/40 hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-mono-code text-xs font-bold text-[#00597B]">{usp.num} / {usp.badge}</span>
                        <Icon className="w-5 h-5 text-[#194061]/70" />
                      </div>
                      <h3 className="text-lg font-extrabold text-[#112A42]">
                        {usp.title}
                        <AuditBadge
                          auditMode={auditMode}
                          type={usp.verified ? 'verified' : 'provisional'}
                          label={usp.verified ? 'Verified' : 'Pending Details'}
                        />
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{usp.shortDesc}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(usp.targetPage)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00597B] hover:text-[#194061] transition cursor-pointer"
                    >
                      {usp.ctaText}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIPLOMA PROGRAMMES (BOARDING-PASS STYLE CARDS) */}
      <section className="py-20 bg-[#FAF9F6] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-11">
            <SectionHeader
              eyebrow="Short-Duration Diploma Tracks"
              title="Choose Your"
              accentWord="Career Runway"
              subtitle="Job-ready diplomas designed for Class 12 pass-outs and graduates seeking accelerated entry into aviation, airports, travel, and luxury hospitality."
              auditMode={auditMode}
              auditType="provisional"
              auditLabel="Durations Provisional / Editable"
            />
            <div className="lg:mb-11">
              <button
                type="button"
                onClick={() => setShowCompare(!showCompare)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E8F3F7] border border-slate-300 text-[#194061] font-bold text-xs transition cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#00597B]" />
                {showCompare ? 'Hide Comparison' : 'Compare All 4 Diplomas'}
              </button>
            </div>
          </div>

          {showCompare && (
            <div className="mb-10 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#194061] text-white text-xs uppercase tracking-wider">
                    <th className="p-4">Programme Attribute</th>
                    {COURSES_DATA.map((c) => (
                      <th key={c.id} className="p-4 font-mono-code">
                        {c.code}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  <tr>
                    <td className="p-4 font-bold text-[#194061]">Provisional Duration</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 font-bold text-[#00597B]">
                        {c.duration}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-[#FAF9F6]">
                    <td className="p-4 font-bold text-[#194061]">Primary Sector Focus</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 text-slate-600">
                        {c.category}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#194061]">Thailand Immersion</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4">
                        {c.thailandIncluded ? (
                          <span className="text-emerald-700 font-bold">Included / Eligible</span>
                        ) : (
                          <span className="text-slate-500">Enquire for Eligibility</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-[#FAF9F6]">
                    <td className="p-4 font-bold text-[#194061]">Placement Assistance</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 font-semibold text-[#194061]">
                        100% Placement Assistance
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {COURSES_DATA.map((course) => (
              <div
                key={course.id}
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <SafeImage src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E253A]/90 via-[#0E253A]/30 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono-code px-3 py-1 rounded-lg bg-[#00597B] text-white text-xs font-bold shadow-sm">
                      {course.code}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-white/95 text-[#194061] text-xs font-bold">
                      {course.duration} {auditMode ? '(Provisional)' : ''}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <div className="font-mono-code text-[10px] uppercase tracking-widest text-sky-200 mb-1">
                      {course.category}
                    </div>
                    <h3 className="text-xl font-extrabold leading-snug">{course.title}</h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-dashed border-slate-200">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#194061]">
                        <GraduationCap className="w-4 h-4 text-[#00597B]" />
                        {course.eligibility}
                      </span>
                      {course.thailandIncluded && (
                        <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F3F7] text-[#00597B]">
                          <Globe className="w-3 h-3" />
                          Thailand Exposure
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mt-4">
                      <div>
                        <div className="font-mono-code font-bold uppercase tracking-wider text-[#194061] mb-2 text-[11px]">
                          Key Learning
                        </div>
                        <ul className="space-y-1.5 text-slate-600">
                          {course.keyLearning.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#00597B] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-mono-code font-bold uppercase tracking-wider text-[#194061] mb-2 text-[11px]">
                          Career Roles
                        </div>
                        <ul className="space-y-1.5 text-slate-600">
                          {course.careerPathways.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <ChevronRight className="w-3.5 h-3.5 text-[#C87928] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('course-detail', course.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-[#194061] hover:bg-slate-50 text-xs font-bold transition cursor-pointer"
                    >
                      Syllabus &amp; Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal('enquiry', `${course.code} - ${course.title}`)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white font-bold text-xs transition cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: APT 360 – BEYOND CLASSROOM TRAINING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Signature Methodology"
            title="APT 360 —"
            accentWord="Beyond Classroom Theory"
            subtitle="Airlines and 5-star hotels hire for practical poise, not rote memorisation. Explore our 6 studio modules built to make you interview-ready."
          />
          <Apt360Explorer auditMode={auditMode} openModal={openModal} />
        </div>
      </section>

      {/* SECTION 5: THAILAND INTERNATIONAL IMMERSION (TRAVEL EDITORIAL SPREAD) */}
      <section className="py-20 bg-[#194061] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[2px] w-7 bg-sky-300" />
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                  International Exposure Highlight
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Thailand International{' '}
                <span className="font-serif-accent italic font-semibold text-sky-200">Immersion</span> Programme
                <AuditBadge auditMode={auditMode} type="verified" label="Verified USP" />
              </h2>
              <p className="mt-4 text-slate-200 leading-relaxed">
                Step out of the classroom and experience international aviation and luxury hospitality standards
                firsthand. Eligible students gain global cultural fluency, industry observation, and unmatched interview
                confidence.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  'Global hospitality & service observation',
                  'Cross-cultural communication confidence',
                  'Included in flagship tracks like DASM',
                  'International certificate of participation',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('thailand')}
                  className="px-6 py-3 rounded-xl bg-white text-[#194061] hover:bg-sky-50 font-bold text-sm transition cursor-pointer"
                >
                  Explore Thailand Programme
                </button>
                <button
                  type="button"
                  onClick={() => openModal('enquiry', 'DASM - Diploma in Advanced Service Management')}
                  className="px-6 py-3 rounded-xl bg-[#00597B] hover:bg-[#0A6E94] border border-white/15 text-white font-semibold text-sm transition cursor-pointer"
                >
                  Enquire for Eligible Courses
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-2xl overflow-hidden h-56 border border-white/15 shadow-lg">
                <SafeImage
                  src={IMAGES.thailand1}
                  alt="Thailand International Immersion experience"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-44 border border-white/15 shadow-lg">
                <SafeImage src={IMAGES.thailand2} alt="Bangkok international exposure" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-44 border border-white/15 shadow-lg">
                <SafeImage src={IMAGES.thailand3} alt="Cultural immersion in Thailand" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERNATIONAL PAID INTERNSHIP (DOSSIER SPLIT) */}
      <section className="py-20 bg-[#FAF9F6] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-9 items-center shadow-xs">
            <div className="lg:col-span-7">
              <div className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#00597B] mb-2">
                Career Differentiator
              </div>
              <h2 className="text-3xl font-extrabold text-[#112A42]">
                International Paid Internship{' '}
                <span className="font-serif-accent italic font-semibold text-[#00597B]">Opportunities</span>
                <AuditBadge auditMode={auditMode} type="provisional" label="Details Verified Upon Enquiry" />
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Gain practical international workplace experience and build a globally recognised resume. APT Advantage
                guides eligible candidates through verified hospitality &amp; service internship pathways.
              </p>

              {/* Clean horizontal hairline table instead of boxy sub-cards */}
              <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {INTERNSHIP_CRITERIA.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-xs">
                    <div className="font-bold text-[#194061]">{item.label}</div>
                    <div className="sm:col-span-2 text-slate-600">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('internship')}
                  className="px-6 py-3 rounded-xl bg-[#194061] hover:bg-[#112A42] text-white font-bold text-sm transition cursor-pointer"
                >
                  View Internship Framework
                </button>
                <button
                  type="button"
                  onClick={() => openModal('enquiry')}
                  className="px-6 py-3 rounded-xl border border-slate-300 text-[#194061] hover:bg-slate-50 font-bold text-sm transition cursor-pointer"
                >
                  Request Official Details
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[4/3]">
                <SafeImage
                  src={IMAGES.internship}
                  alt="International hospitality workplace exposure"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PLACEMENT ASSISTANCE (CONNECTED 4-STAGE CAREER RUNWAY) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Established Since 2010"
            title="100% Placement Assistance"
            accentWord="&amp; Career Runway"
            subtitle="Our Placement Assistance Cell works beside every eligible student from day one—preparing you for domestic & international airline, airport, and luxury hotel interviews."
            auditMode={auditMode}
            auditType="verified"
            auditLabel="100% Placement Assistance"
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {PLACEMENT_STEPS.map((st) => (
              <div key={st.step} className="bg-[#FAF9F6] rounded-2xl p-6 border border-slate-200/90 relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-code text-sm font-bold px-2.5 py-1 rounded-md bg-[#00597B] text-white">
                    {st.step}
                  </span>
                  <WingStreakAccent className="w-10 h-5 opacity-40" />
                </div>
                <h3 className="text-base font-extrabold text-[#112A42]">{st.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#FAF9F6] rounded-3xl p-7 sm:p-8 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="text-lg font-extrabold text-[#112A42]">
                  Industry Hiring Sectors &amp; Recruiter Network
                  <AuditBadge auditMode={auditMode} type="provisional" label="Logo Slots Pending Permission" />
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verified employer logos will be published here upon written brand authorisation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('placements')}
                className="text-xs font-bold text-[#00597B] hover:text-[#194061] inline-flex items-center gap-1 cursor-pointer"
              >
                Explore Placement Cell <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {RECRUITER_SLOTS.map((slot, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-dashed border-slate-300 text-center flex flex-col items-center justify-center"
                >
                  <Building2 className="w-5 h-5 text-[#00597B]/60 mb-2" />
                  <div className="text-xs font-bold text-[#112A42]">{slot.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{slot.sector}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: AFFORDABLE EDUCATION – FEES, SCHOLARSHIPS & EMIs */}
      <section className="py-20 bg-[#FAF9F6] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#194061] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 opacity-20">
              <WingStreakAccent className="w-56 h-32" light />
            </div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="font-mono-code inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200 mb-3">
                  Transparent &amp; Parent-Friendly
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  Affordable Fees, Merit Scholarships &amp;{' '}
                  <span className="font-serif-accent italic font-semibold text-sky-200">Flexible EMIs</span>
                </h2>
                <p className="mt-4 text-slate-200 leading-relaxed max-w-2xl">
                  Quality aviation and hospitality education should be accessible. APT Advantage provides transparent fee
                  counselling with zero hidden charges, merit scholarships, and family-friendly monthly EMI options.
                </p>
                <div className="mt-6 flex flex-wrap gap-6 text-sm">
                  <span className="inline-flex items-center gap-2 text-slate-100">
                    <ShieldCheck className="w-5 h-5 text-sky-300" />
                    100% Transparent Fee Structure
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-100">
                    <Award className="w-5 h-5 text-sky-300" />
                    Merit &amp; Aptitude Scholarships
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-100">
                    <Calendar className="w-5 h-5 text-sky-300" />
                    Flexible Monthly EMI Options
                  </span>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => openModal('scholarship')}
                  className="w-full py-4 px-6 rounded-xl bg-white hover:bg-sky-50 text-[#194061] font-extrabold text-sm shadow-lg transition cursor-pointer"
                >
                  Check Your Scholarship Eligibility
                </button>
                <button
                  type="button"
                  onClick={() => navigate('fees')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#00597B] hover:bg-[#0A6E94] border border-white/15 text-white font-semibold text-sm transition cursor-pointer"
                >
                  Explore Fees &amp; EMI Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: STUDENT TESTIMONIALS (HUMAN EDITORIAL QUOTE SPREAD) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Student Voices"
            title="Stories From Our"
            accentWord="Aspiring Professionals"
            subtitle="Hear how practical training, grooming, and placement mentoring helped students step into global service careers."
            auditMode={auditMode}
            auditType="provisional"
            auditLabel="Sample Demo Testimonials"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Active Quote Spread */}
            <div className="lg:col-span-8 bg-[#FAF9F6] rounded-3xl p-8 sm:p-10 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1 text-[#C87928]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono-code px-3 py-1 rounded-lg bg-[#E8F3F7] text-[#00597B] text-xs font-bold">
                    Track: {TESTIMONIALS_DATA[testimonialIdx].course}
                  </span>
                </div>

                <blockquote className="text-xl sm:text-2xl font-serif-accent italic text-[#112A42] leading-relaxed">
                  “{TESTIMONIALS_DATA[testimonialIdx].quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#194061] text-white font-bold text-sm flex items-center justify-center">
                    {TESTIMONIALS_DATA[testimonialIdx].initials}
                  </div>
                  <div>
                    <div className="font-bold text-[#112A42]">{TESTIMONIALS_DATA[testimonialIdx].name}</div>
                    <div className="text-xs text-slate-500">{TESTIMONIALS_DATA[testimonialIdx].role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openModal('video', '', TESTIMONIALS_DATA[testimonialIdx])}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch Video ({TESTIMONIALS_DATA[testimonialIdx].videoDuration})
                  </button>
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 rounded-xl border border-slate-300 bg-white flex items-center justify-center text-[#194061] hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="w-9 h-9 rounded-xl border border-slate-300 bg-white flex items-center justify-center text-[#194061] hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Story Selector List */}
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              {TESTIMONIALS_DATA.map((item, idx) => {
                const active = idx === testimonialIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTestimonialIdx(idx)}
                    className={`text-left p-4 rounded-2xl border transition flex items-center gap-3.5 cursor-pointer flex-1 ${
                      active
                        ? 'bg-[#194061] text-white border-[#194061]'
                        : 'bg-white text-[#112A42] border-slate-200 hover:border-[#00597B]/50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        active ? 'bg-[#00597B] text-white' : 'bg-[#E8F3F7] text-[#00597B]'
                      }`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">{item.name}</div>
                      <div className={`text-xs truncate ${active ? 'text-sky-200' : 'text-slate-500'}`}>
                        {item.course} • {item.videoDuration} Story
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FREQUENTLY ASKED QUESTIONS (2-COLUMN EDITORIAL SPLIT) */}
      <section className="py-20 bg-[#FAF9F6] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <SectionHeader
                eyebrow="Admissions & Career FAQs"
                title="Questions"
                accentWord="Answered Clearly"
                subtitle="Everything students and parents ask about eligibility, durations, placement assistance, scholarships, and Thailand immersion."
              />
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <div className="text-sm font-bold text-[#194061]">Prefer talking to a human counsellor?</div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Speak directly with our Park Street, Kolkata admissions desk ({SITE_CONFIG.hours}).
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="py-2.5 px-4 rounded-xl bg-[#194061] text-white text-xs font-bold text-center"
                  >
                    Call {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold text-center"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQS_DATA.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div>
                        <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#00597B] block mb-0.5">
                          {faq.topic}
                        </span>
                        <span className="font-bold text-sm sm:text-base text-[#112A42]">{faq.q}</span>
                      </div>
                      <span className="w-7 h-7 rounded-lg bg-[#FAF9F6] border border-slate-200 flex items-center justify-center shrink-0 text-[#194061]">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CONVERSION BAND */}
      <section className="py-20 bg-[#00597B] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <WingStreakAccent className="w-64 h-36" light />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono-code inline-block text-xs font-bold uppercase tracking-[0.18em] text-sky-100 mb-3">
            Admissions Open • Park Street, Kolkata
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your Dream Career Starts With{' '}
            <span className="font-serif-accent italic font-semibold text-sky-100">One Step.</span>
          </h2>
          <p className="mt-4 text-sky-100 max-w-2xl mx-auto text-base sm:text-lg">
            Speak with our admission counsellors to choose the right diploma track, check scholarship eligibility, and plan
            your future in aviation, travel, and hospitality.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-7 py-3.5 rounded-xl bg-white hover:bg-sky-50 text-[#194061] font-extrabold text-sm shadow-lg transition inline-flex items-center gap-2 cursor-pointer"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => openModal('callback')}
              className="px-7 py-3.5 rounded-xl bg-[#194061] hover:bg-[#112A42] text-white font-bold text-sm transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-sky-300" />
              Talk to an Admission Counsellor
            </button>
            <button
              type="button"
              onClick={() => openModal('brochure')}
              className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Course Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 7. INNER PAGES (CONSISTENT EDITORIAL DESIGN SYSTEM)
// ============================================================================

const PageBanner = ({
  eyebrow,
  title,
  subtitle,
  auditMode,
  auditType,
  auditLabel,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  auditMode: boolean;
  auditType?: 'verified' | 'provisional';
  auditLabel?: string;
}) => (
  <section className="bg-[#194061] text-white py-14 sm:py-16 relative overflow-hidden">
    <div className="absolute right-6 top-6 opacity-25">
      <WingStreakAccent className="w-36 h-20" light />
    </div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {eyebrow && (
        <span className="font-mono-code inline-block text-xs font-bold uppercase tracking-[0.18em] text-sky-200 mb-3">
          {eyebrow}
        </span>
      )}
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
        {title}
        {auditType && <AuditBadge auditMode={auditMode} type={auditType} label={auditLabel} />}
      </h1>
      {subtitle && <p className="mt-4 text-slate-200 max-w-3xl text-base sm:text-lg">{subtitle}</p>}
    </div>
  </section>
);

const AboutPage = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="About APT Advantage"
      title="Shaping Global Aviation & Hospitality Careers Since 2010"
      subtitle="Applied Professional Training (APT Advantage), Kolkata is a dedicated career-development institute built on practical training, global exposure, and ethical career guidance."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="Est. 2010 • Kolkata"
    />
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112A42]">More Than an Air Hostess Institute</h2>
          <p className="text-slate-600 leading-relaxed">
            Founded in 2010 in the heart of Park Street, Kolkata, APT Advantage was established with a clear purpose: to
            bridge the gap between academic education and the real-world expectations of domestic and international
            airlines, airports, travel agencies, and 5-star hotels.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200">
              <h3 className="font-bold text-[#194061] mb-1">Our Vision</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                To be Eastern India’s most trusted gateway to global careers in aviation, travel, and luxury hospitality.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200">
              <h3 className="font-bold text-[#194061] mb-1">Our Mission</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deliver practical APT 360 training, international immersion, and transparent, affordable career education.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openModal('enquiry')}
            className="px-6 py-3 rounded-xl bg-[#00597B] text-white font-bold text-sm hover:bg-[#004560] transition cursor-pointer"
          >
            Book a Park Street Campus Visit
          </button>
        </div>
        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3]">
            <SafeImage src={IMAGES.campus} alt="APT Advantage Kolkata training environment" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 bg-[#FAF9F6] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Park Street Campus"
          title="Practical Training"
          accentWord="Facilities"
          subtitle="Our Kolkata campus is equipped for hands-on grooming, simulation, and technical reservations training."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Cabin Service Simulation', desc: 'Rehearse passenger boarding, trolley service, and in-flight announcements.' },
            { title: 'Grooming & Styling Studio', desc: 'Dedicated space for executive poise, uniform presentation, and personal branding.' },
            { title: 'GDS / Galileo Computer Lab', desc: 'Hands-on reservation systems training for airline and travel agency careers.' },
            { title: 'Mock Interview Suites', desc: 'Panel interview and group discussion rooms built to mirror airline HR rounds.' },
          ].map((fac, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <div className="font-mono-code w-10 h-10 rounded-xl bg-[#E8F3F7] text-[#00597B] flex items-center justify-center font-bold text-sm mb-4">
                0{i + 1}
              </div>
              <h3 className="font-bold text-[#112A42]">{fac.title}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{fac.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const CoursesPage = ({
  navigate,
  openModal,
  auditMode,
}: {
  navigate: NavigateFn;
  openModal: OpenModalFn;
  auditMode: boolean;
}) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Aviation & Hospitality', 'Airport & Travel', 'Aviation & Cabin Crew', 'Hospitality & Travel'];
  const filtered = filter === 'All' ? COURSES_DATA : COURSES_DATA.filter((c) => c.category === filter);

  return (
    <div>
      <PageBanner
        eyebrow="Diploma Programmes"
        title="Career-Focused Aviation, Travel & Hospitality Courses"
        subtitle="Compare our four short-duration diploma programmes and select the track that aligns with your career ambition."
        auditMode={auditMode}
        auditType="provisional"
        auditLabel="Durations Editable in CMS"
      />
      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  filter === cat
                    ? 'bg-[#194061] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#00597B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col">
                <div className="h-48 relative">
                  <SafeImage src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="font-mono-code px-3 py-1 rounded-lg bg-[#00597B] text-white text-xs font-bold">
                      {course.code}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-white text-[#194061] text-xs font-bold">
                      {course.duration}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#112A42]">{course.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{course.tagline}</p>
                    <div className="mt-4 text-xs text-[#194061] font-semibold">
                      Eligibility: <span className="font-normal text-slate-600">{course.eligibility}</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('course-detail', course.id)}
                      className="flex-1 py-2.5 rounded-xl bg-[#194061] text-white text-xs font-bold hover:bg-[#112A42] transition cursor-pointer"
                    >
                      Full Syllabus &amp; Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal('enquiry', `${course.code} - ${course.title}`)}
                      className="flex-1 py-2.5 rounded-xl bg-[#00597B] text-white text-xs font-bold hover:bg-[#004560] transition cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const CourseDetailPage = ({
  courseId,
  navigate,
  auditMode,
}: {
  courseId: string;
  navigate: NavigateFn;
  auditMode: boolean;
}) => {
  const course = COURSES_DATA.find((c) => c.id === courseId) || COURSES_DATA[0];

  return (
    <div>
      <section className="bg-[#194061] text-white py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('courses')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:underline mb-4 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to All Courses
          </button>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono-code px-3 py-1 rounded-lg bg-[#00597B] text-white text-xs font-bold">
              {course.code}
            </span>
            <span className="px-3 py-1 rounded-lg bg-white/10 text-white text-xs font-semibold">
              Provisional Duration: {course.duration}
            </span>
            <AuditBadge auditMode={auditMode} type="provisional" label="Validate Duration Before Launch" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{course.title}</h1>
          <p className="mt-3 text-slate-200 max-w-3xl">{course.tagline}</p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h2 className="text-xl font-extrabold text-[#112A42] mb-4">Programme Overview &amp; Curriculum</h2>
              <div className="space-y-4">
                {course.curriculum.map((mod, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200/80">
                    <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#00597B]">
                      {mod.module}
                    </div>
                    <div className="font-bold text-[#112A42] mt-0.5">{mod.title}</div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{mod.topics}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h2 className="text-xl font-extrabold text-[#112A42] mb-4">Included APT 360 Practical Modules</h2>
              <div className="flex flex-wrap gap-2">
                {course.apt360Included.map((m, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-full bg-[#E8F3F7] text-[#00597B] text-xs font-bold">
                    {m}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h3 className="font-bold text-[#112A42] text-sm mb-2">Career Pathways</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {course.careerPathways.map((cp, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#00597B]" />
                      <span>{cp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs lg:sticky lg:top-24">
            <h3 className="text-lg font-extrabold text-[#112A42] mb-1">Enquire for {course.code}</h3>
            <p className="text-xs text-slate-600 mb-5">
              Get confirmed batch dates, fee structure, EMI plans, and scholarship eligibility.
            </p>
            <EnquiryFormCore mode="enquiry" defaultCourse={`${course.code} - ${course.title}`} compact />
          </div>
        </div>
      </section>
    </div>
  );
};

const Apt360Page = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="APT 360 Training"
      title="Practical Skill Modules Beyond Classroom Theory"
      subtitle="Our signature 360-degree training methodology prepares you for real airline, airport, and luxury hospitality environments."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="Verified APT 360"
    />
    <section className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Apt360Explorer auditMode={auditMode} openModal={openModal} />
      </div>
    </section>
  </div>
);

const ThailandPage = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="Global Exposure"
      title="Thailand International Immersion Programme"
      subtitle="Experience international hospitality standards, global travel culture, and practical learning firsthand in Thailand."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="Signature USP"
    />
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {[IMAGES.thailand1, IMAGES.thailand2, IMAGES.thailand3].map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden h-64 border border-slate-200 shadow-xs">
              <SafeImage src={img} alt={`Thailand Immersion Gallery ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="bg-[#FAF9F6] rounded-3xl p-8 border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#112A42]">Which Programmes Include Thailand Immersion?</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              The Thailand International Immersion Programme is featured in flagship tracks such as DASM (Diploma in
              Advanced Service Management) and designated international-exposure batches. Speak with our counsellors for
              upcoming travel calendars and eligibility.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal('enquiry', 'DASM - Diploma in Advanced Service Management')}
            className="px-6 py-3.5 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white font-bold text-sm shrink-0 cursor-pointer"
          >
            Enquire About Thailand Immersion
          </button>
        </div>
      </div>
    </section>
  </div>
);

const InternshipPage = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="International Career Pathways"
      title="International Paid Internship Opportunities"
      subtitle="Build international workplace confidence and global hospitality credentials through structured internship pathways."
      auditMode={auditMode}
      auditType="provisional"
      auditLabel="Details Verified Upon Official Counselling"
    />
    <section className="py-16 bg-[#FAF9F6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs">
          <h2 className="text-2xl font-extrabold text-[#112A42] mb-2">Structured Programme Information</h2>
          <p className="text-sm text-slate-600 mb-6">
            To maintain 100% transparency, verified destination, stipend, duration, and visa details are shared directly by
            our official counselling desk based on current international partner openings.
          </p>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {INTERNSHIP_CRITERIA.map((row, idx) => (
              <div key={idx} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white">
                <div className="text-xs font-bold uppercase tracking-wider text-[#194061]">{row.label}</div>
                <div className="sm:col-span-2 text-sm text-slate-600">{row.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-6 py-3.5 rounded-xl bg-[#194061] text-white font-bold text-sm hover:bg-[#112A42] transition cursor-pointer"
            >
              Enquire for Current Internship Openings
            </button>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Counsellor
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const PlacementsPage = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="Career Support Since 2010"
      title="100% Placement Assistance"
      subtitle="From your first mock interview to your final recruiter interaction, our Placement Assistance Cell stands with you."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="100% Placement Assistance"
    />
    <section className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLACEMENT_STEPS.map((st) => (
            <div key={st.step} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div className="font-mono-code text-sm font-bold px-2.5 py-1 rounded-md bg-[#00597B] text-white inline-block mb-3">
                {st.step}
              </div>
              <h3 className="text-base font-extrabold text-[#112A42]">{st.title}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold text-[#112A42]">Want to Review Recent Placement Outcomes?</h3>
            <p className="text-sm text-slate-600 mt-1">
              Visit our Park Street campus or request a counselling session to view verified alumni records and interview
              schedules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal('callback')}
            className="px-6 py-3 rounded-xl bg-[#00597B] hover:bg-[#004560] text-white font-bold text-sm shrink-0 cursor-pointer"
          >
            Speak With Placement Desk
          </button>
        </div>
      </div>
    </section>
  </div>
);

const FeesPage = ({ auditMode }: { auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="Affordable & Transparent"
      title="Fees, Merit Scholarships & Flexible EMIs"
      subtitle="We provide transparent fee counselling without hidden costs, alongside merit scholarships and parent-friendly EMI plans."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="No Unverified Fees Published"
    />
    <section className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-3xl p-7 border border-slate-200">
            <h2 className="text-xl font-extrabold text-[#112A42] mb-3">Why We Share Personalised Fee Plans</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fee structures depend on the diploma programme you select (DASM, DATM, DCCT, or DHOTM), applicable merit
              scholarships, and your chosen EMI schedule. Our counsellors provide a clear, written fee breakdown during
              counselling.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-800">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#00597B] shrink-0" />
                <span>Merit &amp; aptitude-based scholarship assessment for eligible students.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#00597B] shrink-0" />
                <span>Easy monthly EMI and instalment options for parents.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#00597B] shrink-0" />
                <span>Zero hidden charges—complete clarity before enrolment.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-7 border border-slate-200 shadow-xs">
          <h3 className="text-xl font-extrabold text-[#112A42] mb-1">Check Your Scholarship Eligibility</h3>
          <p className="text-xs text-slate-600 mb-5">
            Fill out the quick form below to receive official fee, scholarship, and EMI details.
          </p>
          <EnquiryFormCore mode="scholarship" />
        </div>
      </div>
    </section>
  </div>
);

const TestimonialsPage = ({ openModal, auditMode }: { openModal: OpenModalFn; auditMode: boolean }) => {
  const [courseFilter, setCourseFilter] = useState('All');
  const filters = ['All', 'DASM', 'DATM', 'DCCT', 'DHOTM'];
  const list = courseFilter === 'All' ? TESTIMONIALS_DATA : TESTIMONIALS_DATA.filter((t) => t.course === courseFilter);

  return (
    <div>
      <PageBanner
        eyebrow="Alumni & Student Stories"
        title="Student Testimonials"
        subtitle="Discover how APT Advantage students build confidence, master practical skills, and launch careers in aviation and hospitality."
        auditMode={auditMode}
        auditType="provisional"
        auditLabel="Sample Demo Stories"
      />
      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCourseFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  courseFilter === f ? 'bg-[#194061] text-white' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {list.map((t) => (
              <div key={t.id} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-code px-3 py-1 rounded-lg bg-[#E8F3F7] text-[#00597B] text-xs font-bold">
                      {t.course}
                    </span>
                    <div className="flex text-[#C87928]">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#112A42] font-serif-accent italic text-lg leading-relaxed">“{t.quote}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#194061] text-white text-xs font-bold flex items-center justify-center">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#112A42]">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal('video', '', t)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#00597B] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Video
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactPage = ({ auditMode }: { auditMode: boolean }) => (
  <div>
    <PageBanner
      eyebrow="Contact & Admissions"
      title="Visit Our Park Street Campus, Kolkata"
      subtitle="Speak directly with our career advisors, tour our training studios, or submit an online admission enquiry."
      auditMode={auditMode}
      auditType="verified"
      auditLabel="Verified Campus Address & Phone"
    />
    <section className="py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl p-7 border border-slate-200 space-y-5">
            <h2 className="text-xl font-extrabold text-[#112A42]">Official Contact Details</h2>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#00597B] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#194061]">Campus Address</div>
                <p className="text-sm text-slate-600 mt-0.5">{SITE_CONFIG.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#00597B] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#194061]">Admissions Helpline</div>
                <a href={SITE_CONFIG.phoneHref} className="text-sm font-bold text-[#112A42] hover:text-[#00597B]">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#00597B] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#194061]">Counselling Hours</div>
                <p className="text-sm text-slate-600 mt-0.5">{SITE_CONFIG.hours}</p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#194061] text-white text-xs font-bold text-center"
              >
                Call Now
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold text-center"
              >
                WhatsApp Now
              </a>
            </div>
          </div>

          <div className="bg-[#194061] text-white rounded-3xl p-6">
            <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-sky-200 mb-1">
              Easy Connectivity
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Located off Park Street (Mirza Ghalib Street), easily accessible via Park Street Metro Station and major
              Kolkata bus routes.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#112A42] mb-1">Admission Enquiry Form</h2>
          <p className="text-xs text-slate-600 mb-6">
            Submit your details and our Kolkata counselling team will get in touch at your preferred time.
          </p>
          <EnquiryFormCore mode="enquiry" />
        </div>
      </div>
    </section>
  </div>
);

// ============================================================================
// 8. MAIN APPLICATION COMPONENT (CLIENT-SIDE HASH ROUTER)
// ============================================================================

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'courses',
  'course-detail',
  'apt360',
  'thailand',
  'internship',
  'placements',
  'fees',
  'testimonials',
  'contact',
];

function parseHashRoute(): { page: PageId; courseId: string } {
  if (typeof window === 'undefined') return { page: 'home', courseId: 'dasm' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', courseId: 'dasm' };
  const [segment, sub] = raw.split('/');
  if (segment === 'course-detail' && sub) {
    return { page: 'course-detail', courseId: sub };
  }
  if ((VALID_PAGES as string[]).includes(segment)) {
    return { page: segment as PageId, courseId: 'dasm' };
  }
  return { page: 'home', courseId: 'dasm' };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialRoute.courseId);
  const [auditMode, setAuditMode] = useState(false);
  const [modalState, setModalState] = useState<ModalState>({
    open: false,
    type: 'enquiry',
    defaultCourse: '',
    payload: null,
  });

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      if (next.page === 'course-detail') {
        setSelectedCourseId(next.courseId);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate: NavigateFn = (page, courseId = null) => {
    setCurrentPage(page);
    if (courseId) setSelectedCourseId(courseId);
    const nextHash =
      page === 'course-detail' ? `#course-detail/${courseId || selectedCourseId}` : page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModal: OpenModalFn = (type = 'enquiry', defaultCourse = '', payload = null) => {
    setModalState({ open: true, type, defaultCourse, payload });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage openModal={openModal} auditMode={auditMode} />;
      case 'courses':
        return <CoursesPage navigate={navigate} openModal={openModal} auditMode={auditMode} />;
      case 'course-detail':
        return <CourseDetailPage courseId={selectedCourseId} navigate={navigate} auditMode={auditMode} />;
      case 'apt360':
        return <Apt360Page openModal={openModal} auditMode={auditMode} />;
      case 'thailand':
        return <ThailandPage openModal={openModal} auditMode={auditMode} />;
      case 'internship':
        return <InternshipPage openModal={openModal} auditMode={auditMode} />;
      case 'placements':
        return <PlacementsPage openModal={openModal} auditMode={auditMode} />;
      case 'fees':
        return <FeesPage auditMode={auditMode} />;
      case 'testimonials':
        return <TestimonialsPage openModal={openModal} auditMode={auditMode} />;
      case 'contact':
        return <ContactPage auditMode={auditMode} />;
      case 'home':
      default:
        return <HomePage navigate={navigate} openModal={openModal} auditMode={auditMode} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111827] antialiased selection:bg-[#00597B]/20 selection:text-[#194061]">
      <TopUtilityBar auditMode={auditMode} setAuditMode={setAuditMode} />
      <Header currentPage={currentPage} navigate={navigate} openModal={openModal} />

      <main className="flex-1">{renderPage()}</main>

      <Footer navigate={navigate} openModal={openModal} auditMode={auditMode} />
      <StickyMobileBar openModal={openModal} />

      <GlobalModalManager modalState={modalState} onClose={closeModal} />
    </div>
  );
}
