import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/eiilm.css';

function AnimatedCounter({ target, className = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={`text-2xl sm:text-3xl md:text-4xl font-black ${className}`}>
      {count}
    </div>
  );
}

const INDUSTRY_LEADERS = [
  {
    quote:
      '“EIILM graduates bring exceptional analytical skills and business acumen to our organization. Their practical approach to problem-solving sets them apart.”',
    name: 'Rajesh Kumar',
    role: 'CEO, TechMahindra',
    image: '/assets/eiilm/why.webp'
  },
  {
    quote:
      '“The quality of EIILM MBA graduates is outstanding. They demonstrate strong leadership potential and adapt quickly to our corporate culture.”',
    name: 'Priya Sharma',
    role: 'VP HR, Infosys',
    image: '/assets/eiilm/why2.jpeg'
  },
  {
    quote:
      '“EIILM has consistently provided us with talented professionals who contribute significantly to our business growth and innovation initiatives.”',
    name: 'Amit Patel',
    role: 'Director, HDFC Bank',
    image: '/assets/eiilm/why3.jpg'
  }
];

const SPECIALIZATIONS = [
  {
    title: 'Marketing & Sales Management',
    image: '/assets/eiilm/specialization.webp',
    points: [
      'Digital marketing & social media strategy',
      'Brand management & consumer behavior',
      'Sales management & CRM systems',
      'Market research & analytics'
    ]
  },
  {
    title: 'Finance & Banking',
    image: '/assets/eiilm/specialization1.webp',
    points: [
      'Investment banking & portfolio management',
      'Corporate finance & risk management',
      'Financial modeling & valuation',
      'Fintech & blockchain applications'
    ]
  },
  {
    title: 'Human Resource Management',
    image: '/assets/eiilm/specialization2.webp',
    points: [
      'Talent acquisition & performance management',
      'Organizational behavior & development',
      'HR analytics & workforce planning',
      'Employee relations & labor laws'
    ]
  },
  {
    title: 'Operations & Supply Chain',
    image: '/assets/eiilm/specialization3.webp',
    points: [
      'Supply chain management & logistics',
      'Quality management & Six Sigma',
      'Project management & lean operations',
      'Process optimization & automation'
    ]
  },
  {
    title: 'International Business',
    image: '/assets/eiilm/specialization4.webp',
    points: [
      'Global trade & export-import management',
      'Cross-cultural management & communication',
      'International finance & foreign exchange',
      'Global market entry strategies'
    ]
  },
  {
    title: 'Data Analytics & AI',
    image: '/assets/eiilm/specialization5.webp',
    points: [
      'Business intelligence & data visualization',
      'Machine learning & predictive analytics',
      'Big data technologies & cloud computing',
      'AI strategy & digital transformation'
    ]
  }
];

const RECRUITERS = [
  { name: 'Amul', logo: '/assets/eiilm/Amulcompany.jpg' },
  { name: 'Bajaj Corp Ltd', logo: '/assets/eiilm/Bajaj_corp_Ltd.png' },
  { name: 'Bandhan Bank', logo: '/assets/eiilm/bandhan.jpg' },
  { name: 'HDFC Bank', logo: '/assets/eiilm/hdfc.jpg' },
  { name: 'ICICI Bank', logo: '/assets/eiilm/ICICI.png' },
  { name: 'Jio', logo: '/assets/eiilm/jio.jpg' },
  { name: 'ITC', logo: '/assets/eiilm/itc.jpg' },
  { name: 'Just Dial', logo: '/assets/eiilm/justdial_logo-sixteen_nine.webp' },
  { name: 'Kent', logo: '/assets/eiilm/kent.jpg' },
  { name: 'Kotak Bank', logo: '/assets/eiilm/kotak.webp' },
  { name: 'Parle', logo: '/assets/eiilm/parle.png' },
  { name: 'Piramal Pharma', logo: '/assets/eiilm/Piramal_Pharma_Limited_Logo.jpg' }
];

const ACHIEVEMENTS = [
  {
    icon: '🏆',
    prefix: 'Ranked Among',
    highlight: 'Top 50 MBA Colleges',
    sub: 'by India Today B-School Rankings',
    year: 'Recognized Excellence'
  },
  {
    icon: '⭐',
    prefix: 'NAAC',
    highlight: 'A+ Accredited Standards',
    sub: 'National Assessment & Academic Excellence',
    year: 'UGC & AICTE Aligned'
  },
  {
    icon: '🎯',
    prefix: 'Best Private B-School',
    highlight: 'in Eastern India',
    sub: 'by Education World Rankings',
    year: 'East India Leadership'
  },
  {
    icon: '💼',
    prefix: 'Excellence in',
    highlight: 'Placement Support',
    sub: 'by Corporate India Awards',
    year: '750+ Hiring Partners'
  },
  {
    icon: '🌟',
    prefix: 'Outstanding',
    highlight: 'Industry Interface',
    sub: 'by ASSOCHAM Education Excellence Awards',
    year: 'Global Exposure'
  }
];

