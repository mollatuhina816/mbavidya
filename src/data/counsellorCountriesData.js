/**
 * Abroad MBA Countries & Form Datasets for /counsellor-application
 * Countries, highlights, European comparison matrix, career paths, and checklist
 * extracted directly from Management Times (page_3.jpg & page_4.jpg).
 */

export const ABROAD_COUNTRIES = [
  {
    id: 'usa',
    name: 'USA',
    fullName: 'United States of America',
    code: 'USA',
    region: 'global',
    flagUrl: '/assets/flags/usa.svg',
    image: '/assets/abroad/usa.jpg',
    accentBg: '#E0EDFE',
    badgeLabel: 'Global Hub',
    tagline: "World's Largest Career & STEM MBA Ecosystem",
    tuitionCost: 'High (Strong ROI & Scholarships)',
    language: 'English',
    postStudy: 'OPT / STEM OPT up to 3 Years',
    highlights: [
      "World's largest job market.",
      'Home to top-ranked global business schools.',
      'Diverse career and networking opportunities.'
    ]
  },
  {
    id: 'uk',
    name: 'UK',
    fullName: 'United Kingdom',
    code: 'UK',
    region: 'global',
    flagUrl: '/assets/flags/uk.svg',
    image: '/assets/abroad/uk.jpg',
    accentBg: '#FFE8EE',
    badgeLabel: 'Global Hub',
    tagline: 'Leading International Business Education Hub',
    tuitionCost: 'Moderate to High (1-Year Savings)',
    language: 'English',
    postStudy: '2-Year Graduate Route Visa',
    highlights: [
      'Leading international business education hub.',
      'Globally recognized MBA degrees.',
      'Many full-time MBA programmes completed in one year.'
    ]
  },
  {
    id: 'canada',
    name: 'Canada',
    fullName: 'Canada',
    code: 'CAN',
    region: 'global',
    flagUrl: '/assets/flags/can.svg',
    image: '/assets/abroad/canada.jpg',
    accentBg: '#FFF0DC',
    badgeLabel: 'Global Hub',
    tagline: 'Globally Recognized Business & PR Pathways',
    tuitionCost: 'Moderate (Compared to USA)',
    language: 'English / French',
    postStudy: 'PGWP Post-Study Work Opportunities',
    highlights: [
      'Popular destination for international students.',
      'Globally recognized business programmes.',
      'Opportunities for post-study work, subject to eligibility.'
    ]
  },
  {
    id: 'australia',
    name: 'Australia',
    fullName: 'Australia',
    code: 'AUS',
    region: 'global',
    flagUrl: '/assets/flags/aus.svg',
    image: '/assets/abroad/australia.jpg',
    accentBg: '#E6F7F1',
    badgeLabel: 'Global Hub',
    tagline: 'Strong Education & Global Research Ecosystem',
    tuitionCost: 'Moderate to High',
    language: 'English',
    postStudy: 'Post-Study Work Rights for Graduates',
    highlights: [
      'Strong education and research ecosystem.',
      'Internationally recognized universities.',
      'Post-study work opportunities for eligible graduates.'
    ]
  },
  {
    id: 'singapore',
    name: 'Singapore',
    fullName: 'Singapore',
    code: 'SGP',
    region: 'global',
    flagUrl: '/assets/flags/sgp.svg',
    image: '/assets/abroad/singapore.jpg',
    accentBg: '#EFE8FF',
    badgeLabel: 'Global Hub',
    tagline: 'Leading Asian Business & Innovation Hub',
    tuitionCost: 'Moderate to High (Fast-Track ROI)',
    language: 'English',
    postStudy: 'Strong APAC Corporate Placement Network',
    highlights: [
      'Leading Asian business and innovation hub.',
      'Strategic location for international business.',
      'Strong industry connections and global exposure.'
    ]
  },
  {
    id: 'uae',
    name: 'UAE / Dubai',
    fullName: 'United Arab Emirates (Dubai)',
    code: 'UAE',
    region: 'global',
    flagUrl: '/assets/flags/uae.svg',
    image: '/assets/abroad/uae.jpg',
    accentBg: '#F4FFD1',
    badgeLabel: 'Global Hub',
    tagline: 'Regional Hub for Finance, Logistics & Consulting',
    tuitionCost: 'Moderate (Tax-Free Earning Hub)',
    language: 'English',
    postStudy: 'Golden Visa & Career Opportunities',
    highlights: [
      'Regional hub for international business.',
      'Strong finance, logistics and consulting sectors.',
      'Opportunities to build professional networks.'
    ]
  },
  {
    id: 'italy',
    name: 'Italy',
    fullName: 'Italy',
    code: 'ITA',
    region: 'global',
    flagUrl: '/assets/flags/ita.svg',
    image: '/assets/abroad/italy.jpg',
    accentBg: '#FFE8EE',
    badgeLabel: 'Global Hub',
    tagline: 'Academic Heritage & Luxury Management Leader',
    tuitionCost: 'Moderate (EU Scholarships Available)',
    language: 'English & Italian Options',
    postStudy: 'EU Career & Luxury Sector Access',
    highlights: [
      'Rich academic heritage.',
      'Globally recognized B-schools.',
      'Fashion & luxury management opportunities.'
    ]
  },
  {
    id: 'germany',
    name: 'Germany',
    fullName: 'Germany',
    code: 'DEU',
    region: 'europe',
    flagUrl: '/assets/flags/deu.svg',
    image: '/assets/abroad/germany.jpg',
    accentBg: '#E0EDFE',
    badgeLabel: 'Europe Hub',
    tagline: 'Industry Links, Engineering & Management',
    tuitionCost: 'Moderate (compared to US/UK)',
    language: 'German useful (English options)',
    postStudy: 'Work opportunities in select sectors',
    highlights: [
      'Industry links, engineering & management.',
      'Moderate tuition & living cost compared to US/UK.',
      'English-taught MBA options with EU work opportunities.'
    ]
  },
  {
    id: 'spain',
    name: 'Spain',
    fullName: 'Spain',
    code: 'ESP',
    region: 'europe',
    flagUrl: '/assets/flags/esp.svg',
    image: '/assets/abroad/spain.jpg',
    accentBg: '#FFF0DC',
    badgeLabel: 'Europe Hub',
    tagline: 'International Business Schools & Lifestyle',
    tuitionCost: 'Moderate',
    language: 'Spanish useful (English options)',
    postStudy: 'Family relocation varies by legal status',
    highlights: [
      'Top international business schools & vibrant lifestyle.',
      'Moderate tuition and European living cost.',
      'Global corporate network across Europe & LatAm.'
    ]
  },
  {
    id: 'france',
    name: 'France',
    fullName: 'France',
    code: 'FRA',
    region: 'europe',
    flagUrl: '/assets/flags/fra.svg',
    image: '/assets/abroad/france.jpg',
    accentBg: '#EFE8FF',
    badgeLabel: 'Europe Hub',
    tagline: 'Reputed Business Schools & Global Exposure',
    tuitionCost: 'Moderate to High',
    language: 'French useful (English options)',
    postStudy: 'Good opportunities in EU',
    highlights: [
      'Reputed Grandes Écoles & globally ranked B-schools.',
      'Strong global exposure in strategy, finance & luxury.',
      'Good post-study work opportunities across the EU.'
    ]
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    fullName: 'Netherlands',
    code: 'NLD',
    region: 'europe',
    flagUrl: '/assets/flags/nld.svg',
    image: '/assets/abroad/netherlands.jpg',
    accentBg: '#E6F7F1',
    badgeLabel: 'Europe Hub',
    tagline: 'Innovative Programs & English-Taught Courses',
    tuitionCost: 'Moderate to High',
    language: 'English widely accepted',
    postStudy: 'Good work opportunities (Orientation Year)',
    highlights: [
      'Innovative programs and English-taught MBA courses.',
      'English widely accepted in campuses & workplaces.',
      'Good post-study work opportunities in European HQ hubs.'
    ]
  }
];

