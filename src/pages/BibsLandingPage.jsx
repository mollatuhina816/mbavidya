import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/bibs.css';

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
          const duration = 1800;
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
    <div ref={ref} className={`text-2xl sm:text-3xl font-black text-white ${className}`}>
      {count}
    </div>
  );
}

const CORPORATE_SPEAK = [
  {
    quote:
      '“The true elements of success are Passion, Hardwork and Determination. That is the PhD you need to succeed.”',
    name: 'Mr. Chandrashekhar Ghosh',
    role: 'MD and CEO, Bandhan Bank',
    image: '/assets/bibs/Chandrashekhar.jpg'
  },
  {
    quote:
      '“BIBS is doing a phenomenal job by educating students through industry. The students displayed a keen sense of enquiry which reflected their intelligence, knowledge and maturity. I wish BIBS and the students success.”',
    name: 'Mr. Sanjay Budhia',
    role: 'Managing Director, Patton Group',
    image: '/assets/bibs/sanjay.jpg'
  },
  {
    quote:
      '“BIBS students are wonderful. They have been mentored and groomed to very high standards and I am sure they will excel in their careers.”',
    name: 'Mr. Sandipan Chakraborty',
    role: 'Chairman & MD, TM International Logistics Ltd.',
    image: '/assets/bibs/sandip.jpg'
  }
];

const PROGRAM_DETAILS = [
  {
    title: 'Duration',
    items: ['Full-time, 2-year MBA program with structured corporate exposure.']
  },
  {
    title: 'Admissions Now Open',
    items: ['Fill out the form to receive the 2026-27 brochure and program overview.']
  },
  {
    title: 'Application Window',
    items: ['Apply online; our MBA Vidya advisory desk will guide you through each step.']
  },
  {
    title: 'Program Highlights',
    items: [
      'Corporate tie-ups and guest lectures from industry leaders.',
      'Hands-on projects to build portfolio-ready outcomes.',
      'Experienced faculty with strong industry networks.'
    ]
  },
  {
    title: 'Admission Criteria',
    items: [
      'Graduate degree with a valid CAT/XAT/MAT score, or take our aptitude test.',
      'Shortlisted candidates appear for a personal interview.'
    ]
  },
  {
    title: 'Benefits of an MBA with Us',
    items: [
      'Research-led modules and contemporary electives.',
      'Global exposure opportunities with academic partners.',
      'Robust placement support with leading recruiters.'
    ]
  }
];

const BIBS_COURSES = [
  {
    title: 'MBA-PGPBM (Post Graduate Program in Business Management)',
    shortName: 'MBA-PGPBM',
    image: '/assets/bibs/courses1.jpg',
    points: [
      'Full-time MBA affiliated to Vidyasagar University.',
      'Multiple certifications + CII co-certification.',
      'CRISIL A** recognition in West Bengal.',
      'Career services & interview prep tracks.'
    ]
  },
  {
    title: 'MBA-PGPDM (Post Graduate Program in Digital Marketing)',
    shortName: 'MBA-PGPDM (Digital Marketing)',
    image: '/assets/bibs/courses2.jpg',
    points: [
      'DMI Pro certification & globally curated syllabus.',
      'Mentorship from digital industry experts.',
      'International internships (stipend up to ₹1.75L/mo).',
      'Hands-on growth & brand labs.'
    ]
  },
  {
    title: 'MBA-PGPEX (Executive Management)',
    shortName: 'MBA-PGPEX (Executive Management)',
    image: '/assets/bibs/courses3.jpg',
    points: [
      'NAAC aligned; recognized by UGC/MHRD.',
      'Executive-mode training for working professionals.',
      'Multiple certifications + hybrid weekend classes.',
      'Leadership & strategy immersions.'
    ]
  },
  {
    title: 'MBA in Finance (Specialization)',
    shortName: 'MBA in Finance',
    image: '/assets/bibs/courses4.jpg',
    points: [
      'Financial modelling, markets & analytics.',
      'Live projects with BFSI partners.',
      'Global tools & certifications guidance.',
      'Career-prep bootcamps.'
    ]
  },
  {
    title: 'MBA in Marketing (Specialization)',
    shortName: 'MBA in Marketing',
    image: '/assets/bibs/courses5.jpg',
    points: [
      'Brand management, product & growth labs.',
      'Consumer insights, digital & performance.',
      'Live industry case sprints.',
      'Internships with leading brands.'
    ]
  },
  {
    title: 'MBA in HR & Operations (Specialization)',
    shortName: 'MBA in HR & Operations',
    image: '/assets/bibs/courses6.jpg',
    points: [
      'People analytics & organization development.',
      'Lean & Six-Sigma concepts in operations.',
      'Work-integrated learning with partner firms.',
      'Placement guidance & mock assessments.'
    ]
  }
];

