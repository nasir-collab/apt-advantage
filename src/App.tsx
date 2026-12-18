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
  SlidersHorizontal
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
// Organized cleanly for seamless headless CMS integration later.
// ============================================================================

const SITE_CONFIG = {
  brandName: 'APT Advantage',
  legalName: 'Applied Professional Training',
  tagline: 'Your Gateway to Global Careers in Aviation, Travel & Hospitality.',
  established: '2010',
  city: 'Kolkata',
  address: '53A, Arihant Building, 5th Floor, Mirza Ghalib St, Park Street Area, Kolkata, West Bengal 700016',
  shortAddress: 'Park Street, Kolkata',
  phoneDisplay: '+91 81009 44668',
  phoneHref: 'tel:+918100944668',
  whatsappHref: 'https://wa.me/918100944668?text=Hello%20APT%20Advantage%2C%20I%20would%20like%20to%20enquire%20about%20your%20diploma%20programmes.',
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
  training: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
};

const USPS_DATA: Array<{
  id: string;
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
    badge: 'Since 2010',
    title: '100% Placement Assistance',
    shortDesc: 'Dedicated placement cell supporting students from CV building to airline & hospitality interviews since 2010.',
    icon: Briefcase,
    ctaText: 'Explore Placements',
    targetPage: 'placements',
    verified: true,
  },
  {
    id: 'thailand',
    badge: 'Global Exposure',
    title: 'Thailand International Immersion',
    shortDesc: 'Signature international exposure programme combining practical hospitality learning with global cultural immersion.',
    icon: Globe,
    ctaText: 'View Thailand Programme',
    targetPage: 'thailand',
    verified: true,
  },
  {
    id: 'apt360',
    badge: 'Practical Mastery',
    title: 'APT 360 Practical Skill Modules',
    shortDesc: 'Hands-on training beyond textbooks: GDS/Galileo, First Aid, Swimming Certification, Grooming & Cabin Simulation.',
    icon: Compass,
    ctaText: 'Explore APT 360',
    targetPage: 'apt360',
    verified: true,
  },
  {
    id: 'affordable',
    badge: 'Transparent & Accessible',
    title: 'Affordable Fees, Scholarships & EMIs',
    shortDesc: 'Career-focused education designed for students and parents with transparent fee counselling, merit scholarships & EMIs.',
    icon: Award,
    ctaText: 'Check Scholarship',
    targetPage: 'fees',
    verified: true,
  },
  {
    id: 'diplomas',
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
      { module: 'Module 1', title: 'Aviation Industry & In-Flight Service Excellence', topics: 'Aircraft familiarisation, passenger safety protocols, service etiquette, and emergency handling.' },
      { module: 'Module 2', title: 'Airport Ground Handling & Terminal Operations', topics: 'Check-in procedures, boarding gates, baggage handling, and VIP lounge management.' },
      { module: 'Module 3', title: 'Hospitality & Luxury Guest Management', topics: 'Front office operations, F&B service standards, and international guest relations.' },
      { module: 'Module 4', title: 'Global Distribution System (GDS / Galileo)', topics: 'Live reservation systems, itinerary building, fare calculation, and e-ticketing.' },
      { module: 'Module 5', title: 'APT 360 Grooming, Communication & Thailand Immersion', topics: 'Voice modulation, airline interview readiness, and international cultural exposure.' },
    ],
  },
  {
    id: 'datm',
    code: 'DATM',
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
      { module: 'Module 1', title: 'Airport Operations & Passenger Handling', topics: 'Check-in counters, DCS basics, boarding procedures, and special assistance handling.' },
      { module: 'Module 2', title: 'GDS / Galileo & Airfare Ticketing', topics: 'PNR creation, fare rules, re-issuance, and global airline coding.' },
      { module: 'Module 3', title: 'Tourism Geography & Itinerary Planning', topics: 'Domestic & international destinations, visa documentation, and tour packaging.' },
      { module: 'Module 4', title: 'Professional Communication & Interview Prep', topics: 'Corporate grooming, airport HR rounds, and customer conflict resolution.' },
    ],
  },
  {
    id: 'dcct',
    code: 'DCCT',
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
      { module: 'Module 1', title: 'Cabin Crew Roles, Safety & Emergency Procedures', topics: 'Safety demonstrations, evacuation drills, decompression, and regulatory compliance.' },
      { module: 'Module 2', title: 'In-Flight Hospitality & Meal Service', topics: 'Galley management, business & economy class service, and VIP passenger care.' },
      { module: 'Module 3', title: 'Aviation First Aid & Swimming Certification', topics: 'CPR, in-flight medical emergencies, and water survival confidence.' },
      { module: 'Module 4', title: 'Personal Branding, Styling & Airline Interviews', topics: 'Uniform presentation, makeup/grooming standards, group discussions, and PI rounds.' },
    ],
  },
  {
    id: 'dhotm',
    code: 'DHOTM',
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
      { module: 'Module 1', title: 'Hotel Front Office & Reservation Management', topics: 'Check-in/out cycles, property management systems, and guest loyalty.' },
      { module: 'Module 2', title: 'Food & Beverage Service Excellence', topics: 'Fine dining etiquette, banquet operations, and beverage knowledge.' },
      { module: 'Module 3', title: 'Travel & Hospitality Synergy', topics: 'Concierge services, corporate travel desks, and destination hospitality.' },
      { module: 'Module 4', title: 'Grooming, Etiquette & Placement Readiness', topics: 'Body language, hospitality interviews, and resume craftsmanship.' },
    ],
  },
];

