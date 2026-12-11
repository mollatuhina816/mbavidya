import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../utils/api';
import { collegesData as fallbackColleges } from '../data/collegesData';
import {
  teachersOnBoard as fallbackTeachers,
  managementTimesIssues as fallbackMagazines,
  ourPrideSuccess as fallbackStories,
  gdpiModules as fallbackGdpi,
  globalMbaCountries as fallbackGlobalMba
} from '../data/contentData';
import { defaultYoutubeShorts as fallbackYoutubeShorts } from '../../server/youtubeShortsSeed';

const DEFAULT_SETTINGS = {
  primaryPhone: '+91 90517 72900',
  secondaryPhone: '+91 90517 73700',
  whatsappNumber: '919051772900',
  email: 'admissions@mbavidya.in',
  admissionCycle: '2027-28',
  shortsVideoId: 'Jsqv4uUrnM4',
  razorpayPaymentUrl: 'https://rzp.io/rzp/CW9aPTqM',
  counsellingFeeAmount: '1000',
  iemScriptUrl:
    'https://script.google.com/macros/s/AKfycbzO0XwNrNc5BqJm6r8s9rVXbZMHzKngwkgYkBNsWkgdmKsc6V5k1v_ygbGl4z-UaH5yFg/exec'
};

const DEFAULT_FAQS = [
  {
    id: 1,
    q: 'How does MBA Vidya provide subsidized fees on college application forms?',
    a: 'As an accredited admissions and academic advisory network partnering with over 64+ premier Indian management institutions, colleges provide us with subsidized and zero-fee application vouchers for our counseled candidates, saving thousands across multiple institutional applications.'
  },
  {
    id: 2,
    q: 'What is the primary difference between MBA and PGDM in India?',
    a: 'An MBA is a degree awarded by universities (or affiliated university colleges). A PGDM is an autonomous diploma awarded by institutes approved directly by AICTE. Both hold equal corporate recruitment standing, but PGDM curricula are updated frequently by industry advisory councils, often facilitating higher placement agility.'
  },
  {
    id: 3,
    q: 'Are the GD/PI classes completely complimentary with counseling?',
    a: 'Yes. When you shortlist or apply to your target B-schools through MBA Vidya, you automatically unlock complimentary access to our Online and Offline GD/PI masterclasses, 1-on-1 mock interview drills, soft skills sessions, and WAT essay assessments without paying separate coaching fees.'
  },
  {
    id: 4,
    q: 'How do I schedule a 1-on-1 session with the Teachers on Board?',
    a: "Simply click on any mentor card under the 'Teachers on Board' section or click 'Free Guidance' in the navigation bar. Select your mentor and preferred domain, and our academic advisory desk will schedule your 30-minute private consultation slot."
  },
  {
    id: 5,
    q: 'Can I secure admissions if my CAT or XAT percentile is below 70?',
    a: 'Yes. Many esteemed AICTE-approved B-Schools evaluate holistic profile parameters including undergraduate performance, MAT / CMAT / ATMA / NMAT scores, diversity points, and personal interview performance where average packages reach ₹8 to ₹12 LPA.'
  }
];

function slugifyName(str) {
  return (
    String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'college'
  );
}

const enrichedFallbackColleges = fallbackColleges.map((c, idx) => ({
  ...c,
  id: idx + 1,
  slug: slugifyName(c.name)
}));

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [data, setData] = useState({
    colleges: enrichedFallbackColleges,
    teachers: fallbackTeachers,
    successStories: fallbackStories,
    magazines: fallbackMagazines,
    faqs: DEFAULT_FAQS,
    gdpiModules: fallbackGdpi,
    globalMbaCountries: fallbackGlobalMba,
    settings: DEFAULT_SETTINGS,
    iem: null,
    youtubeShorts: fallbackYoutubeShorts
  });
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  const refreshData = useCallback(async () => {
    try {
      const res = await apiFetch('/api/bootstrap', { cache: 'no-store' });
      if (!res.ok) throw new Error('API unavailable');
      const payload = await res.json();
      setData({
        colleges: Array.isArray(payload.colleges) ? payload.colleges : enrichedFallbackColleges,
        teachers: Array.isArray(payload.teachers) ? payload.teachers : fallbackTeachers,
        successStories: Array.isArray(payload.successStories) ? payload.successStories : fallbackStories,
        magazines: Array.isArray(payload.magazines) ? payload.magazines : fallbackMagazines,
        faqs: Array.isArray(payload.faqs) ? payload.faqs : DEFAULT_FAQS,
        gdpiModules: Array.isArray(payload.gdpiModules) ? payload.gdpiModules : fallbackGdpi,
        globalMbaCountries: Array.isArray(payload.globalMbaCountries)
          ? payload.globalMbaCountries
          : fallbackGlobalMba,
        settings: { ...DEFAULT_SETTINGS, ...(payload.settings || {}) },
        iem: payload.iem || null,
        youtubeShorts:
          Array.isArray(payload.youtubeShorts) && payload.youtubeShorts.length > 0
            ? payload.youtubeShorts
            : fallbackYoutubeShorts
      });
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const submitLead = useCallback(async (leadPayload) => {
    const res = await apiFetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadPayload)
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Submission failed. Please try again.');
    }
    return json;
  }, []);

  const primaryTelHref = `tel:${String(data.settings.primaryPhone || '+919051772900').replace(/\s+/g, '')}`;
  const secondaryTelHref = `tel:${String(data.settings.secondaryPhone || '+919051773700').replace(/\s+/g, '')}`;
  const whatsappClean = String(data.settings.whatsappNumber || '919051772900').replace(/[^0-9]/g, '');

  return (
    <SiteDataContext.Provider
      value={{
        ...data,
        loading,
        apiConnected,
        refreshData,
        submitLead,
        primaryTelHref,
        secondaryTelHref,
        whatsappClean
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