const RECRUITERS = [
  { name: 'Emami', logo: '/assets/bibs/Emami.webp' },
  { name: 'Google', logo: '/assets/bibs/google.png' },
  { name: 'HDFC Bank', logo: '/assets/bibs/hdfc.jpg' },
  { name: 'Heinz', logo: '/assets/bibs/Heinz.png' },
  { name: 'HUL', logo: '/assets/bibs/hul.png' },
  { name: 'Accenture', logo: '/assets/bibs/Accenture.png' },
  { name: 'Deloitte', logo: '/assets/bibs/Deloitte.png' },
  { name: 'HSBC', logo: '/assets/bibs/HSBC.jpg' },
  { name: 'Amazon', logo: '/assets/bibs/Amazon.jpg' },
  { name: 'TCS', logo: '/assets/bibs/tcs.png' }
];

const AWARDS = [
  {
    prefix: 'Ranked Amongst',
    highlight: '10 Best Institutes for Finance Studies',
    sub: 'by The Knowledge Review',
    year: 'Recognized Excellence'
  },
  {
    prefix: 'Graded',
    highlight: 'A** Business School',
    sub: 'As the only Business School in West Bengal',
    year: 'By CRISIL'
  },
  {
    prefix: 'Ranked',
    highlight: '5th Best in East India',
    sub: 'by The Times of India B-School Survey for consecutive years',
    year: 'Times B-School Survey'
  },
  {
    prefix: 'Ranked',
    highlight: '2nd Best in Kolkata',
    sub: 'by The Times of India B-School Survey for consecutive years',
    year: 'Times B-School Survey'
  },
  {
    prefix: 'Awarded',
    highlight: 'Best Education Brand',
    sub: 'by The Economic Times',
    year: 'ET Best Brands'
  }
];

const GALLERY_ITEMS = [
  { src: '/assets/bibs/convocation.jpg', title: 'Convocation Day', heightClass: 'h-60' },
  { src: '/assets/bibs/campus.webp', title: 'Campus Library', heightClass: 'h-80' },
  { src: '/assets/bibs/seminar.jpg', title: 'Seminar & Workshops', heightClass: 'h-56' },
  { src: '/assets/bibs/recruit.webp', title: 'Recruiter Connects', heightClass: 'h-60' },
  { src: '/assets/bibs/study.webp', title: 'Case Study Presentations', heightClass: 'h-64' },
  { src: '/assets/bibs/teamactivity.webp', title: 'Team Activities', heightClass: 'h-56' },
  { src: '/assets/bibs/faculty.jpg', title: 'Faculty Interactions', heightClass: 'h-80' },
  { src: '/assets/bibs/poster1.webp', title: 'Campus Spaces', heightClass: 'h-60' },
  { src: '/assets/bibs/club.webp', title: 'Student Clubs', heightClass: 'h-60' }
];

const STUDENT_SPEAK_SLIDES = [
  [
    {
      batch: 'MBA Alumni',
      quote:
        'BIBS helped a lot in developing soft skills, and the faculty members were very supportive. They helped solve every challenge we faced throughout the program.',
      name: 'Soumyadipta Rakshit',
      company: 'Decathlon',
      avatar: '/assets/bibs/Soumyadipta.jpg'
    },
    {
      batch: 'MBA Alumni',
      quote:
        'It has been a learning-for-life experience with great faculty members and corporate mentors. I have been placed in Nestle.',
      name: 'Sabyasachi Majumder',
      company: 'Nestle',
      avatar: '/assets/bibs/sabyasachi.jpg'
    }
  ],
  [
    {
      batch: 'MBA Alumni',
      quote:
        'Case-based learning and frequent corporate connects made a huge difference. The placement team is relentless and supportive.',
      name: 'Arjun Mehta',
      company: 'ITC',
      avatar: '/assets/eiilm/programed2.jpg'
    },
    {
      batch: 'MBA Alumni (MBA-BM)',
      quote:
        'I, Aditya Das of Bengal Institute of Business Studies (MBA-BM), have bagged a Pre-Placement Offer from Dabur India Ltd.',
      name: 'Aditya Das',
      company: 'Dabur',
      avatar: '/assets/bibs/aditya.jpg'
    }
  ]
];