const GALLERY_ITEMS = [
  { src: '/assets/eiilm/banner1.webp', title: 'Modern Campus Architecture', heightClass: 'h-60' },
  { src: '/assets/eiilm/about.webp', title: 'Smart Classrooms', heightClass: 'h-72' },
  { src: '/assets/eiilm/galleryLib.jpg', title: 'Library & Learning Center', heightClass: 'h-56' },
  { src: '/assets/eiilm/gallery3.jpg', title: 'Student Activities', heightClass: 'h-60' },
  { src: '/assets/eiilm/gallery2.jpg', title: 'Industry Interactions', heightClass: 'h-64' },
  { src: '/assets/eiilm/gallery4.jpg', title: 'Campus Events', heightClass: 'h-56' },
  { src: '/assets/eiilm/galsports.webp', title: 'Sports Facilities', heightClass: 'h-72' },
  { src: '/assets/eiilm/galplant.webp', title: 'Green Campus & Plantation', heightClass: 'h-60' },
  { src: '/assets/eiilm/galcul.webp', title: 'Cultural Programs', heightClass: 'h-60' }
];

const STUDENT_STORIES_SLIDES = [
  [
    {
      batch: 'MBA Alumni',
      quote:
        'EIILM transformed my career completely. The industry exposure and practical learning approach helped me secure a dream role at Microsoft.',
      name: 'Rahul Sharma',
      role: 'Product Manager, Microsoft',
      avatar: '/assets/eiilm/programed2.jpg'
    },
    {
      batch: 'MBA Alumni',
      quote:
        'The faculty support and placement assistance at EIILM is exceptional. I am now working with Goldman Sachs in their investment banking division.',
      name: 'Priya Patel',
      role: 'Investment Banker, Goldman Sachs',
      avatar: '/assets/eiilm/programed.jpg'
    }
  ],
  [
    {
      batch: 'MBA Alumni',
      quote:
        'EIILM’s international exposure program gave me a global perspective. Now I am leading digital transformation initiatives at Deloitte.',
      name: 'Amit Kumar',
      role: 'Senior Consultant, Deloitte',
      avatar: '/assets/eiilm/programed4.jpg'
    },
    {
      batch: 'MBA Alumni',
      quote:
        'The entrepreneurship support at EIILM helped me launch my own fintech startup. We have raised Series A funding recently.',
      name: 'Sneha Gupta',
      role: 'Founder, PayNext Solutions',
      avatar: '/assets/eiilm/programed3.jpg'
    }
  ]
];

const EIILM_FAQS = [
  {
    q: 'What are the eligibility criteria for EIILM MBA 2027-28?',
    a: "Candidates must hold a bachelor's degree from a recognized university with minimum 50% marks. Valid CAT/MAT/XAT/CMAT/ATMA scores or equivalent entrance aptitude assessments are accepted."
  },
  {
    q: 'What specializations are available in the MBA program?',
    a: 'We offer specializations in Marketing & Sales, Finance & Banking, Human Resources, Operations & Supply Chain, International Business, and Data Analytics & AI.'
  },
  {
    q: 'What is the placement record of EIILM MBA?',
    a: 'EIILM maintains a 98% placement record with highest package up to ₹25 LPA and 750+ corporate partners across consulting, BFSI, FMCG, and technology.'
  },
  {
    q: 'Does EIILM provide international exposure opportunities?',
    a: 'Yes, EIILM collaborates with international academic and corporate partners for global immersion modules, industry workshops, and cross-border internships.'
  }
];