const APT360_MODULES = [
  {
    id: 'gds',
    title: 'GDS / Galileo Ticketing',
    subtitle: 'Global Distribution System Lab',
    icon: Laptop,
    description: 'Hands-on computerised reservation training on Galileo GDS so students master live airline bookings, PNR creation, fare quotes, and itinerary management.',
    outcomes: ['Live PNR & e-ticketing proficiency', 'IATA airport & airline coding mastery', 'Ready for travel agency & airline desks'],
    readinessTag: 'Technical Core',
  },
  {
    id: 'firstaid',
    title: 'Aviation First Aid',
    subtitle: 'Emergency Medical Readiness',
    icon: HeartPulse,
    description: 'Practical first-aid and emergency response training designed for in-flight and airport environments, equipping students to handle passenger health situations calmly.',
    outcomes: ['CPR & basic life support fundamentals', 'In-flight medical incident protocols', 'Certified safety confidence'],
    readinessTag: 'Safety Certified',
  },
  {
    id: 'swimming',
    title: 'Swimming Certification',
    subtitle: 'Water Survival & Confidence',
    icon: Waves,
    description: 'Essential swimming training and certification for cabin crew aspirants, helping students meet key domestic and international airline water-safety prerequisites.',
    outcomes: ['Structured pool training sessions', 'Water treading & safety confidence', 'Cabin crew recruitment readiness'],
    readinessTag: 'Cabin Crew Must-Have',
  },
  {
    id: 'grooming',
    title: 'Grooming & Styling Studio',
    subtitle: 'Executive Presence & Etiquette',
    icon: Sparkles,
    description: 'Dedicated personal presentation coaching covering airline-standard attire, skincare, makeup/hair styling, posture, dining etiquette, and confident body language.',
    outcomes: ['Airline & 5-star hotel grooming standards', 'Poise, posture & eye-contact mastery', 'Personal brand transformation'],
    readinessTag: 'Signature Polish',
  },
  {
    id: 'cabin',
    title: 'Aircraft Cabin Simulation',
    subtitle: 'Practical In-Flight Drills',
    icon: Plane,
    description: 'Simulated cabin service practice where students rehearse passenger boarding, safety announcements, trolley service, and handling difficult scenarios.',
    outcomes: ['Real-world service flow rehearsal', 'PA announcement & voice modulation', 'Teamwork under pressure'],
    readinessTag: 'Hands-On Lab',
  },
  {
    id: 'mockhr',
    title: 'Mock Airline HR Interviews',
    subtitle: 'Recruiter-Style Assessments',
    icon: UserCheck,
    description: 'Repeated mock group discussions, one-on-one HR interviews, and psychometric readiness sessions led by industry-experienced trainers.',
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
    course: 'DASM',
    role: 'Guest Services Associate (Sample Alumni Outcome)',
    quote: 'APT Advantage transformed my confidence. The APT 360 grooming studio, mock HR interviews, and the Thailand Immersion exposure gave me a real edge during my interviews.',
    rating: 5,
    videoDuration: '1:45',
    provisional: true,
  },
  {
    id: 2,
    name: 'Rohit Sen',
    course: 'DATM',
    role: 'Airport Customer Service Executive (Sample Alumni Outcome)',
    quote: 'Learning live GDS/Galileo ticketing alongside airport terminal procedures made my transition into airport operations smooth. The faculty at Park Street is genuinely supportive.',
    rating: 5,
    videoDuration: '2:10',
    provisional: true,
  },
  {
    id: 3,
    name: 'Priyanka Das',
    course: 'DCCT',
    role: 'Cabin Crew Aspirant & Graduate (Sample Alumni Outcome)',
    quote: 'From swimming certification and aviation first aid to daily voice modulation drills, APT prepares you for what airlines actually look for—not just textbook theory.',
    rating: 5,
    videoDuration: '1:55',
    provisional: true,
  },
  {
    id: 4,
    name: 'Subhamoy Roy',
    course: 'DHOTM',
    role: 'Front Office Executive, Luxury Hospitality (Sample Alumni Outcome)',
    quote: 'My parents were impressed by the transparent fee counselling and EMI support. Within months of completing my diploma, the placement cell helped me crack my dream hotel role.',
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
// 2. REUSABLE UI PRIMITIVES & BRAND ASSETS
// ============================================================================

/**
 * Custom APT Advantage Brand Emblem + Wordmark (Deep Navy + Champagne Gold)
 */
const AptLogo = ({ darkText = true }: { darkText?: boolean }) => (
  <div className="flex items-center gap-3 select-none">
    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B1F3A] to-[#132D52] border border-[#C89B3C]/50 shadow-md">
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M5 24L18 7L31 24H25.5L18 13.8L10.5 24H5Z"
          fill="#D9B25F"
        />
        <path
          d="M11 26.5C15.5 23.5 22.5 22.5 30 23.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <div className="leading-tight">
      <div className={`font-bold tracking-tight text-lg ${darkText ? 'text-[#0B1F3A]' : 'text-white'}`}>
        APT <span className="text-[#C89B3C]">ADVANTAGE</span>
      </div>
      <div className={`text-[10px] uppercase tracking-[0.16em] font-medium ${darkText ? 'text-[#475569]' : 'text-slate-300'}`}>
        Est. 2010 • Kolkata
      </div>
    </div>
  </div>
);

/**
 * Prototype Audit Badge: Visible only when "Prototype Audit Mode" is enabled.
 */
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
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border align-middle ml-1.5 ${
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

/**
 * Image component with graceful gradient fallback so visuals never break.
 */
const SafeImage = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#0B1F3A] via-[#132D52] to-[#1E3A63] flex items-center justify-center text-[#D9B25F]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Plane className="w-10 h-10" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/**
 * Reusable Section Header
 */
const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  auditMode = false,
  auditType,
  auditLabel,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
  auditMode?: boolean;
  auditType?: 'verified' | 'provisional';
  auditLabel?: string;
}) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} mb-12`}>
    {eyebrow && (
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/30 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C]" />
        <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${light ? 'text-[#D9B25F]' : 'text-[#9A7222]'}`}>
          {eyebrow}
        </span>
      </div>
    )}
    <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${light ? 'text-white' : 'text-[#0B1F3A]'}`}>
      {title}
      {auditType && <AuditBadge auditMode={auditMode} type={auditType} label={auditLabel} />}
    </h2>
    {subtitle && (
      <p className={`mt-4 text-base sm:text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-[#475569]'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

// ============================================================================
// 3. GLOBAL ENQUIRY FORM & MODAL SYSTEM
// Clearly separates prototype interactions from live CRM/payment backends.
// ============================================================================

const EnquiryFormCore = ({
  mode = 'enquiry', // 'enquiry' | 'scholarship' | 'brochure' | 'callback'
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
      <div className="bg-[#F4F7FB] border border-[#0B1F3A]/10 rounded-2xl p-6 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold text-[#0B1F3A]">
          {mode === 'brochure'
            ? 'Brochure Request Recorded (Prototype)'
            : mode === 'scholarship'
            ? 'Scholarship Assessment Request Recorded'
            : 'Enquiry Received (Prototype Demo)'}
        </h4>
        <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
          Thank you, <span className="font-semibold text-[#0B1F3A]">{form.name}</span>. Your interest in{' '}
          <span className="font-semibold text-[#0B1F3A]">{form.course}</span> has been validated in this frontend prototype.
        </p>

        {mode === 'brochure' && (
          <div className="mt-4 p-4 rounded-xl bg-white border border-[#C89B3C]/40 text-left">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7222]">Prototype Brochure Preview</p>
                <p className="text-sm font-bold text-[#0B1F3A]">APT Advantage 2026 Diploma Prospectus (PDF)</p>
                <p className="text-xs text-[#475569]">Includes DASM, DATM, DCCT, DHOTM & APT 360 Overview</p>
              </div>
              <FileText className="w-8 h-8 text-[#C89B3C] shrink-0" />
            </div>
          </div>
        )}

        <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left flex gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <span>
            <strong>Prototype Notice:</strong> No live CRM submission or payment has been processed. For immediate official counselling, call{' '}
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
            className="px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition"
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
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
            Student Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Riya Sen"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
          />
          {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
            Mobile Number (WhatsApp) *
          </label>
          <input
            type="tel"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
          />
          {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
        </div>

        {mode !== 'callback' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
            Highest Qualification *
          </label>
          <select
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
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
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
            Preferred Course *
          </label>
          <select
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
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
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
            Preferred Contact Time
          </label>
          <select
            value={form.contactTime}
            onChange={(e) => setForm({ ...form, contactTime: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]"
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
            className="mt-1 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#C89B3C]"
          />
          <span className="text-xs text-[#475569] leading-relaxed">
            I authorise APT Advantage (Applied Professional Training), Kolkata to contact me via phone, SMS, WhatsApp, or email regarding courses, scholarships, and admissions.
          </span>
        </label>
        {errors.consent && <p className="text-xs text-rose-600 mt-1">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] hover:from-[#B5892E] hover:to-[#C89B3C] text-[#0B1F3A] font-bold text-sm shadow-lg shadow-[#C89B3C]/20 transition flex items-center justify-center gap-2"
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

/**
 * Global Modal Manager for Enquiry, Scholarship, Brochure, Callback & Video Preview
 */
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
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/80 backdrop-blur-sm"
      >
        <div className="relative w-full max-w-2xl rounded-2xl bg-[#0B1F3A] border border-white/15 overflow-hidden shadow-2xl">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="aspect-video bg-gradient-to-br from-[#0B1F3A] via-[#132D52] to-[#1E3A63] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C] flex items-center justify-center text-[#D9B25F] mb-4">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </div>
            <span className="text-xs uppercase tracking-widest text-[#D9B25F] font-semibold">
              Video Testimonial Preview (Prototype Placeholder)
            </span>
            <h3 className="text-2xl font-bold text-white mt-2">{t?.name}</h3>
            <p className="text-sm text-slate-300 mt-1">{t?.role} • {t?.course}</p>
            <p className="mt-4 text-sm text-slate-200 max-w-md italic">"{t?.quote}"</p>
            <p className="mt-6 text-xs text-slate-400">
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="bg-gradient-to-r from-[#0B1F3A] to-[#132D52] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9B25F]">
              {meta.eyebrow}
            </span>
            <h3 className="text-xl font-bold mt-1">{meta.title}</h3>
            <p className="text-xs text-slate-300 mt-1">{meta.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">
          <EnquiryFormCore
            mode={modalState.type}
            defaultCourse={modalState.defaultCourse}
            onSuccessClose={onClose}
          />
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
  <div className="bg-[#0B1F3A] text-slate-200 border-b border-white/10 text-xs">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <MapPin className="w-3.5 h-3.5 text-[#D9B25F]" />
          Park Street, Kolkata <span className="text-slate-400">|</span> Est. 2010
        </span>
        <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
          <Clock className="w-3.5 h-3.5 text-[#D9B25F]" />
          {SITE_CONFIG.hours}
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center gap-1.5 hover:text-[#D9B25F] transition font-medium"
        >
          <Phone className="w-3.5 h-3.5 text-[#D9B25F]" />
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
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
            auditMode
              ? 'bg-[#C89B3C] text-[#0B1F3A] border-[#D9B25F]'
              : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/15'
          }`}
          title="Toggle Verified APT Data vs. Provisional CMS Content indicators"
        >
          {auditMode ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          <span>Prototype Audit: {auditMode ? 'ON' : 'OFF'}</span>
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
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: Array<{ id: PageId; label: string; hasDropdown?: boolean }> = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About APT' },
    { id: 'courses', label: 'Courses', hasDropdown: true },
    { id: 'apt360', label: 'APT 360' },
    { id: 'thailand', label: 'Thailand Immersion' },
    { id: 'internship', label: 'Intl. Internship' },
    { id: 'placements', label: 'Placements' },
    { id: 'fees', label: 'Fees & Scholarships' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left focus:outline-none shrink-0"
          >
            <AptLogo darkText />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              if (item.hasDropdown) {
                const isCourseActive = currentPage === 'courses' || currentPage === 'course-detail';
                return (
                  <div key={item.id} className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setCoursesDropdown(!coursesDropdown)}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                        isCourseActive
                          ? 'text-[#0B1F3A] bg-[#F4F7FB]'
                          : 'text-[#475569] hover:text-[#0B1F3A] hover:bg-[#F4F7FB]'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${coursesDropdown ? 'rotate-180' : ''}`} />
                    </button>

                    {coursesDropdown && (
                      <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-white shadow-xl border border-slate-200 p-2 z-50">
                        <button
                          type="button"
                          onClick={() => {
                            setCoursesDropdown(false);
                            navigate('courses');
                          }}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F4F7FB] flex items-center justify-between transition"
                        >
                          <span className="text-xs font-bold text-[#0B1F3A]">View All Diploma Programmes</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
                        </button>
                        <div className="my-1.5 border-t border-slate-100" />
                        {COURSES_DATA.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setCoursesDropdown(false);
                              navigate('course-detail', c.id);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F4F7FB] transition block"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#0B1F3A]">{c.code}</span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#C89B3C]/15 text-[#9A7222]">
                                {c.duration}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#475569] truncate mt-0.5">{c.title}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                    currentPage === item.id
                      ? 'text-[#0B1F3A] bg-[#F4F7FB]'
                      : 'text-[#475569] hover:text-[#0B1F3A] hover:bg-[#F4F7FB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] hover:from-[#B5892E] hover:to-[#C89B3C] text-[#0B1F3A] font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C89B3C]/20 transition"
            >
              Enquire Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="xl:hidden p-2.5 rounded-xl border border-slate-200 text-[#0B1F3A] hover:bg-[#F4F7FB]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between ${
                    currentPage === item.id ? 'bg-[#0B1F3A] text-white' : 'text-[#0B1F3A] hover:bg-[#F4F7FB]'
                  }`}
                >
                  {item.label}
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
                {item.hasDropdown && (
                  <div className="pl-4 mt-1 space-y-1">
                    {COURSES_DATA.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          navigate('course-detail', c.id);
                          setMobileOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0B1F3A]"
                      >
                        <span className="font-bold text-[#0B1F3A]">{c.code}</span> – {c.title}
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
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm"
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
  <footer className="bg-[#0B1F3A] text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        {/* Brand Column */}
        <div>
          <AptLogo darkText={false} />
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            {SITE_CONFIG.tagline} Empowering students in Kolkata and Eastern India since {SITE_CONFIG.established}.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-4 py-2 rounded-lg bg-[#C89B3C] hover:bg-[#D9B25F] text-[#0B1F3A] font-bold text-xs uppercase tracking-wider transition"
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

        {/* Courses */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Diploma Programmes</h4>
          <ul className="space-y-2.5 text-sm">
            {COURSES_DATA.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => navigate('course-detail', c.id)}
                  className="hover:text-[#D9B25F] transition text-left"
                >
                  {c.code} – {c.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Explore APT</h4>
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
                <button
                  type="button"
                  onClick={() => navigate(id)}
                  className="hover:text-[#D9B25F] transition"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Contact */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
            Kolkata Campus
            <AuditBadge auditMode={auditMode} type="verified" label="Verified" />
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D9B25F] shrink-0 mt-1" />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D9B25F] shrink-0" />
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition font-medium">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D9B25F] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition">
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D9B25F] shrink-0" />
              <span>{SITE_CONFIG.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.legalName}), Kolkata. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <span>100% Placement Assistance (Terms Apply)</span>
          <span>•</span>
          <button type="button" onClick={() => navigate('contact')} className="hover:text-white">
            Privacy & Admissions Policy
          </button>
        </div>
      </div>
    </div>
  </footer>
);

const StickyMobileBar = ({ openModal }: { openModal: OpenModalFn }) => (
  <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(11,31,58,0.12)] px-3 py-2">
    <div className="grid grid-cols-3 gap-2">
      <a
        href={SITE_CONFIG.phoneHref}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#F4F7FB] text-[#0B1F3A] text-xs font-bold"
      >
        <Phone className="w-4 h-4 text-[#C89B3C]" />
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
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] text-xs font-bold"
      >
        Enquire
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

// ============================================================================
// 5. REUSABLE INTERACTIVE EXPLORERS (USED ON HOMEPAGE & INNER PAGES)
// ============================================================================

const Apt360Explorer = ({ auditMode, openModal }: { auditMode: boolean; openModal: OpenModalFn }) => {
  const [activeId, setActiveId] = useState(APT360_MODULES[0].id);
  const active = APT360_MODULES.find((m) => m.id === activeId) || APT360_MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Module Selector */}
      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        {APT360_MODULES.map((mod) => {
          const Icon = mod.icon;
          const isSelected = mod.id === activeId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveId(mod.id)}
              className={`w-full text-left p-4 rounded-2xl border transition flex items-center gap-4 ${
                isSelected
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-lg'
                  : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#C89B3C]'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-[#C89B3C] text-[#0B1F3A]' : 'bg-[#F4F7FB] text-[#0B1F3A]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm truncate">{mod.title}</div>
                <div className={`text-xs truncate ${isSelected ? 'text-slate-300' : 'text-[#475569]'}`}>
                  {mod.subtitle}
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#D9B25F]' : 'text-slate-400'}`} />
            </button>
          );
        })}
      </div>

      {/* Right Active Module Detail Panel */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C89B3C]/15 text-[#9A7222] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            {active.readinessTag}
          </span>
          <AuditBadge auditMode={auditMode} type="verified" label="Verified APT 360 Module" />
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0B1F3A] text-[#D9B25F] flex items-center justify-center">
            <ActiveIcon className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0B1F3A]">{active.title}</h3>
            <p className="text-sm text-[#475569]">{active.subtitle}</p>
          </div>
        </div>

        <p className="text-[#475569] leading-relaxed">{active.description}</p>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-3">
            Practical Career Outcomes
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {active.outcomes.map((out, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#F4F7FB] border border-slate-200/60 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-[#0F172A]">{out}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Readiness Timeline */}
        <div className="mt-6 p-4 rounded-2xl bg-[#0B1F3A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#D9B25F] font-semibold uppercase tracking-wider">
              APT 360 Training Readiness
            </div>
            <div className="text-sm text-slate-200 mt-0.5">
              Classroom Foundation → Practical Lab Drills → Industry Certification → Placement Readiness
            </div>
          </div>
          <button
            type="button"
            onClick={() => openModal('enquiry')}
            className="px-4 py-2 rounded-xl bg-[#C89B3C] hover:bg-[#D9B25F] text-[#0B1F3A] text-xs font-bold shrink-0 transition"
          >
            Experience a Demo Class
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. COMPLETE 12-SECTION HOMEPAGE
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

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i === 0 ? TESTIMONIALS_DATA.length - 1 : i - 1));
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i === TESTIMONIALS_DATA.length - 1 ? 0 : i + 1));

  return (
    <div>
      {/* SECTION 1: PREMIUM HERO BANNER */}
      <section className="relative bg-gradient-to-br from-[#0B1F3A] via-[#132D52] to-[#0B1F3A] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C89B3C] blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-sky-400 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D9B25F]/40 text-xs font-semibold text-[#D9B25F] mb-6">
                <Plane className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.tagline}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Build Your Future in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9B25F] to-[#F3DC9B]">
                  Aviation, Travel & Hospitality.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Turn your ambition into a professional career with practical training, international exposure, short-duration diploma programmes and dedicated placement assistance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] hover:from-[#B5892E] hover:to-[#C89B3C] text-[#0B1F3A] font-bold text-sm shadow-lg shadow-[#C89B3C]/25 transition inline-flex items-center gap-2"
                >
                  Explore Courses
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal('callback')}
                  className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm transition inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#D9B25F]" />
                  Talk to a Career Advisor
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D9B25F]" />
                  Established in 2010 • Park Street, Kolkata
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D9B25F]" />
                  For Class 12 Pass-outs & Graduates
                </span>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
                  <SafeImage
                    src={IMAGES.heroMain}
                    alt="Aviation and cabin crew career readiness at APT Advantage"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white text-[#0B1F3A] rounded-2xl p-4 shadow-xl border border-slate-100 max-w-[240px]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#D9B25F] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">15+ Years Legacy</div>
                      <div className="text-[11px] text-[#475569]">100% Placement Assistance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact 6-USP Trust Indicator Strip */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { icon: Briefcase, label: '100% Placement Assistance' },
              { icon: Globe, label: 'Thailand Immersion' },
              { icon: Compass, label: 'APT 360 Practical Lab' },
              { icon: Award, label: 'Scholarships & EMIs' },
              { icon: Clock, label: 'Short-Duration Diplomas' },
              { icon: Plane, label: 'Intl. Paid Internships' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10"
                >
                  <Icon className="w-4 h-4 text-[#D9B25F] shrink-0" />
                  <span className="text-xs font-medium text-slate-100 leading-tight">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY APT ADVANTAGE? (6 PRIMARY USPs) */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The APT Advantage"
            title="Why Choose APT Over Conventional Institutes?"
            subtitle="We go far beyond basic air hostess coaching—combining practical APT 360 skill modules, international exposure, transparent affordability, and dedicated career guidance."
            auditMode={auditMode}
            auditType="verified"
            auditLabel="6 Core USPs"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USPS_DATA.map((usp) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[#C89B3C]/60 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] text-[#D9B25F] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F7FB] text-[#0B1F3A]">
                        {usp.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F3A]">
                      {usp.title}
                      <AuditBadge
                        auditMode={auditMode}
                        type={usp.verified ? 'verified' : 'provisional'}
                        label={usp.verified ? 'Verified' : 'Pending Details'}
                      />
                    </h3>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{usp.shortDesc}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(usp.targetPage)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A7222] hover:text-[#0B1F3A] transition"
                  >
                    {usp.ctaText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPLORE OUR DIPLOMA PROGRAMMES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Short-Duration Diploma Tracks"
            title="Explore Our Diploma Programmes"
            subtitle="Job-ready diplomas designed for Class 12 pass-outs and graduates seeking accelerated entry into aviation, airports, travel, and luxury hospitality."
            auditMode={auditMode}
            auditType="provisional"
            auditLabel="Durations Provisional / Editable"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {COURSES_DATA.map((course) => (
              <div
                key={course.id}
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <SafeImage src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/30 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#C89B3C] text-[#0B1F3A] text-xs font-bold">
                      {course.code}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#0B1F3A] text-xs font-bold">
                      {course.duration} {auditMode ? '(Provisional)' : ''}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold leading-snug">{course.title}</h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F4F7FB] text-[#0B1F3A]">
                        <GraduationCap className="w-3.5 h-3.5 text-[#C89B3C]" />
                        {course.eligibility}
                      </span>
                      {course.scholarshipEmi && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Scholarship & EMI Available
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">Key Learning Areas</div>
                        <ul className="space-y-1.5 text-[#475569]">
                          {course.keyLearning.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">Career Pathways</div>
                        <ul className="space-y-1.5 text-[#475569]">
                          {course.careerPathways.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <ChevronRight className="w-3.5 h-3.5 text-[#0B1F3A] shrink-0 mt-0.5" />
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
                      className="flex-1 py-2.5 px-4 rounded-xl border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white text-xs font-bold transition"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal('enquiry', `${course.code} - ${course.title}`)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-xs transition hover:brightness-95"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Compare Programmes Toggle */}
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowCompare(!showCompare)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F4F7FB] hover:bg-[#E7EEF7] border border-slate-200 text-[#0B1F3A] font-bold text-sm transition"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#C89B3C]" />
              {showCompare ? 'Hide Programme Comparison' : 'Compare All 4 Diploma Programmes'}
            </button>
          </div>

          {showCompare && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                    <th className="p-4">Feature</th>
                    {COURSES_DATA.map((c) => (
                      <th key={c.id} className="p-4">{c.code}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs bg-white">
                  <tr>
                    <td className="p-4 font-bold text-[#0B1F3A]">Provisional Duration</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 font-semibold text-[#9A7222]">{c.duration}</td>
                    ))}
                  </tr>
                  <tr className="bg-[#F4F7FB]/50">
                    <td className="p-4 font-bold text-[#0B1F3A]">Primary Focus</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 text-[#475569]">{c.category}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#0B1F3A]">Thailand Immersion</td>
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
                  <tr className="bg-[#F4F7FB]/50">
                    <td className="p-4 font-bold text-[#0B1F3A]">Placement Assistance</td>
                    {COURSES_DATA.map((c) => (
                      <td key={c.id} className="p-4 font-semibold text-[#0B1F3A]">100% Placement Assistance</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: APT 360 – BEYOND CLASSROOM TRAINING */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Signature Methodology"
            title="APT 360 – Beyond Classroom Training"
            subtitle="Recruiters hire for practical confidence, not just certificates. Explore our hands-on skill modules engineered to make you interview-ready from day one."
          />
          <Apt360Explorer auditMode={auditMode} openModal={openModal} />
        </div>
      </section>

      {/* SECTION 5: THAILAND INTERNATIONAL IMMERSION */}
      <section className="py-20 bg-[#0B1F3A] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-xs font-semibold uppercase tracking-widest text-[#D9B25F] mb-4">
                <Globe className="w-3.5 h-3.5" />
                International Exposure Highlight
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Thailand International Immersion Programme
                <AuditBadge auditMode={auditMode} type="verified" label="Verified USP" />
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                Step beyond the classroom and experience global hospitality and aviation standards firsthand. Our Thailand Immersion Programme gives eligible students international travel exposure, practical industry observation, and cross-cultural confidence.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Global hospitality & service observation',
                  'Cross-cultural communication confidence',
                  'Included in flagship tracks like DASM',
                  'International certificate of participation',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#D9B25F] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('thailand')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm transition hover:brightness-95"
                >
                  Explore Thailand Programme
                </button>
                <button
                  type="button"
                  onClick={() => openModal('enquiry', 'DASM - Diploma in Advanced Service Management')}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
                >
                  Enquire for Eligible Courses
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-2xl overflow-hidden h-56 border border-white/15">
                <SafeImage src={IMAGES.thailand1} alt="Thailand International Immersion experience" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-40 border border-white/15">
                <SafeImage src={IMAGES.thailand2} alt="Bangkok international exposure" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-40 border border-white/15">
                <SafeImage src={IMAGES.thailand3} alt="Cultural immersion in Thailand" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERNATIONAL PAID INTERNSHIP */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F4F7FB] border border-slate-200 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1F3A] text-[#D9B25F] text-xs font-bold uppercase tracking-wider mb-4">
                Career Differentiator
              </div>
              <h2 className="text-3xl font-bold text-[#0B1F3A]">
                International Paid Internship Opportunities
                <AuditBadge auditMode={auditMode} type="provisional" label="Details Verified Upon Enquiry" />
              </h2>
              <p className="mt-3 text-[#475569] leading-relaxed">
                Gain practical international workplace experience and build a globally recognised resume. APT Advantage guides eligible students through international internship pathways across hospitality and service industries.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTERNSHIP_CRITERIA.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200/80">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7222]">{item.label}</div>
                    <div className="text-xs text-[#0F172A] mt-1">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('internship')}
                  className="px-6 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white font-bold text-sm transition"
                >
                  View Internship Framework
                </button>
                <button
                  type="button"
                  onClick={() => openModal('enquiry')}
                  className="px-6 py-3 rounded-xl border border-[#0B1F3A] text-[#0B1F3A] hover:bg-white font-bold text-sm transition"
                >
                  Request Official Details
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3]">
                <SafeImage src={IMAGES.internship} alt="International hospitality workplace exposure" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PLACEMENT ASSISTANCE & STUDENT SUCCESS */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Established Since 2010"
            title="100% Placement Assistance & Career Support"
            subtitle="Our dedicated Placement Assistance Cell works with every eligible student from day one—preparing you for airline, airport, travel, and 5-star hospitality interviews."
            auditMode={auditMode}
            auditType="verified"
            auditLabel="100% Placement Assistance"
          />

          {/* 4-Step Process */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {PLACEMENT_STEPS.map((st) => (
              <div key={st.step} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-3xl font-black text-[#C89B3C]/40 mb-3">{st.step}</div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{st.title}</h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Recruiter Logo Showcase (Placeholder Slots Pending Permission) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">
                  Industry Hiring Sectors & Recruiter Network
                  <AuditBadge auditMode={auditMode} type="provisional" label="Logo Slots Pending Permission" />
                </h3>
                <p className="text-xs text-[#475569]">
                  Verified employer logos will be published here upon written brand authorisation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('placements')}
                className="text-xs font-bold text-[#9A7222] hover:text-[#0B1F3A] inline-flex items-center gap-1"
              >
                Explore Placement Cell <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {RECRUITER_SLOTS.map((slot, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#F4F7FB] border border-dashed border-slate-300 text-center flex flex-col items-center justify-center"
                >
                  <Building2 className="w-6 h-6 text-[#0B1F3A]/50 mb-2" />
                  <div className="text-xs font-bold text-[#0B1F3A]">{slot.name}</div>
                  <div className="text-[10px] text-[#475569] mt-0.5">{slot.sector}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: AFFORDABLE EDUCATION – FEES, SCHOLARSHIPS & EMIs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0B1F3A] to-[#132D52] text-white p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C89B3C]/20 text-[#D9B25F] text-xs font-bold uppercase tracking-wider mb-4">
                  Transparent & Parent-Friendly
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold">
                  Affordable Fees, Merit Scholarships & Flexible EMIs
                </h2>
                <p className="mt-4 text-slate-300 leading-relaxed max-w-2xl">
                  We believe quality aviation and hospitality education should be accessible. APT Advantage offers transparent fee counselling with no hidden charges, merit-based scholarships, and easy monthly EMI plans tailored for families.
                </p>
                <div className="mt-6 flex flex-wrap gap-6 text-sm">
                  <span className="inline-flex items-center gap-2 text-slate-200">
                    <ShieldCheck className="w-5 h-5 text-[#D9B25F]" />
                    100% Transparent Fee Structure
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-200">
                    <Award className="w-5 h-5 text-[#D9B25F]" />
                    Merit & Aptitude Scholarships
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-200">
                    <Calendar className="w-5 h-5 text-[#D9B25F]" />
                    Flexible Monthly EMI Options
                  </span>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => openModal('scholarship')}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm shadow-lg transition hover:brightness-95"
                >
                  Check Your Scholarship Eligibility
                </button>
                <button
                  type="button"
                  onClick={() => navigate('fees')}
                  className="w-full py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
                >
                  Explore Fees & EMI Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: STUDENT TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Student Voices"
            title="Stories From Our Aspiring Professionals"
            subtitle="Hear how APT Advantage’s practical training, grooming, and placement guidance helped students step into global service careers."
            auditMode={auditMode}
            auditType="provisional"
            auditLabel="Sample Demo Testimonials"
          />

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm relative">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-1 text-[#C89B3C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F4F7FB] text-[#0B1F3A] text-xs font-bold">
                  Programme: {TESTIMONIALS_DATA[testimonialIdx].course}
                </span>
              </div>

              <blockquote className="text-lg sm:text-xl text-[#0B1F3A] font-medium leading-relaxed">
                "{TESTIMONIALS_DATA[testimonialIdx].quote}"
              </blockquote>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-[#0B1F3A]">{TESTIMONIALS_DATA[testimonialIdx].name}</div>
                  <div className="text-xs text-[#475569]">{TESTIMONIALS_DATA[testimonialIdx].role}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openModal('video', '', TESTIMONIALS_DATA[testimonialIdx])}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132D52] transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#D9B25F]" />
                    Watch Video ({TESTIMONIALS_DATA[testimonialIdx].videoDuration})
                  </button>
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-[#0B1F3A] hover:bg-[#F4F7FB]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-[#0B1F3A] hover:bg-[#F4F7FB]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Admissions & Career FAQs"
            title="Frequently Asked Questions"
            subtitle="Clear answers for students and parents on eligibility, durations, placement assistance, scholarships, and international exposure."
          />

          <div className="space-y-3">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F4F7FB]/60 transition"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7222] block mb-0.5">
                        {faq.topic}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-[#0B1F3A]">{faq.q}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B1F3A] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#475569] leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CONVERSION SECTION */}
      <section className="py-20 bg-gradient-to-r from-[#0B1F3A] via-[#132D52] to-[#0B1F3A] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-xs font-bold uppercase tracking-widest text-[#D9B25F] mb-4">
            Admissions Open • Park Street, Kolkata
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Your Dream Career Starts With One Step.
          </h2>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Speak with our admission counsellors to choose the right diploma track, check scholarship eligibility, and plan your future in aviation, travel, and hospitality.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm shadow-lg transition hover:brightness-95 inline-flex items-center gap-2"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => openModal('callback')}
              className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm transition inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#D9B25F]" />
              Talk to an Admission Counsellor
            </button>
            <button
              type="button"
              onClick={() => openModal('brochure')}
              className="px-7 py-3.5 rounded-xl bg-white text-[#0B1F3A] hover:bg-slate-100 font-bold text-sm transition inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#C89B3C]" />
              Download Course Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 7. COMPLETE INNER PAGES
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
  <section className="bg-gradient-to-r from-[#0B1F3A] to-[#132D52] text-white py-14 sm:py-18">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {eyebrow && (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#D9B25F] mb-3">
          {eyebrow}
        </span>
      )}
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
        {title}
        {auditType && <AuditBadge auditMode={auditMode} type={auditType} label={auditLabel} />}
      </h1>
      {subtitle && <p className="mt-4 text-slate-300 max-w-3xl text-base sm:text-lg">{subtitle}</p>}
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
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">More Than an Air Hostess Institute</h2>
          <p className="text-[#475569] leading-relaxed">
            Founded in 2010 in the heart of Park Street, Kolkata, APT Advantage was established with a clear purpose: to bridge the gap between academic education and the real-world expectations of domestic and international airlines, airports, travel agencies, and 5-star hotels.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <h3 className="font-bold text-[#0B1F3A] mb-1">Our Vision</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                To be Eastern India’s most trusted gateway to global careers in aviation, travel, and luxury hospitality.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <h3 className="font-bold text-[#0B1F3A] mb-1">Our Mission</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Deliver practical APT 360 training, international immersion, and transparent, affordable career education.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openModal('enquiry')}
            className="px-6 py-3 rounded-xl bg-[#0B1F3A] text-white font-bold text-sm hover:bg-[#132D52] transition"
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

    <section className="py-16 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Park Street Campus"
          title="Practical Training Facilities"
          subtitle="Our Kolkata campus is equipped for hands-on grooming, simulation, and technical reservations training."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Cabin Service Simulation', desc: 'Rehearse passenger boarding, trolley service, and in-flight announcements.' },
            { title: 'Grooming & Styling Studio', desc: 'Dedicated space for executive poise, uniform presentation, and personal branding.' },
            { title: 'GDS / Galileo Computer Lab', desc: 'Hands-on reservation systems training for airline and travel agency careers.' },
            { title: 'Mock Interview Suites', desc: 'Panel interview and group discussion rooms built to mirror airline HR rounds.' },
          ].map((fac, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#D9B25F] flex items-center justify-center font-bold text-sm mb-4">
                0{i + 1}
              </div>
              <h3 className="font-bold text-[#0B1F3A]">{fac.title}</h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">{fac.desc}</p>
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
      <section className="py-16 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-white text-[#475569] border border-slate-200 hover:border-[#C89B3C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                <div className="h-48 relative">
                  <SafeImage src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#C89B3C] text-[#0B1F3A] text-xs font-bold">{course.code}</span>
                    <span className="px-3 py-1 rounded-full bg-white text-[#0B1F3A] text-xs font-bold">{course.duration}</span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1F3A]">{course.title}</h3>
                    <p className="mt-2 text-sm text-[#475569]">{course.tagline}</p>
                    <div className="mt-4 text-xs text-[#0B1F3A] font-semibold">
                      Eligibility: <span className="font-normal text-[#475569]">{course.eligibility}</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('course-detail', course.id)}
                      className="flex-1 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#132D52] transition"
                    >
                      Full Syllabus & Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal('enquiry', `${course.code} - ${course.title}`)}
                      className="flex-1 py-2.5 rounded-xl bg-[#C89B3C] text-[#0B1F3A] text-xs font-bold hover:bg-[#D9B25F] transition"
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
      <section className="bg-gradient-to-r from-[#0B1F3A] to-[#132D52] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('courses')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B25F] hover:underline mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to All Courses
          </button>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#C89B3C] text-[#0B1F3A] text-xs font-bold">{course.code}</span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">
              Provisional Duration: {course.duration}
            </span>
            <AuditBadge auditMode={auditMode} type="provisional" label="Validate Duration Before Launch" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold">{course.title}</h1>
          <p className="mt-3 text-slate-300 max-w-3xl">{course.tagline}</p>
        </div>
      </section>

      <section className="py-16 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">Programme Overview & Curriculum</h2>
              <div className="space-y-4">
                {course.curriculum.map((mod, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200/60">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#9A7222]">{mod.module}</div>
                    <div className="font-bold text-[#0B1F3A] mt-0.5">{mod.title}</div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{mod.topics}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">Included APT 360 Practical Modules</h2>
              <div className="flex flex-wrap gap-2">
                {course.apt360Included.map((m, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-full bg-[#0B1F3A] text-[#D9B25F] text-xs font-semibold">
                    {m}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h3 className="font-bold text-[#0B1F3A] text-sm mb-2">Career Pathways</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {course.careerPathways.map((cp, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#475569]">
                      <CheckCircle2 className="w-4 h-4 text-[#C89B3C]" />
                      <span>{cp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm lg:sticky lg:top-24">
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-1">Enquire for {course.code}</h3>
            <p className="text-xs text-[#475569] mb-5">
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
    <section className="py-16 bg-[#F4F7FB]">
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
            <div key={i} className="rounded-2xl overflow-hidden h-64 border border-slate-200 shadow-sm">
              <SafeImage src={img} alt={`Thailand Immersion Gallery ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="bg-[#F4F7FB] rounded-3xl p-8 border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">Which Programmes Include Thailand Immersion?</h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              The Thailand International Immersion Programme is featured in flagship tracks such as DASM (Diploma in Advanced Service Management) and designated international-exposure batches. Speak with our counsellors for upcoming travel calendars and eligibility.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal('enquiry', 'DASM - Diploma in Advanced Service Management')}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm shrink-0"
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
    <section className="py-16 bg-[#F4F7FB]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-2">Structured Programme Information</h2>
          <p className="text-sm text-[#475569] mb-6">
            To maintain 100% transparency, verified destination, stipend, duration, and visa details are shared directly by our official counselling desk based on current international partner openings.
          </p>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
            {INTERNSHIP_CRITERIA.map((row, idx) => (
              <div key={idx} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">{row.label}</div>
                <div className="sm:col-span-2 text-sm text-[#475569]">{row.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => openModal('enquiry')}
              className="px-6 py-3.5 rounded-xl bg-[#0B1F3A] text-white font-bold text-sm hover:bg-[#132D52] transition"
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
    <section className="py-16 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLACEMENT_STEPS.map((st) => (
            <div key={st.step} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="text-3xl font-black text-[#C89B3C]/40 mb-3">{st.step}</div>
              <h3 className="text-base font-bold text-[#0B1F3A]">{st.title}</h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[#0B1F3A]">Want to Review Recent Placement Outcomes?</h3>
            <p className="text-sm text-[#475569] mt-1">
              Visit our Park Street campus or request a counselling session to view verified alumni records and interview schedules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal('callback')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#C89B3C] to-[#D9B25F] text-[#0B1F3A] font-bold text-sm shrink-0"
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
    <section className="py-16 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-3xl p-7 border border-slate-200">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-3">Why We Share Personalised Fee Plans</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Fee structures depend on the diploma programme you select (DASM, DATM, DCCT, or DHOTM), applicable merit scholarships, and your chosen EMI schedule. Our counsellors provide a clear, written fee breakdown during counselling.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#0F172A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#C89B3C] shrink-0" />
                <span>Merit & aptitude-based scholarship assessment for eligible students.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#C89B3C] shrink-0" />
                <span>Easy monthly EMI and instalment options for parents.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#C89B3C] shrink-0" />
                <span>Zero hidden charges—complete clarity before enrolment.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-7 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Check Your Scholarship Eligibility</h3>
          <p className="text-xs text-[#475569] mb-5">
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
      <section className="py-16 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCourseFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  courseFilter === f
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-white text-[#475569] border border-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {list.map((t) => (
              <div key={t.id} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#F4F7FB] text-[#0B1F3A] text-xs font-bold">{t.course}</span>
                    <div className="flex text-[#C89B3C]">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#0B1F3A] leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-sm text-[#0B1F3A]">{t.name}</div>
                    <div className="text-xs text-[#475569]">{t.role}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal('video', '', t)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#D9B25F]" />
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
    <section className="py-16 bg-[#F4F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl p-7 border border-slate-200 space-y-5">
            <h2 className="text-xl font-bold text-[#0B1F3A]">Official Contact Details</h2>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">Campus Address</div>
                <p className="text-sm text-[#475569] mt-0.5">{SITE_CONFIG.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">Admissions Helpline</div>
                <a href={SITE_CONFIG.phoneHref} className="text-sm font-bold text-[#0B1F3A] hover:text-[#C89B3C]">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">Counselling Hours</div>
                <p className="text-sm text-[#475569] mt-0.5">{SITE_CONFIG.hours}</p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold text-center"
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

          <div className="bg-[#0B1F3A] text-white rounded-3xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D9B25F] mb-1">Easy Connectivity</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Located off Park Street (Mirza Ghalib Street), easily accessible via Park Street Metro Station and major Kolkata bus routes.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-[#0B1F3A] mb-1">Admission Enquiry Form</h2>
          <p className="text-xs text-[#475569] mb-6">
            Submit your details and our Kolkata counselling team will get in touch at your preferred time.
          </p>
          <EnquiryFormCore mode="enquiry" />
        </div>
      </div>
    </section>
  </div>
);

// ============================================================================
// 8. MAIN APPLICATION COMPONENT (CLIENT-SIDE ROUTER)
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
      page === 'course-detail'
        ? `#course-detail/${courseId || selectedCourseId}`
        : page === 'home'
        ? '#home'
        : `#${page}`;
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
        return (
          <CourseDetailPage
            courseId={selectedCourseId}
            navigate={navigate}
            auditMode={auditMode}
          />
        );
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
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] antialiased selection:bg-[#C89B3C]/30">
      <TopUtilityBar auditMode={auditMode} setAuditMode={setAuditMode} />
      <Header currentPage={currentPage} navigate={navigate} openModal={openModal} />

      <main className="flex-1">{renderPage()}</main>

      <Footer navigate={navigate} openModal={openModal} auditMode={auditMode} />
      <StickyMobileBar openModal={openModal} />

      <GlobalModalManager modalState={modalState} onClose={closeModal} />
    </div>
  );
}