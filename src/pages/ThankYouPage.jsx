import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useSiteData } from '../context/SiteDataContext';

export default function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { settings, whatsappClean } = useSiteData();
  const [countdown, setCountdown] = useState(10);

  const source = searchParams.get('source') || '';
  const chosenCountry = searchParams.get('country') || '';
  const urlName = searchParams.get('name') || '';
  let storedName = '';
  try {
    storedName = sessionStorage.getItem('leadName') || '';
  } catch {}
  const leadFirstName = (urlName || storedName).trim().split(/\s+/)[0] || '';

  const returnPath =
    source === 'iem'
      ? '/iem'
      : source === 'bibs'
        ? '/bibs'
        : source === 'eiilm'
          ? '/eiilm'
          : source === 'counsellor-application'
            ? '/counsellor-application'
            : '/';

  const returnLabel =
    source === 'iem'
      ? 'IEM Page'
      : source === 'bibs'
        ? 'BIBS Page'
        : source === 'eiilm'
          ? 'EIILM Page'
          : source === 'counsellor-application'
            ? 'Counsellor Application'
            : 'Home';

  useEffect(() => {
    try {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#10b981', '#3b82f6', '#fdce45', '#a78bfa']
      });
    } catch {}

    const iv = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(iv);
          navigate(returnPath);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(iv);
  }, [navigate, returnPath]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center px-4 py-12">
      <main className="relative z-10 w-full max-w-3xl">
        <section className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/15 p-5 sm:p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col items-center text-center gap-5 sm:gap-6">
            <svg className="w-20 h-20 sm:w-24 sm:h-24" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="54" stroke="#10b981" strokeWidth="8" />
              <path
                d="M34 62 L52 78 L86 42"
                stroke="white"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-white">
              Thank you{leadFirstName ? `, ${leadFirstName}` : ''}! 🎉
            </h1>

            <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl">
              Your application for{' '}
              <strong className="text-emerald-400">
                {source === 'iem'
                  ? `IEM Kolkata MBA (${settings.admissionCycle || '2027-28'})`
                  : source === 'bibs'
                    ? `BIBS Kolkata MBA (${settings.admissionCycle || '2027-28'})`
                    : source === 'eiilm'
                      ? `EIILM Kolkata MBA (${settings.admissionCycle || '2027-28'})`
                      : source === 'counsellor-application'
                        ? `Global MBA Counselling${chosenCountry ? ` — ${chosenCountry}` : ''} (${settings.admissionCycle || '2027-28'})`
                        : `MBA Vidya Admissions ${settings.admissionCycle || '2027-28'}`}
              </strong>{' '}
              has been submitted successfully. Our admissions team will reach out to you shortly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-xl mt-2">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="text-xl md:text-2xl font-black text-emerald-400">98%</div>
                <div className="text-xs text-white/60 mt-1">Placement Rate</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="text-xl md:text-2xl font-black text-amber-400">
                  {source === 'iem'
                    ? '₹18 LPA'
                    : source === 'bibs'
                      ? '₹13.6 LPA'
                      : source === 'eiilm'
                        ? '₹25 LPA'
                        : '₹34 LPA'}
                </div>
                <div className="text-xs text-white/60 mt-1">Highest Package</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="text-xl md:text-2xl font-black text-sky-400">750+</div>
                <div className="text-xs text-white/60 mt-1">Corporate Partners</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
              <Link
                to={returnPath}
                className="px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow-lg hover:shadow-2xl transition"
              >
                ← Back to {returnLabel}
              </Link>
              <Link
                to="/colleges"
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold shadow-lg hover:shadow-2xl transition"
              >
                🎓 Explore 64+ Colleges
              </Link>
              <a
                href={`https://wa.me/${['iem', 'bibs', 'eiilm', 'counsellor-application'].includes(source) ? '916292252486' : (whatsappClean || '919051772900')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition"
              >
                💬 Chat on WhatsApp
              </a>
            </div>

            <div className="text-xs text-white/60 mt-2 font-sans">
              Redirecting automatically in <span className="text-emerald-400 font-bold">{countdown}s</span>…
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