export const WHAT_AFTER_MBA = [
  {
    title: 'Corporate Leadership',
    desc: 'Lead global teams, drive revenue growth, and shape international corporate strategy.',
    bg: '#D6FF41',
    icon: 'briefcase'
  },
  {
    title: 'Entrepreneurship',
    desc: 'Turn innovative business ideas into scalable, globally funded ventures.',
    bg: '#E0EDFE',
    icon: 'rocket'
  },
  {
    title: 'Global Careers',
    desc: 'Explore cross-border career opportunities across Fortune 500 headquarters.',
    bg: '#FFE8EE',
    icon: 'globe'
  },
  {
    title: 'Business Consulting',
    desc: 'Help multinational organizations solve complex strategy & digital challenges.',
    bg: '#EFE8FF',
    icon: 'trending'
  },
  {
    title: 'Executive Positions',
    desc: 'Accelerate into VP, Director, and C-Suite senior management roles worldwide.',
    bg: '#FFF0DC',
    icon: 'award'
  },
  {
    title: 'Scholarship & Loan Desk',
    desc: 'End-to-end support for merit waivers, bank loans, and international funding.',
    bg: '#E6F7F1',
    icon: 'shield'
  }
];

export const APPLICATION_CHECKLIST = [
  'Statement of Purpose (SOP)',
  'Letters of Recommendation (LOR)',
  'GMAT / GRE Requirements',
  'IELTS / TOEFL Scores',
  'Academic Transcripts & CV',
  'Visa & Financial Documents'
];

export const COUNTRY_DIAL_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+61', label: '+61 (AU)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+33', label: '+33 (FR)' },
  { code: '+39', label: '+39 (IT)' },
  { code: '+34', label: '+34 (ES)' },
  { code: '+31', label: '+31 (NL)' }
];

export const INDIAN_STATES_CITIES = {
  'West Bengal': ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Kharagpur', 'Kalyani'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Aurangabad'],
  'Delhi NCR': ['New Delhi', 'Noida', 'Gurugram', 'Faridabad', 'Ghaziabad', 'Greater Noida'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Prayagraj', 'Agra', 'Meerut'],
  'Rajasthan': ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota', 'Ajmer'],
  'Madhya Pradesh': ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
  'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'],
  'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
  'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri', 'Sambalpur'],
  'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Rohtak'],
  'Kerala': ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati'],
  'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat'],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Haldwani', 'Roorkee'],
  'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Durg'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Solan', 'Mandi'],
  'Goa': ['Panaji', 'Margao', 'Vasco da Gama'],
  'Jammu & Kashmir': ['Srinagar', 'Jammu'],
  'Other State / International': ['Other City']
};

export const FORM_DEPARTMENTS = ['Management'];

export const FORM_COURSES = [
  'MBA Abroad (Full-Time)',
  '1-Year Accelerated Global MBA',
  'Master in Management (MIM)',
  'Executive MBA (EMBA)',
  'MS in Management / Business Analytics',
  'DBA (Doctor of Business Administration)'
];

export const FORM_SPECIALIZATIONS = [
  'Marketing Management / Digital Marketing',
  'Finance Management / FinTech',
  'Business Analytics / Data Science',
  'International Business',
  'Operations & Supply Chain',
  'Human Resource Management (HRM)',
  'Entrepreneurship & Innovation',
  'Business Management (General)',
  'Information Technology (IT) & AI',
  'Fashion & Luxury Management'
];