const BIBS_FAQS = [
  {
    q: 'What is the eligibility for the BIBS MBA 2026-27 program?',
    a: 'Graduates from a recognized university in any discipline are eligible. Final-year undergraduate students may also apply.'
  },
  {
    q: 'What specializations can I choose at BIBS Kolkata?',
    a: 'BIBS offers MBA-PGPBM, MBA-PGPDM (Digital Marketing), MBA-PGPEX (Executive), Finance, Marketing, Business Analytics, and HR & Operations.'
  },
  {
    q: 'Is there dedicated placement support?',
    a: 'Yes — BIBS provides structured career services, mock interviews, corporate mentorship, live projects, internships, and connects with 500+ recruiters.'
  },
  {
    q: 'How does MBA Vidya assist with BIBS Admissions 2026-27?',
    a: 'As an Official Admission Partner, MBA Vidya offers free 1-on-1 counselling, brochure access, entrance test & interview guidance, and fast-track application support.'
  }
];

export default function BibsLandingPage() {
  const navigate = useNavigate();
  const { settings, submitLead } = useSiteData();
  const admissionSession = settings?.admissionCycle || '2026-27';

  const [corpIdx, setCorpIdx] = useState(0);
  const [corpHovered, setCorpHovered] = useState(false);

  const [speakSlide, setSpeakSlide] = useState(0);
  const [speakHovered, setSpeakHovered] = useState(false);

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
    document.title = `BIBS Kolkata — Bengal Institute of Business Studies | MBA Admissions ${admissionSession}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      `Apply for BIBS Kolkata MBA Admissions ${admissionSession} through MBA Vidya (Official Admission Partner). CRISIL A** graded B-School, 500+ recruiters, ₹13.6 LPA highest CTC.`
    );
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [admissionSession]);

  // Corporate Speak auto-slider
  useEffect(() => {
    if (corpHovered) return;
    const timer = setInterval(() => {
      setCorpIdx((prev) => (prev + 1) % CORPORATE_SPEAK.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [corpHovered]);

  // Student Speak auto-slider
  useEffect(() => {
    if (speakHovered) return;
    const timer = setInterval(() => {
      setSpeakSlide((prev) => (prev + 1) % STUDENT_SPEAK_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [speakHovered]);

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
    `Hello MBA Vidya, I want to take MBA Admission at BIBS Kolkata for Batch ${admissionSession}.`
  )}`;

  const handleEnquireCourse = (courseName) => {
    setHeroForm((prev) => ({ ...prev, specialization: courseName }));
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
        program: `BIBS MBA (${admissionSession})`,
        collegeInterest: 'BIBS (Bengal Institute of Business Studies), Kolkata',
        sourcePage: '/bibs',
        sourceForm: formType === 'modal' ? 'bibsModalLeadForm' : 'bibsHeroLeadForm'
      });

      try {
        sessionStorage.setItem('leadName', values.fullName.trim());
      } catch {}

      setModalOpen(false);
      navigate(`/thank-you?name=${encodeURIComponent(values.fullName.trim())}&source=bibs`);
    } catch (err) {
      setFormError(err.message || 'Network error. Please try again.');
    } finally {
      setSubmittingForm('');
    }
  };

  return (
    <div className="bibs-landing-page min-h-screen">
      {/* Top Partner Utility Strip */}
      <div className="bg-[#070b18]/95 border-b border-white/10 text-xs py-2 px-4 sm:px-6">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 text-slate-300">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FF7A59] transition-colors"
          >
            <span>←</span>
            <span>MBA Vidya • Official Admission Partner</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="text-[#1FC77E] font-bold">BIBS ADMISSIONS {admissionSession}</span>
            <span className="text-slate-600">|</span>
            <a href={telHref} className="text-white hover:text-[#FF7A59] font-bold transition-colors">
              {phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ======================= 1. HERO / BANNER ======================= */}
      <header id="hero" className="relative min-h-[92vh] lg:min-h-screen overflow-hidden bg-[#0b1021]">
        <div className="bibs-hero-bg absolute inset-0 opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(62,102,255,0.38),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1021]/65 via-[#0b1021]/55 to-[#0b1021]/90" />

        <div className="bibs-bubble bibs-b1" />
        <div className="bibs-bubble bibs-b2" />
        <div className="bibs-bubble bibs-b3" />
        <div className="bibs-bubble bibs-b4" />
        <div className="bibs-bubble bibs-b5" />
        <div className="bibs-bubble bibs-b6" />
        <div className="bibs-shape bibs-s1" />
        <div className="bibs-shape bibs-s2" />
        <div className="bibs-shape bibs-s3" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-10 md:py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left Copy */}
            <div>
              {/* Co-branded BIBS + MBA Vidya Badge */}
              <div className="inline-flex flex-wrap items-center gap-3 sm:gap-4 bg-white border border-white/25 rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 mb-6 shadow-xl max-w-full">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <img
                    src="/assets/bibs/logo.png"
                    alt="BIBS Kolkata Logo"
                    className="h-9 sm:h-12 w-auto object-contain"
                  />
                  <span className="h-8 w-[1.5px] bg-slate-200 rounded-full" />
                  <img
                    src="/assets/mba-vidya-logo.png"
                    alt="MBA Vidya Logo"
                    className="h-9 sm:h-12 w-auto object-contain"
                  />
                </div>
                <div className="h-8 w-[1.5px] bg-slate-200 rounded-full hidden sm:block" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Official Admission Partner
                  </span>
                  <span className="text-xs sm:text-sm text-[#d9381e] tracking-wide font-bold mt-0.5">
                    MBA Admissions • Batch {admissionSession}
                  </span>
                </div>
              </div>

              <h1 className="text-[clamp(1.9rem,4.8vw,3.5rem)] font-extrabold leading-tight text-white">
                Build a <span className="text-[#FF7A59]">career that compounds</span>
                <br className="hidden sm:block" /> with an industry-driven MBA.
              </h1>

              <p className="text-white/85 text-base sm:text-lg mt-5 max-w-xl leading-relaxed">
                Learn from expert faculty, collaborate with recruiters, and accelerate your growth
                with a curriculum aligned to today&apos;s market at BIBS Kolkata.
              </p>

              <ul className="mt-6 space-y-3 text-white/90 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✓</span>
                  <span>Placement assistance with 500+ top companies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✓</span>
                  <span>Case-based pedagogy &amp; live corporate projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✓</span>
                  <span>Dedicated career services &amp; executive mentorship</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#FF7A59] text-white font-semibold bibs-shadow-glass hover:brightness-110 transition cursor-pointer"
                >
                  Download Program Brochure
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl border border-white/25 text-white font-semibold hover:bg-white/10 transition inline-flex items-center justify-center"
                >
                  I Want To Talk MBA Admissions
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
                <div className="text-center bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4">
                  <AnimatedCounter target={1360} />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1">
                    Highest Package (₹ in K)
                  </div>
                </div>
                <div className="text-center bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4">
                  <AnimatedCounter target={95} className="text-[#FF7A59]" />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1">
                    Placement Rate (%)
                  </div>
                </div>
                <div className="text-center bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4">
                  <AnimatedCounter target={500} className="text-[#1FC77E]" />
                  <div className="text-[11px] sm:text-xs text-white/75 mt-1">
                    Recruiters
                  </div>
                </div>
              </div>
            </div>

            {/* Right Registration Form */}
            <div className="mt-4 lg:mt-0">
              <div className="bibs-glass rounded-2xl p-6 md:p-8 border border-white/15 bibs-shadow-glass">
                <div className="bg-[#3e66ff] rounded-xl -mt-10 mb-6 px-6 py-4 shadow-xl">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Register Now ({admissionSession})
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm mt-0.5">
                    All fields are mandatory • Instant brochure &amp; callback
                  </p>
                </div>

                {formError && !modalOpen && (
                  <div className="mb-4 px-4 py-2.5 rounded-lg bg-red-500/20 border border-red-400/50 text-red-100 text-sm">
                    {formError}
                  </div>
                )}

                <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'hero')}>
                  <input
                    name="fullName"
                    value={heroForm.fullName}
                    onChange={(e) => setHeroForm({ ...heroForm, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0b1021] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#3e66ff]/30"
                    placeholder="Full Name *"
                    required
                  />
                  <input
                    name="emailAddress"
                    type="email"
                    value={heroForm.emailAddress}
                    onChange={(e) => setHeroForm({ ...heroForm, emailAddress: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0b1021] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#3e66ff]/30"
                    placeholder="Email *"
                    required
                  />
                  <input
                    name="phoneNumber"
                    type="tel"
                    value={heroForm.phoneNumber}
                    onChange={(e) => setHeroForm({ ...heroForm, phoneNumber: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0b1021] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#3e66ff]/30"
                    placeholder="Phone *"
                    required
                  />
                  <input
                    name="currentLocation"
                    type="text"
                    value={heroForm.currentLocation}
                    onChange={(e) => setHeroForm({ ...heroForm, currentLocation: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0b1021] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#3e66ff]/30"
                    placeholder="Current Location *"
                    required
                  />
                  <input
                    name="specialization"
                    type="text"
                    value={heroForm.specialization}
                    onChange={(e) => setHeroForm({ ...heroForm, specialization: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white text-[#0b1021] border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#3e66ff]/30"
                    placeholder="Choose Specialization *"
                    required
                  />
                  <button
                    type="submit"
                    disabled={submittingForm === 'hero'}
                    className="w-full py-3.5 rounded-lg bg-[#FF7A59] text-white font-bold hover:brightness-110 transition cursor-pointer disabled:opacity-60"
                  >
                    {submittingForm === 'hero' ? 'Submitting Application...' : 'Submit Application'}
                  </button>
                </form>

                <p className="text-xs text-white/75 mt-4 text-center">
                  By submitting, you agree to be contacted by MBA Vidya regarding BIBS Kolkata
                  admissions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ======================= 2. WHY CHOOSE + CORPORATE SPEAK ======================= */}
      <section id="why" className="bg-white text-[#0b1021] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Reasons */}
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1021]">
                Why Choose <span className="text-[#FF7A59]">Our MBA?</span>
              </h2>
              <div className="h-[3px] w-32 bg-gradient-to-r from-[#FF7A59] to-[#3e66ff] mt-3 mb-6 rounded-full" />

              <p className="text-slate-700 font-semibold mb-6 leading-relaxed">
                A premier MBA with a strong industry network, placement focus, and modern
                pedagogy—designed to create successful careers in management.
              </p>

              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✔</span>
                  <span>CRISIL A** academic rigor and industry credibility.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✔</span>
                  <span>Consistently ranked among leading MBA programs in East India &amp; Asia.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✔</span>
                  <span>Award-winning business school with outcome-driven learning.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✔</span>
                  <span>Highest package (₹13.6 LPA) aligned to leading corporate recruiters.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1FC77E] font-bold mt-0.5">✔</span>
                  <span>Recognized for excellence in placements &amp; innovative learning.</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF7A59] text-white font-semibold hover:brightness-110 transition cursor-pointer"
                >
                  <span>Download Brochure</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-[#0b1021] font-semibold hover:bg-slate-50 transition"
                >
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Right: Corporate Speak Slider */}
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#0b1021]">
                Corporate <span className="text-[#FF7A59]">Speak</span>
              </h3>
              <div className="h-[3px] w-28 bg-gradient-to-r from-[#3e66ff] to-[#FF7A59] mt-3 mb-6 rounded-full" />

              <div
                className="relative"
                onMouseEnter={() => setCorpHovered(true)}
                onMouseLeave={() => setCorpHovered(false)}
              >
                <div className="rounded-2xl p-6 md:p-8 bg-gradient-to-br from-[#3e66ff] to-[#FF7A59] text-white shadow-xl border border-white/20 min-h-[220px] flex flex-col justify-between transition-all">
                  <p className="text-base sm:text-lg leading-relaxed text-white">
                    {CORPORATE_SPEAK[corpIdx].quote}
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <img
                      src={CORPORATE_SPEAK[corpIdx].image}
                      alt={CORPORATE_SPEAK[corpIdx].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/80 shrink-0"
                    />
                    <div>
                      <div className="font-bold text-white">{CORPORATE_SPEAK[corpIdx].name}</div>
                      <div className="text-white/85 text-sm">{CORPORATE_SPEAK[corpIdx].role}</div>
                    </div>
                  </div>
                </div>

                {/* Dots */}
                <div className="mt-5 flex items-center gap-3 justify-center">
                  {CORPORATE_SPEAK.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-label={`Show quote from ${item.name}`}
                      onClick={() => setCorpIdx(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === corpIdx ? 'w-7 bg-[#0b1021]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 3. FULL-WIDTH POSTER ======================= */}
      <section className="bg-[#0b1021]">
        <img
          src="/assets/bibs/poster.webp"
          alt="BIBS Kolkata MBA Highlights"
          className="w-full h-auto max-h-[82vh] object-cover block"
        />
      </section>

      {/* ======================= 4. MBA PROGRAM DETAILS ======================= */}
      <section id="program-details" className="bg-white text-[#0b1021] py-16 md:py-20 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#0b1021]">
            MBA Program Details
          </h2>
          <p className="text-center text-slate-600 mt-2 max-w-2xl mx-auto">
            Become a business leader with a global perspective — Batch {admissionSession}.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {PROGRAM_DETAILS.map((detail) => (
              <div
                key={detail.title}
                className="space-y-3 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#3e66ff]/30 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#3e66ff]/10 text-[#1b3194] flex items-center justify-center text-xl">
                    🏆
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#1b3194]">
                    {detail.title}
                  </h3>
                </div>
                <ul className="text-slate-700 leading-relaxed list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                  {detail.items.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 5. OUR COURSES ======================= */}
      <section id="courses" className="py-16 md:py-20 bg-gradient-to-b from-[#0b1020] to-[#0d142a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
            Our <span className="bibs-heading-grad">Courses</span>
          </h2>
          <p className="text-center text-slate-300 max-w-3xl mx-auto">
            Industry-aligned programs designed for real outcomes and long-term careers.
          </p>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {BIBS_COURSES.map((course) => (
              <article key={course.title} className="bibs-course-card">
                <div className="p-5 bibs-course-accent">
                  <div className="bibs-img-wrap">
                    <img src={course.image} alt={course.shortName} loading="eager" />
                  </div>

                  <h3 className="mt-4 text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
                    {course.title}
                  </h3>

                  <ul className="bibs-course-list mt-3 text-slate-600 text-sm sm:text-[15px] flex-1">
                    {course.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#ff6a1f] font-bold mt-0.5">✔</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleEnquireCourse(course.shortName)}
                      className="bibs-course-btn w-full py-3 cursor-pointer"
                    >
                      ENQUIRE NOW
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 6. HIRING PARTNERS MARQUEE ======================= */}
      <section className="relative bg-white text-[#0b1021] py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1021]">
              Hiring <span className="text-[#FF7A59]">Partners</span>
            </h2>
            <p className="text-slate-600 mt-2">BIBS Alumni Placed At Leading Brands</p>
          </div>

          <div className="relative mt-10">
            <div className="hidden md:flex items-center justify-center text-white bg-[#FF7A59] px-6 py-4 font-semibold rounded-tr-xl rounded-bl-xl absolute -left-3 top-1/2 -translate-y-1/2 shadow-lg z-10">
              BIBS Alumni Placed At
            </div>

            <div className="bibs-partner-marquee rounded-2xl border border-slate-200 shadow-sm">
              <div className="bibs-partner-track">
                <div className="bibs-partner-group">
                  {RECRUITERS.map((r) => (
                    <div key={`g1-${r.name}`} className="bibs-partner-item">
                      <img src={r.logo} alt={r.name} loading="eager" />
                    </div>
                  ))}
                </div>
                <div className="bibs-partner-group" aria-hidden="true">
                  {RECRUITERS.map((r) => (
                    <div key={`g2-${r.name}`} className="bibs-partner-item">
                      <img src={r.logo} alt={r.name} loading="eager" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF7A59] text-white font-semibold hover:brightness-110 transition cursor-pointer"
              >
                Download Brochure
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 text-[#0b1021] font-semibold hover:bg-slate-50 transition"
              >
                I Want to Take MBA Admission
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 7. AWARDS MARQUEE ======================= */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1021]">
            Become a part of an <span className="text-[#FF7A59]">Award Winning Institute</span>
          </h2>

          <div className="mt-8 bibs-awards-marquee rounded-2xl border border-slate-200 shadow-sm">
            <div className="bibs-awards-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="bibs-awards-group" aria-hidden={dup === 1}>
                  {AWARDS.map((award) => (
                    <div key={`${dup}-${award.highlight}`} className="bibs-award-card">
                      <div className="bibs-laurel bibs-laurel-left" aria-hidden="true" />
                      <div className="text-center flex-1">
                        <div className="text-sm sm:text-base leading-snug text-slate-900">
                          {award.prefix}
                          <br />
                          <strong className="font-extrabold">{award.highlight}</strong>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{award.sub}</div>
                        <div className="text-xs text-[#1b3194] font-bold mt-1.5">{award.year}</div>
                      </div>
                      <div className="bibs-laurel" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 8. PLACEMENTS SNAPSHOT ======================= */}
      <section className="bg-[#172a79]/75 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white">
            Placements Snapshot
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <div className="bibs-glass rounded-2xl p-6 sm:p-8 border border-white/15 text-center">
              <div className="text-4xl font-black text-[#1FC77E]">₹13.6 LPA</div>
              <p className="text-white/85 mt-2">Highest Package (CTC)</p>
            </div>
            <div className="bibs-glass rounded-2xl p-6 sm:p-8 border border-white/15 text-center">
              <div className="text-4xl font-black text-[#FF7A59]">95%</div>
              <p className="text-white/85 mt-2">Placement Rate</p>
            </div>
            <div className="bibs-glass rounded-2xl p-6 sm:p-8 border border-white/15 text-center">
              <div className="text-4xl font-black text-white">500+</div>
              <p className="text-white/85 mt-2">Recruiters Onboard</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 9. CAMPUS GALLERY ======================= */}
      <section id="gallery" className="bg-white text-[#0b1021] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1021]">
                Campus <span className="text-[#FF7A59]">Gallery</span>
              </h2>
              <p className="text-slate-600 mt-2">
                Moments from classrooms, events, recruitments, and student life.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FF7A59]" />
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#3e66ff]" />
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0b1021]" />
            </div>
          </div>

          <div className="bibs-gallery-masonry">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="bibs-gallery-item text-left"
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF7A59] text-white font-semibold hover:brightness-110 transition"
            >
              Enquire Now for Batch {admissionSession}
            </a>
          </div>
        </div>
      </section>

      {/* ======================= 10. BIBS IN NEWS + STUDENT SPEAK ======================= */}
      <section className="py-14 md:py-16 bg-slate-100 text-[#0b1021]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left: BIBS In News */}
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-5 text-[#0b1021]">
                BIBS <span className="text-slate-600">In News</span>
              </h2>
              <div className="grid grid-cols-2 gap-5">
                <div className="bibs-news-frame">
                  <img
                    src="/assets/bibs/news1.jpeg"
                    alt="Top 10 East B-Schools"
                    className="w-full h-56 sm:h-64 object-cover"
                    loading="eager"
                  />
                </div>
                <div className="bibs-news-frame">
                  <img
                    src="/assets/bibs/news2.jpg"
                    alt="Best Education Brands"
                    className="w-full h-56 sm:h-64 object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            </div>

            {/* Right: Student Speak Slider */}
            <div
              className="flex flex-col"
              onMouseEnter={() => setSpeakHovered(true)}
              onMouseLeave={() => setSpeakHovered(false)}
            >
              <h2 className="text-2xl md:text-3xl font-extrabold mb-5 lg:text-right text-[#0b1021]">
                <span className="text-[#ff6a1f]">Student</span>{' '}
                <span className="text-slate-600">Speak</span>
              </h2>

              <div className="overflow-hidden rounded-xl">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${speakSlide * 100}%)` }}
                >
                  {STUDENT_SPEAK_SLIDES.map((pair, sIdx) => (
                    <div key={sIdx} className="w-full shrink-0">
                      <div className="grid sm:grid-cols-2 gap-5">
                        {pair.map((student) => (
                          <div key={student.name} className="flex items-start gap-3">
                            <img
                              src={student.avatar}
                              alt={student.name}
                              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-white shadow shrink-0"
                              loading="eager"
                            />
                            <div className="bibs-speech-card bg-white rounded-xl p-5 shadow-md flex-1">
                              <div className="bibs-grad-orange text-white rounded-lg px-3.5 py-1.5 inline-block text-xs font-semibold mb-3">
                                {student.batch}
                              </div>
                              <p className="text-slate-700 text-sm leading-relaxed">
                                {student.quote}
                              </p>
                              <div className="mt-4">
                                <div className="font-bold text-slate-900 text-sm">
                                  {student.name}
                                </div>
                                <div className="text-slate-500 text-xs">{student.company}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dots */}
                <div className="mt-6 flex items-center justify-center gap-2.5">
                  {STUDENT_SPEAK_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Student testimonial slide ${idx + 1}`}
                      onClick={() => setSpeakSlide(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === speakSlide
                          ? 'w-6 bg-[#ff6a1f]'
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

      {/* ======================= 11. FAQs ======================= */}
      <section className="bg-[#284ae6]/25 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white">FAQs</h2>
          <div className="mt-10 max-w-3xl mx-auto space-y-4">
            {BIBS_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="bibs-faq-item bibs-glass rounded-xl p-5 border border-white/15"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer select-none font-semibold text-white">
                  <span>{faq.q}</span>
                  <span className="bibs-faq-icon inline-flex w-7 h-7 rounded-full bg-white/10 items-center justify-center transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <div className="pt-3 text-white/80 text-sm leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 12. FOOTER ======================= */}
      <footer className="bg-[#0b1021] py-10 border-t border-white/15">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-white/60 text-xs sm:text-sm">
              © {new Date().getFullYear()} BIBS Kolkata • Official Admission Partner: MBA Vidya |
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
                className="text-[#FF7A59] hover:text-white font-semibold transition-colors cursor-pointer"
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
          className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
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
                className="absolute left-2 sm:left-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center text-2xl cursor-pointer"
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
                className="absolute right-2 sm:right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center text-2xl cursor-pointer"
              >
                ›
              </button>
            </div>
            <div className="mt-3 text-white font-semibold text-base">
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

            <div className="bg-[#FF7A59] rounded-2xl -mt-12 mb-6 px-6 py-5 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Apply For BIBS MBA {admissionSession}
              </h3>
              <p className="text-white/90 text-xs sm:text-sm mt-1">
                Fill out the form to get instant brochure &amp; admission guidance
              </p>
            </div>

            {formError && (
              <div className="mb-4 px-4 py-2.5 rounded-lg bg-red-500/20 border border-red-400/50 text-red-100 text-sm">
                {formError}
              </div>
            )}

            <form className="space-y-4" onSubmit={(e) => handleLeadSubmit(e, 'modal')}>
              <input
                name="fullName"
                value={modalForm.fullName}
                onChange={(e) => setModalForm({ ...modalForm, fullName: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#3e66ff] focus:outline-none"
                placeholder="Full Name *"
                required
              />
              <input
                name="emailAddress"
                type="email"
                value={modalForm.emailAddress}
                onChange={(e) => setModalForm({ ...modalForm, emailAddress: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#3e66ff] focus:outline-none"
                placeholder="Email Address *"
                required
              />
              <input
                name="phoneNumber"
                type="tel"
                value={modalForm.phoneNumber}
                onChange={(e) => setModalForm({ ...modalForm, phoneNumber: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#3e66ff] focus:outline-none"
                placeholder="Phone Number *"
                required
              />
              <input
                name="currentLocation"
                type="text"
                value={modalForm.currentLocation}
                onChange={(e) => setModalForm({ ...modalForm, currentLocation: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#3e66ff] focus:outline-none"
                placeholder="Current Location *"
                required
              />
              <input
                name="specialization"
                type="text"
                value={modalForm.specialization}
                onChange={(e) => setModalForm({ ...modalForm, specialization: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#3e66ff] focus:outline-none"
                placeholder="Choose Specialization *"
                required
              />
              <button
                type="submit"
                disabled={submittingForm === 'modal'}
                className="w-full py-3.5 rounded-xl bg-[#FF7A59] text-white font-bold hover:brightness-110 transition cursor-pointer disabled:opacity-60"
              >
                {submittingForm === 'modal' ? 'Submitting...' : 'Get Admission Details'}
              </button>
            </form>

            <p className="text-xs text-white/70 mt-5 text-center">
              By submitting, you agree to receive information about BIBS Kolkata MBA programs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