export default function EiilmLandingPage() {
  const navigate = useNavigate();
  const { settings, submitLead } = useSiteData();
  const admissionSession = settings?.admissionCycle || '2027-28';

  const [industryIdx, setIndustryIdx] = useState(0);
  const [industryHovered, setIndustryHovered] = useState(false);

  const [storySlide, setStorySlide] = useState(0);
  const [storyHovered, setStoryHovered] = useState(false);

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [heroForm, setHeroForm] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    currentLocation: '',
    specialization: ''
  });
  const [modalForm, setModalForm] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    currentLocation: '',
    specialization: ''
  });
  const [submittingForm, setSubmittingForm] = useState('');
  const [formError, setFormError] = useState('');

  // Dynamic SEO Title & Meta Description
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `EIILM Kolkata — MBA Excellence | Admissions ${admissionSession}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      `Apply for EIILM Kolkata MBA Admissions ${admissionSession} with MBA Vidya (Official Admission Partner). 98% placement record, 750+ recruiters, and industry-integrated specializations.`
    );
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [admissionSession]);

  // Industry Leaders auto-slider
  useEffect(() => {
    if (industryHovered) return;
    const timer = setInterval(() => {
      setIndustryIdx((prev) => (prev + 1) % INDUSTRY_LEADERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [industryHovered]);

  // Student Success Stories auto-slider
  useEffect(() => {
    if (storyHovered) return;
    const timer = setInterval(() => {
      setStorySlide((prev) => (prev + 1) % STUDENT_STORIES_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [storyHovered]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const phoneDisplay = '+91 6292 252 486';
  const telHref = 'tel:+916292252486';
  const whatsappUrl = `https://wa.me/916292252486?text=${encodeURIComponent(
    `Hello MBA Vidya, I want to take MBA Admission at EIILM Kolkata for Batch ${admissionSession}.`
  )}`;

  const handleExploreProgram = (specTitle) => {
    setHeroForm((prev) => ({ ...prev, specialization: specTitle }));
    const heroEl = document.getElementById('hero');
    if (heroEl) heroEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLeadSubmit = async (e, formType) => {
    e.preventDefault();
    setFormError('');
    const values = formType === 'modal' ? modalForm : heroForm;
    if (!values.fullName.trim() || !values.phoneNumber.trim()) {
      setFormError('Please fill all required fields.');
      return;
    }

    setSubmittingForm(formType);
    try {
      await submitLead({
        fullName: values.fullName,
        email: values.emailAddress,
        phone: values.phoneNumber,
        location: values.currentLocation,
        specialization: values.specialization,
        program: `EIILM MBA (${admissionSession})`,
        collegeInterest: 'EIILM Kolkata (Eastern Institute for Integrated Learning in Management)',
        sourcePage: '/eiilm',
        sourceForm: formType === 'modal' ? 'eiilmModalLeadForm' : 'eiilmHeroLeadForm'
      });

      try {
        sessionStorage.setItem('leadName', values.fullName.trim());
      } catch {}

      setModalOpen(false);
      navigate(`/thank-you?name=${encodeURIComponent(values.fullName.trim())}&source=eiilm`);
    } catch (err) {
      setFormError(err.message || 'Network error. Please try again.');
    } finally {
      setSubmittingForm('');
    }
  };

  return (
    <div className="eiilm-landing-page min-h-screen">
      {/* Top Partner Utility Strip */}
      <div className="bg-slate-950/95 border-b border-white/10 text-xs py-2 px-4 sm:px-6">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 text-slate-300">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#38bdf8] transition-colors"
          >
            <span>←</span>
            <span>MBA Vidya • Official Admission Partner</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="text-[#f59e0b] font-bold">EIILM ADMISSIONS {admissionSession}</span>
            <span className="text-slate-600">|</span>
            <a href={telHref} className="text-white hover:text-[#38bdf8] font-bold transition-colors">
              {phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ======================= 1. HERO / BANNER ======================= */}
      <header id="hero" className="relative min-h-[92vh] lg:min-h-screen overflow-hidden bg-[#0f172a]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: "url('/assets/eiilm/banner.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/85 via-[#0c4a6e]/60 to-[#0f172a]/90" />

        {/* Animated Particles & Waves */}
        <div className="eiilm-particle eiilm-p1" />
        <div className="eiilm-particle eiilm-p2" />
        <div className="eiilm-particle eiilm-p3" />
        <div className="eiilm-particle eiilm-p4" />
        <div className="eiilm-particle eiilm-p5" />
        <div className="eiilm-particle eiilm-p6" />
        <div className="eiilm-wave eiilm-w1" />
        <div className="eiilm-wave eiilm-w2" />
        <div className="eiilm-wave eiilm-w3" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-10 md:py-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Co-branded EIILM + MBA Vidya Badge */}
              <div className="inline-flex flex-wrap items-center gap-3 sm:gap-4 bg-white border border-white/25 rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 mb-6 sm:mb-8 shadow-xl max-w-full">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <img
                    src="/assets/eiilm/logo.png"
                    alt="EIILM Logo"
                    className="h-10 w-10 sm:h-14 sm:w-14 object-contain rounded-full"
                  />
                  <span className="h-8 sm:h-9 w-[1.5px] bg-slate-200 rounded-full" />
                  <img
                    src="/assets/mba-vidya-logo.png"
                    alt="MBA Vidya Logo"
                    className="h-10 sm:h-12 w-auto object-contain"
                  />
                </div>
                <div className="h-9 w-[1.5px] bg-slate-200 rounded-full hidden sm:block" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Official Admission Partner
                  </span>
                  <span className="text-xs sm:text-sm text-[#b45309] tracking-wide font-bold mt-0.5">
                    MBA Admissions • Batch {admissionSession}
                  </span>
                </div>
              </div>

              <h1 className="text-[clamp(2rem,5vw,3.75rem)] font-black leading-[1.15] mb-5 text-white">
                Shape Your Future with{' '}
                <span className="inline-block bg-gradient-to-r from-[#38bdf8] to-[#f59e0b] bg-clip-text text-transparent">
                  EIILM MBA
                </span>
              </h1>

              <p className="text-white/85 text-base sm:text-lg md:text-xl leading-relaxed mb-7 max-w-2xl">
                Join Kolkata&apos;s leading business school with industry-integrated curriculum,
                global exposure, and exceptional placement records.
              </p>

              <ul className="mb-8 space-y-3 text-white/90 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="text-[#10b981] text-lg font-bold mt-0.5">✓</span>
                  <span>100% Placement Assistance with Fortune 500 &amp; top Indian companies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#10b981] text-lg font-bold mt-0.5">✓</span>
                  <span>Industry-integrated curriculum with live corporate projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#10b981] text-lg font-bold mt-0.5">✓</span>
                  <span>Global exposure through international partnerships</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold text-base eiilm-shadow-glow hover:brightness-110 transition cursor-pointer"
                >
                  Download Brochure
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-2xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition text-center"
                >
                  I Want To Take MBA Admission
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl">
                <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4">
                  <AnimatedCounter target={2500} className="text-[#38bdf8]" />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1.5 font-medium">
                    Highest Package (₹ in K)
                  </div>
                </div>
                <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4">
                  <AnimatedCounter target={98} className="text-[#f59e0b]" />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1.5 font-medium">
                    Placement Rate (%)
                  </div>
                </div>
                <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4">
                  <AnimatedCounter target={750} className="text-[#10b981]" />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1.5 font-medium">
                    Corporate Partners
                  </div>
                </div>
              </div>
            </div>

            {/* Right Application Form */}
            <div className="mt-4 lg:mt-0">
              <div className="eiilm-glass-card rounded-3xl p-6 sm:p-8 eiilm-shadow-glow">
                <div className="bg-gradient-to-r from-[#0ea5e9] to-[#d97706] rounded-2xl -mt-10 sm:-mt-12 mb-6 sm:mb-7 px-6 py-5 eiilm-shadow-warm">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Apply For MBA {admissionSession}
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm mt-1">
                    Secure your seat in Kolkata&apos;s top industry-integrated MBA program
                  </p>
                </div>

                {formError && !modalOpen && (
                  <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-500/20 border border-red-400/50 text-red-100 text-sm">
                    {formError}
                  </div>
                )}

                <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'hero')}>
                  <input
                    name="fullName"
                    value={heroForm.fullName}
                    onChange={(e) => setHeroForm({ ...heroForm, fullName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#0ea5e9]/30 font-medium"
                    placeholder="Full Name *"
                    required
                  />
                  <input
                    type="email"
                    name="emailAddress"
                    value={heroForm.emailAddress}
                    onChange={(e) => setHeroForm({ ...heroForm, emailAddress: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#0ea5e9]/30 font-medium"
                    placeholder="Email Address *"
                    required
                  />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={heroForm.phoneNumber}
                    onChange={(e) => setHeroForm({ ...heroForm, phoneNumber: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#0ea5e9]/30 font-medium"
                    placeholder="Phone Number *"
                    required
                  />
                  <input
                    type="text"
                    name="currentLocation"
                    value={heroForm.currentLocation}
                    onChange={(e) => setHeroForm({ ...heroForm, currentLocation: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#0ea5e9]/30 font-medium"
                    placeholder="Current Location *"
                    required
                  />
                  <input
                    type="text"
                    name="specialization"
                    value={heroForm.specialization}
                    onChange={(e) => setHeroForm({ ...heroForm, specialization: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#0ea5e9]/30 font-medium"
                    placeholder="Your Specialization *"
                    required
                  />
                  <button
                    type="submit"
                    disabled={submittingForm === 'hero'}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] font-bold text-base text-white eiilm-shadow-warm hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                  >
                    {submittingForm === 'hero' ? 'Submitting Application...' : 'Submit Application'}
                  </button>
                </form>

                <p className="text-xs text-white/70 mt-4 text-center">
                  By submitting, you agree to receive information from MBA Vidya regarding EIILM
                  MBA programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ======================= 2. WHY EIILM + INDUSTRY LEADERS ======================= */}
      <section id="why-eiilm" className="bg-white text-[#0f172a] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Why Choose EIILM */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4 text-[#0f172a]">
                Why Choose <span className="text-[#0284c7]">EIILM MBA?</span>
              </h2>
              <div className="h-1 w-40 bg-gradient-to-r from-[#0ea5e9] to-[#d97706] mb-6 rounded-full" />

              <p className="text-slate-700 text-base sm:text-lg font-semibold mb-6 leading-relaxed">
                EIILM Kolkata stands as a beacon of excellence in management education, offering
                industry-integrated MBA programs that bridge academia and global business.
              </p>

              <ul className="space-y-4 text-slate-700 text-base">
                <li className="flex gap-3">
                  <span className="text-[#10b981] font-bold text-lg">✔</span>
                  <span>NAAC accredited standards with UGC recognition and AICTE approval</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#10b981] font-bold text-lg">✔</span>
                  <span>Ranked among top 50 MBA colleges in India by leading surveys</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#10b981] font-bold text-lg">✔</span>
                  <span>Industry-veteran faculty with global corporate experience</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#10b981] font-bold text-lg">✔</span>
                  <span>State-of-the-art campus with modern learning facilities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#10b981] font-bold text-lg">✔</span>
                  <span>Strong alumni network across Fortune 500 companies</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold hover:brightness-110 transition cursor-pointer"
                >
                  Download Brochure
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-slate-300 text-[#0f172a] font-semibold hover:bg-slate-50 transition"
                >
                  I Want To Take MBA Admission
                </a>
              </div>
            </div>

            {/* Right: Industry Leaders Speak */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black mb-4 text-[#0f172a]">
                Industry Leaders <span className="text-[#b45309]">Speak</span>
              </h3>
              <div className="h-1 w-36 bg-gradient-to-r from-[#d97706] to-[#0ea5e9] mb-6 rounded-full" />

              <div
                onMouseEnter={() => setIndustryHovered(true)}
                onMouseLeave={() => setIndustryHovered(false)}
              >
                <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#0ea5e9] to-[#d97706] text-white eiilm-shadow-glow border border-white/20 min-h-[230px] flex flex-col justify-between">
                  <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white">
                    {INDUSTRY_LEADERS[industryIdx].quote}
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <img
                      src={INDUSTRY_LEADERS[industryIdx].image}
                      alt={INDUSTRY_LEADERS[industryIdx].name}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white/80 shrink-0"
                    />
                    <div>
                      <div className="font-bold text-base sm:text-lg text-white">
                        {INDUSTRY_LEADERS[industryIdx].name}
                      </div>
                      <div className="text-white/85 text-sm">
                        {INDUSTRY_LEADERS[industryIdx].role}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dots */}
                <div className="mt-6 flex items-center gap-3 justify-center">
                  {INDUSTRY_LEADERS.map((leader, idx) => (
                    <button
                      key={leader.name}
                      type="button"
                      aria-label={`Show testimonial from ${leader.name}`}
                      onClick={() => setIndustryIdx(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === industryIdx
                          ? 'w-7 bg-[#0284c7]'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 3. PROMO POSTER ======================= */}
      <section className="bg-gradient-to-r from-[#38bdf8] to-[#f59e0b] py-4 sm:py-6">
        <div className="container mx-auto px-4 sm:px-6 flex justify-center">
          <img
            src="/assets/eiilm/poster.jpg"
            alt="EIILM MBA Promotion"
            className="w-full max-w-6xl rounded-2xl shadow-2xl object-cover"
          />
        </div>
      </section>

      {/* ======================= 4. MBA SPECIALIZATIONS ======================= */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-[#0f172a] to-[#0c4a6e]">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-white">
            MBA{' '}
            <span className="bg-gradient-to-r from-[#38bdf8] to-[#f59e0b] bg-clip-text text-transparent">
              Specializations
            </span>
          </h2>
          <p className="text-center text-slate-300 max-w-3xl mx-auto text-base sm:text-lg mb-12">
            Choose from industry-focused specializations designed to meet current market demands.
          </p>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SPECIALIZATIONS.map((spec) => (
              <div
                key={spec.title}
                className="eiilm-spec-card bg-white rounded-3xl overflow-hidden eiilm-shadow-glow"
              >
                <div className="p-6 sm:p-7 flex flex-col h-full">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-5">
                    <img
                      src={spec.image}
                      alt={spec.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="eager"
                    />
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-3">{spec.title}</h3>

                  <ul className="space-y-2.5 text-slate-600 mb-6 text-sm sm:text-base flex-1">
                    {spec.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="text-[#10b981] font-bold mt-0.5">✔</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleExploreProgram(spec.title)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold hover:brightness-110 transition cursor-pointer"
                  >
                    EXPLORE PROGRAM
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 5. MBA PROGRAM DETAILS ======================= */}
      <section id="program-details" className="bg-white text-[#0f172a] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center text-[#0f172a] mb-4">
            MBA Program Details
          </h2>
          <p className="text-center text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-12">
            Comprehensive 2-year MBA program designed to create future business leaders for Batch{' '}
            {admissionSession}.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center p-6 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-r from-[#0ea5e9] to-[#d97706] rounded-2xl flex items-center justify-center text-3xl">
                🎓
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#075985] mb-3">Duration</h3>
              <p className="text-slate-700 leading-relaxed">
                Full-time 2-year MBA program with 4 semesters of intensive learning and practical
                corporate exposure.
              </p>
            </div>

            <div className="text-center p-6 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-r from-[#d97706] to-[#0ea5e9] rounded-2xl flex items-center justify-center text-3xl">
                📋
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#78350f] mb-3">
                Admission Process
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Merit-based admission through CAT/MAT/XAT/ATMA scores followed by group discussion
                and personal interview.
              </p>
            </div>

            <div className="text-center p-6 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded-2xl flex items-center justify-center text-3xl">
                ⭐
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#10b981] mb-3">
                Program Features
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Industry internships, live projects, international exposure, and comprehensive
                placement support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 6. RECRUITERS MARQUEE ======================= */}
      <section className="relative bg-white text-[#0f172a] py-16 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black mb-3 text-[#0f172a]">
              Our Recruitment <span className="text-[#0284c7]">Partners</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              EIILM Alumni are placed at leading organizations worldwide
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:flex items-center justify-center text-white bg-gradient-to-r from-[#0ea5e9] to-[#d97706] px-7 py-4 font-bold rounded-tr-2xl rounded-bl-2xl absolute -left-3 top-1/2 -translate-y-1/2 eiilm-shadow-glow z-10">
              Top Recruiters
            </div>

            <div className="eiilm-recruiter-marquee rounded-3xl border-2 border-slate-200 shadow-lg">
              <div className="eiilm-recruiter-track">
                {[0, 1].map((dup) => (
                  <div key={dup} className="eiilm-recruiter-group" aria-hidden={dup === 1}>
                    {RECRUITERS.map((r) => (
                      <div key={`${dup}-${r.name}`} className="eiilm-recruiter-item">
                        <img src={r.logo} alt={r.name} loading="eager" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold hover:brightness-110 transition cursor-pointer w-full sm:w-auto"
              >
                Download Placement Report
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-slate-300 text-[#0f172a] font-semibold hover:bg-slate-50 transition w-full sm:w-auto"
              >
                I Want To Take MBA Admission
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 7. AWARDS & RECOGNITION ======================= */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-center text-3xl sm:text-4xl font-black text-[#0f172a] mb-3">
            Awards &amp; <span className="text-[#b45309]">Recognition</span>
          </h2>
          <p className="text-center text-slate-600 text-base sm:text-lg mb-10">
            EIILM&apos;s journey of management education excellence and recognition
          </p>

          <div className="eiilm-achievements-marquee rounded-3xl border-2 border-slate-200 shadow-lg">
            <div className="eiilm-achievements-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="eiilm-achievements-group" aria-hidden={dup === 1}>
                  {ACHIEVEMENTS.map((a) => (
                    <div key={`${dup}-${a.highlight}`} className="eiilm-achievement-card">
                      <div className="text-4xl sm:text-5xl shrink-0">{a.icon}</div>
                      <div className="text-left">
                        <div className="text-base sm:text-lg leading-snug text-slate-900 font-bold">
                          {a.prefix}
                          <br />
                          <strong className="font-black text-[#0f172a]">{a.highlight}</strong>
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600 mt-1">{a.sub}</div>
                        <div className="text-xs sm:text-sm text-[#0284c7] font-extrabold mt-1.5">
                          {a.year}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 8. PLACEMENT STATISTICS ======================= */}
      <section className="bg-gradient-to-r from-[#0c4a6e] to-[#451a03] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center text-white mb-12">
            Placement Statistics
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="eiilm-glass-card rounded-3xl p-7 text-center">
              <div className="text-4xl sm:text-5xl font-black text-[#f59e0b] mb-3">₹25 LPA</div>
              <p className="text-white/85 text-base sm:text-lg">Highest Package Offered</p>
            </div>
            <div className="eiilm-glass-card rounded-3xl p-7 text-center">
              <div className="text-4xl sm:text-5xl font-black text-[#38bdf8] mb-3">98%</div>
              <p className="text-white/85 text-base sm:text-lg">Placement Success Rate</p>
            </div>
            <div className="eiilm-glass-card rounded-3xl p-7 text-center">
              <div className="text-4xl sm:text-5xl font-black text-[#10b981] mb-3">750+</div>
              <p className="text-white/85 text-base sm:text-lg">Corporate Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 9. CAMPUS GALLERY ======================= */}
      <section id="gallery" className="bg-white text-[#0f172a] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 text-[#0f172a]">
                Campus <span className="text-[#0284c7]">Life</span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Experience the vibrant campus culture and world-class facilities
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="inline-block w-3 h-3 rounded-full bg-[#0ea5e9]" />
              <span className="inline-block w-3 h-3 rounded-full bg-[#d97706]" />
              <span className="inline-block w-3 h-3 rounded-full bg-[#10b981]" />
            </div>
          </div>

          <div className="eiilm-campus-gallery">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="eiilm-gallery-item text-left"
              >
                <figure>
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full ${item.heightClass} object-cover`}
                    loading="eager"
                  />
                  <figcaption>{item.title}</figcaption>
                </figure>
              </button>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold hover:brightness-110 transition"
            >
              Schedule Campus Visit ({admissionSession})
            </a>
          </div>
        </div>
      </section>

      {/* ======================= 10. MEDIA & STUDENT SUCCESS STORIES ======================= */}
      <section className="py-16 md:py-20 bg-slate-50 text-[#0f172a]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: EIILM In Media */}
            <div>
              <h2 className="text-3xl font-black mb-6 text-[#0f172a]">
                EIILM <span className="text-slate-600">In Media</span>
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="eiilm-news-card">
                  <img
                    src="/assets/eiilm/news1.jpg"
                    alt="Top MBA College"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="eiilm-news-card">
                  <img
                    src="/assets/eiilm/news2.jpg"
                    alt="Excellence Award"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            </div>

            {/* Right: Student Success Stories */}
            <div
              className="flex flex-col"
              onMouseEnter={() => setStoryHovered(true)}
              onMouseLeave={() => setStoryHovered(false)}
            >
              <h2 className="text-3xl font-black mb-6 lg:text-right text-[#0f172a]">
                <span className="text-[#0284c7]">Student</span>{' '}
                <span className="text-slate-600">Success Stories</span>
              </h2>

              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${storySlide * 100}%)` }}
                >
                  {STUDENT_STORIES_SLIDES.map((pair, sIdx) => (
                    <div key={sIdx} className="w-full shrink-0">
                      <div className="grid sm:grid-cols-2 gap-6">
                        {pair.map((student) => (
                          <div key={student.name} className="flex items-start gap-3">
                            <img
                              src={student.avatar}
                              alt={student.name}
                              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-4 ring-white shadow-md shrink-0"
                              loading="eager"
                            />
                            <div className="eiilm-testimonial-content bg-white rounded-2xl p-5 shadow-md flex-1">
                              <div className="eiilm-testimonial-badge mb-3">{student.batch}</div>
                              <p className="text-slate-700 leading-relaxed mb-3 text-sm">
                                {student.quote}
                              </p>
                              <div>
                                <div className="font-bold text-slate-900 text-sm">
                                  {student.name}
                                </div>
                                <div className="text-slate-500 text-xs">{student.role}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dots */}
                <div className="mt-6 flex items-center justify-center gap-3">
                  {STUDENT_STORIES_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Student success slide ${idx + 1}`}
                      onClick={() => setStorySlide(idx)}
                      className={`h-3 rounded-full transition-all cursor-pointer ${
                        idx === storySlide
                          ? 'w-7 bg-[#0ea5e9]'
                          : 'w-3 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 11. FAQs ======================= */}
      <section className="bg-gradient-to-r from-[#0284c7]/30 to-[#b45309]/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-black text-center text-white mb-10">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {EIILM_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="eiilm-faq-card eiilm-glass-card rounded-2xl p-5"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer select-none text-base sm:text-lg font-semibold text-white">
                  <span>{faq.q}</span>
                  <span className="eiilm-faq-icon inline-flex w-8 h-8 rounded-full bg-white/10 items-center justify-center transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <div className="pt-3 text-white/80 leading-relaxed text-sm sm:text-base">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 12. FOOTER ======================= */}
      <footer className="bg-[#0f172a] py-10 border-t border-white/15">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-white/60 text-xs sm:text-sm">
              © {new Date().getFullYear()} EIILM Kolkata • Official Admission Partner: MBA Vidya |
              Shaping Future Business Leaders
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
              <Link to="/" className="text-white/70 hover:text-white transition-colors">
                MBA Vidya Home
              </Link>
              <a href={telHref} className="text-white/70 hover:text-white transition-colors">
                {phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-[#38bdf8] hover:text-white font-semibold transition-colors cursor-pointer"
              >
                Apply Now ({admissionSession})
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ======================= GALLERY LIGHTBOX ======================= */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-lg cursor-pointer"
            >
              ✕
            </button>
            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center text-2xl cursor-pointer"
              >
                ‹
              </button>
              <img
                src={GALLERY_ITEMS[lightboxIdx].src}
                alt={GALLERY_ITEMS[lightboxIdx].title}
                className="max-h-[78vh] max-w-full rounded-2xl shadow-2xl object-contain bg-white"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center text-2xl cursor-pointer"
              >
                ›
              </button>
            </div>
            <div className="mt-3 text-white font-bold text-base">
              {GALLERY_ITEMS[lightboxIdx].title}
            </div>
          </div>
        </div>
      )}

      {/* ======================= BROCHURE / APPLY MODAL ======================= */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[75] overflow-y-auto bg-black/75 backdrop-blur-sm flex justify-center items-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg mx-auto bg-[#0f172a] rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl mt-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl leading-none cursor-pointer"
            >
              &times;
            </button>

            <div className="bg-gradient-to-r from-[#0ea5e9] to-[#d97706] rounded-2xl -mt-12 mb-6 px-6 py-5 shadow-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Apply For EIILM MBA {admissionSession}
              </h3>
              <p className="text-white/90 text-xs sm:text-sm mt-1">
                Fill out the form to get instant brochure &amp; admission access
              </p>
            </div>

            {formError && (
              <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-500/20 border border-red-400/50 text-red-100 text-sm">
                {formError}
              </div>
            )}

            <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'modal')}>
              <input
                name="fullName"
                value={modalForm.fullName}
                onChange={(e) => setModalForm({ ...modalForm, fullName: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-transparent focus:border-[#0ea5e9] focus:outline-none"
                placeholder="Full Name *"
                required
              />
              <input
                type="email"
                name="emailAddress"
                value={modalForm.emailAddress}
                onChange={(e) => setModalForm({ ...modalForm, emailAddress: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-transparent focus:border-[#0ea5e9] focus:outline-none"
                placeholder="Email Address *"
                required
              />
              <input
                type="tel"
                name="phoneNumber"
                value={modalForm.phoneNumber}
                onChange={(e) => setModalForm({ ...modalForm, phoneNumber: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-transparent focus:border-[#0ea5e9] focus:outline-none"
                placeholder="Phone Number *"
                required
              />
              <input
                type="text"
                name="currentLocation"
                value={modalForm.currentLocation}
                onChange={(e) => setModalForm({ ...modalForm, currentLocation: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-transparent focus:border-[#0ea5e9] focus:outline-none"
                placeholder="Current Location *"
                required
              />
              <input
                type="text"
                name="specialization"
                value={modalForm.specialization}
                onChange={(e) => setModalForm({ ...modalForm, specialization: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/95 text-[#0f172a] border border-transparent focus:border-[#0ea5e9] focus:outline-none"
                placeholder="Your Specialization *"
                required
              />
              <button
                type="submit"
                disabled={submittingForm === 'modal'}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] font-bold text-base text-white eiilm-shadow-warm hover:brightness-110 transition cursor-pointer disabled:opacity-60"
              >
                {submittingForm === 'modal' ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>

            <p className="text-xs text-white/70 mt-5 text-center">
              By submitting, you agree to receive information about EIILM Kolkata MBA programs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
