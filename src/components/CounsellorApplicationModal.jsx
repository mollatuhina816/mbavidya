import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSiteData } from '../context/SiteDataContext';
import {
  ABROAD_COUNTRIES,
  COUNTRY_DIAL_CODES,
  INDIAN_STATES_CITIES,
  FORM_DEPARTMENTS,
  FORM_COURSES,
  FORM_SPECIALIZATIONS
} from '../data/counsellorCountriesData';

const CAPTCHA_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';

function generateCaptchaCode(length = 6) {
  let code = '';
  for (let i = 0; i < length; i++) {
    code += CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length));
  }
  return code;
}

// Attach your Razorpay ₹1,000 Payment Page URL here (or update live anytime from /admin -> Site Settings)
export const DEFAULT_RAZORPAY_PAYMENT_URL = 'https://rzp.io/rzp/CW9aPTqM';

function buildRazorpayPaymentLink(baseUrl, fullName, phone) {
  const trimmed = String(baseUrl || '').trim();
  if (!trimmed) return '';
  try {
    const url = new URL(trimmed);
    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (fullName) {
      url.searchParams.set('name', fullName);
    }
    if (cleanPhone) {
      url.searchParams.set('phone', cleanPhone);
      url.searchParams.set('contact', cleanPhone);
    }
    return url.toString();
  } catch {
    return trimmed;
  }
}

/**
 * Reusable CounsellorApplicationForm
 * Used BOTH inline in the Hero right-side card AND inside the "I Choose" Modal.
 * Flow:
 *  1. Validates form fields + visual Canvas CAPTCHA.
 *  2. Saves lead immediately to Admin Panel SQLite database (POST /api/leads).
 *  3. Displays & redirects to the ₹1,000 Razorpay Payment Page with Name & Mobile Number.
 */
export function CounsellorApplicationForm({
  selectedCountry = null,
  onSuccess = null,
  sourceFormLabel = 'Counsellor Application Form',
  compact = false
}) {
  const navigate = useNavigate();
  const { submitLead, settings } = useSiteData();
  const canvasRef = useRef(null);

  const [countryId, setCountryId] = useState(selectedCountry?.id || 'usa');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    dialCode: '+91',
    mobile: '',
    state: '',
    city: '',
    department: '',
    course: '',
    specialization: '',
    captchaInput: '',
    agreed: false
  });

  const [captchaCode, setCaptchaCode] = useState(() => generateCaptchaCode(6));
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [savedApplicant, setSavedApplicant] = useState(null);

  const razorpayBaseUrl = (
    settings?.razorpayPaymentUrl ||
    DEFAULT_RAZORPAY_PAYMENT_URL ||
    ''
  ).trim();
  const feeAmount = settings?.counsellingFeeAmount || '1000';

  useEffect(() => {
    if (selectedCountry?.id) {
      setCountryId(selectedCountry.id);
    }
  }, [selectedCountry]);

  const activeCountry =
    ABROAD_COUNTRIES.find((c) => c.id === countryId) || selectedCountry || ABROAD_COUNTRIES[0];

  const drawCaptcha = useCallback((code) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const blobs = [
      { x: w * 0.24, y: h * 0.52, rx: 14, ry: 20, color: 'rgba(134, 239, 172, 0.72)' },
      { x: w * 0.36, y: h * 0.44, rx: 16, ry: 18, color: 'rgba(96, 165, 250, 0.58)' },
      { x: w * 0.42, y: h * 0.58, rx: 15, ry: 19, color: 'rgba(167, 139, 250, 0.65)' },
      { x: w * 0.48, y: h * 0.68, rx: 12, ry: 14, color: 'rgba(248, 113, 113, 0.65)' }
    ];
    blobs.forEach((b) => {
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx, b.ry, 0.15, 0, Math.PI * 2);
      ctx.fillStyle = b.color;
      ctx.fill();
    });

    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(10 + Math.random() * 20, Math.random() * h);
      ctx.bezierCurveTo(
        w * 0.33,
        Math.random() * h,
        w * 0.66,
        Math.random() * h,
        w - 10,
        Math.random() * h
      );
      ctx.strokeStyle = 'rgba(11, 31, 34, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.font = '600 24px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    const startX = 24;
    const stepX = (w - 48) / code.length;

    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      ctx.save();
      const x = startX + i * stepX + stepX / 2;
      const y = h / 2 + (Math.random() * 4 - 2);
      ctx.translate(x, y);
      ctx.rotate((Math.random() - 0.5) * 0.16);
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
  }, []);

  const refreshCaptcha = useCallback(() => {
    const next = generateCaptchaCode(6);
    setCaptchaCode(next);
    setForm((prev) => ({ ...prev, captchaInput: '' }));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => drawCaptcha(captchaCode), 30);
    return () => clearTimeout(t);
  }, [captchaCode, drawCaptcha]);

  const statesList = Object.keys(INDIAN_STATES_CITIES);
  const availableCities = form.state ? INDIAN_STATES_CITIES[form.state] || ['Other City'] : [];

  const handleStateChange = (nextState) => {
    setForm((prev) => ({
      ...prev,
      state: nextState,
      city: ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const digitsOnly = form.mobile.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      setErrorMsg('Please enter a valid mobile number.');
      return;
    }

    if (!form.state || !form.city) {
      setErrorMsg('Please select both State and City.');
      return;
    }

    if (!form.department || !form.course || !form.specialization) {
      setErrorMsg('Please select Department, Course, and Specialization.');
      return;
    }

    if (form.captchaInput.trim().toLowerCase() !== captchaCode.toLowerCase()) {
      setErrorMsg('Invalid Captcha entered. Please try the new Captcha code.');
      refreshCaptcha();
      return;
    }

    if (!form.agreed) {
      setErrorMsg('Please agree to the enquiry consent checkbox to proceed.');
      return;
    }

    setSubmitting(true);
    try {
      await submitLead({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: `${form.dialCode} ${form.mobile.trim()}`,
        location: `${form.city}, ${form.state}`,
        program: `${form.department} — ${form.course}`,
        specialization: form.specialization,
        collegeInterest: `MBA Abroad: ${activeCountry.name} (${activeCountry.fullName})`,
        sourcePage: '/counsellor-application',
        sourceForm: `${sourceFormLabel} (${activeCountry.name})`
      });

      try {
        sessionStorage.setItem('leadName', form.fullName.trim());
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0f766e', '#c86d2d', '#0b1f22', '#10b981']
        });
      } catch {}

      const paymentLink = buildRazorpayPaymentLink(
        razorpayBaseUrl,
        form.fullName.trim(),
        `${form.dialCode}${form.mobile.trim()}`
      );

      setSavedApplicant({
        name: form.fullName.trim(),
        mobile: `${form.dialCode} ${form.mobile.trim()}`,
        country: activeCountry.name,
        flagUrl: activeCountry.flagUrl,
        paymentLink
      });

      // Automatically redirect to Razorpay ₹1,000 Payment Page as soon as URL is attached
      if (paymentLink) {
        setTimeout(() => {
          window.location.href = paymentLink;
        }, 900);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit application right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Step 2 View: Lead Saved in Admin Panel -> Razorpay ₹1,000 Payment Handoff
  if (savedApplicant) {
    return (
      <div className="py-3 text-center space-y-4 animate-in fade-in duration-300">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">
            Details Saved Successfully
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1F22]">
            Proceed to Razorpay Payment
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Complete your <strong className="text-[#0B1F22]">₹{feeAmount}</strong> counselling booking fee on Razorpay using your Name &amp; Mobile Number.
          </p>
        </div>

        {/* Summary Card (Name, Mobile Number & ₹1,000 Fee) */}
        <div className="rounded-2xl bg-[#F9F8F4] border border-[#E5E0D5] p-4 text-left space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E0D5]">
            <span className="text-slate-500 font-semibold uppercase text-[10px]">Name</span>
            <span className="font-extrabold text-[#0B1F22]">{savedApplicant.name}</span>
          </div>
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E0D5]">
            <span className="text-slate-500 font-semibold uppercase text-[10px]">Mobile Number</span>
            <span className="font-extrabold text-[#0B1F22]">{savedApplicant.mobile}</span>
          </div>
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E0D5]">
            <span className="text-slate-500 font-semibold uppercase text-[10px]">Destination</span>
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0B1F22]">
              <img
                src={savedApplicant.flagUrl}
                alt=""
                className="w-4 h-3 rounded-[2px] object-cover border border-slate-300"
              />
              {savedApplicant.country}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-slate-600 font-bold uppercase text-[10px]">Counselling Fee</span>
            <span className="text-base font-extrabold text-[#C86D2D]">₹{feeAmount}/-</span>
          </div>
        </div>

        {savedApplicant.paymentLink ? (
          <div className="space-y-2.5">
            <a
              href={savedApplicant.paymentLink}
              className="mv-btn-copper w-full py-3.5 px-6 text-sm flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Pay ₹{feeAmount} via Razorpay</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-slate-500">
              Redirecting automatically to Razorpay secure checkout...
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
              <strong>Razorpay Payment Link Pending:</strong> Your details are saved in the Admin Panel. As soon as your Razorpay ₹{feeAmount} Payment Page URL is attached, clicking Submit will automatically open Razorpay.
            </div>
            <button
              type="button"
              onClick={() => {
                if (onSuccess) onSuccess();
                navigate(
                  `/thank-you?name=${encodeURIComponent(savedApplicant.name)}&source=counsellor-application&country=${encodeURIComponent(
                    savedApplicant.country
                  )}`
                );
              }}
              className="mv-btn-emerald w-full py-3 px-5 text-xs sm:text-sm"
            >
              Continue to Confirmation Page
            </button>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
          <Lock className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>100% Secure Payment via Razorpay • Name &amp; Mobile Prefill Ready</span>
        </div>
      </div>
    );
  }

  const padY = compact ? 'py-2.5' : 'py-3.5';
  const inputBaseClass = `w-full px-3.5 ${padY} rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 text-sm text-[#0B1F22] placeholder-slate-500 focus:outline-none transition-all`;
  const selectBaseClass = `w-full appearance-none px-3.5 ${padY} pr-9 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 text-sm text-[#0B1F22] focus:outline-none transition-all cursor-pointer`;

  return (
    <div>
      {/* Chosen Country Pill Selector */}
      <div className="flex items-center justify-center mb-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F9F8F4] border border-[#DFD9CC] max-w-full">
          <span className="w-6 h-4 rounded-[3px] overflow-hidden border border-slate-300 shrink-0 block bg-white">
            <img
              src={activeCountry.flagUrl}
              alt={`${activeCountry.name} flag`}
              className="w-full h-full object-cover block"
            />
          </span>
          <span className="text-xs font-bold text-[#0B1F22] truncate">
            Country: <span className="text-[#C86D2D]">{activeCountry.name}</span>
          </span>
          <select
            aria-label="Choose Destination Country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
            className="text-[11px] font-semibold bg-white text-[#0B1F22] rounded-full px-2 py-0.5 border border-[#DFD9CC] cursor-pointer focus:outline-none shrink-0"
          >
            {ABROAD_COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Centered Title */}
      <div className="text-center mb-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F22] tracking-tight leading-tight">
          Admissions Open {settings?.admissionCycle || '2026–27'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Fill the details below to register
        </p>
      </div>

      {errorMsg && (
        <div className="mb-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={compact ? 'space-y-2.5' : 'space-y-3.5'}>
        {/* 1. Enter Name * */}
        <input
          type="text"
          required
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          placeholder="Enter Name *"
          aria-label="Enter Name"
          className={inputBaseClass}
        />

        {/* 2. Enter Email Address * */}
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Enter Email Address *"
          aria-label="Enter Email Address"
          className={inputBaseClass}
        />

        {/* 3. Dial Code (+91) + Enter Mobile Number * */}
        <div className="flex items-stretch gap-2">
          <div className="relative w-[88px] shrink-0">
            <select
              value={form.dialCode}
              onChange={(e) => setForm({ ...form, dialCode: e.target.value })}
              aria-label="Country Dial Code"
              className={`w-full h-full appearance-none pl-3 pr-7 ${padY} rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 text-sm font-medium text-[#0B1F22] focus:outline-none cursor-pointer`}
            >
              {COUNTRY_DIAL_CODES.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.code}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-600 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <input
            type="tel"
            required
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="Enter Mobile Number *"
            aria-label="Enter Mobile Number"
            className={`${inputBaseClass} flex-1 min-w-0`}
          />
        </div>

        {/* 4 & 5. Select State * + Select City * */}
        <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-3.5'}>
          <div className="relative">
            <select
              required
              value={form.state}
              onChange={(e) => handleStateChange(e.target.value)}
              aria-label="Select State"
              className={`${selectBaseClass} ${!form.state ? 'text-slate-500' : 'text-[#0B1F22]'}`}
            >
              <option value="">Select State *</option>
              {statesList.map((st) => (
                <option key={st} value={st} className="text-[#0B1F22]">
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              aria-label="Select City"
              disabled={!form.state}
              className={`${selectBaseClass} ${
                !form.city ? 'text-slate-500' : 'text-[#0B1F22]'
              } disabled:bg-slate-50 disabled:cursor-not-allowed`}
            >
              <option value="">{form.state ? 'Select City *' : 'Select City *'}</option>
              {availableCities.map((ct) => (
                <option key={ct} value={ct} className="text-[#0B1F22]">
                  {ct}
                </option>
              ))}
              {form.state && !availableCities.includes('Other City') && (
                <option value="Other City" className="text-[#0B1F22]">
                  Other City
                </option>
              )}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 6 & 7. Management + Select Course * */}
        <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-3.5'}>
          <div className="relative">
            <select
              required
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              aria-label="Select Department"
              className={`${selectBaseClass} ${!form.department ? 'text-slate-500' : 'text-[#0B1F22]'}`}
            >
              <option value="">Select Stream *</option>
              {FORM_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept} className="text-[#0B1F22]">
                  {dept}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              required
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              aria-label="Select Course"
              className={`${selectBaseClass} ${!form.course ? 'text-slate-500' : 'text-[#0B1F22]'}`}
            >
              <option value="">Select Course *</option>
              {FORM_COURSES.map((course) => (
                <option key={course} value={course} className="text-[#0B1F22]">
                  {course}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 8. Select Specialization * */}
        <div className="relative">
          <select
            required
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            aria-label="Select Specialization"
            className={`${selectBaseClass} ${
              !form.specialization ? 'text-slate-500' : 'text-[#0B1F22]'
            }`}
          >
            <option value="">Select Specialization *</option>
            {FORM_SPECIALIZATIONS.map((spec) => (
              <option key={spec} value={spec} className="text-[#0B1F22]">
                {spec}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* 9. Visual Canvas Captcha + Refresh + Enter Captcha */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch pt-0.5">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-2xs">
            <canvas
              ref={canvasRef}
              width={150}
              height={42}
              aria-label="Security Captcha Image"
              className="h-[42px] w-[138px] sm:w-[144px] rounded-lg select-none"
            />
            <button
              type="button"
              onClick={refreshCaptcha}
              title="Refresh Captcha"
              aria-label="Refresh Captcha"
              className="p-2 rounded-lg text-slate-700 hover:text-[#0F766E] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            required
            autoComplete="off"
            value={form.captchaInput}
            onChange={(e) => setForm({ ...form, captchaInput: e.target.value })}
            placeholder="Enter Captcha"
            aria-label="Enter Captcha"
            className={inputBaseClass}
          />
        </div>

        {/* 10. Consent Checkbox * */}
        <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            required
            checked={form.agreed}
            onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E] cursor-pointer shrink-0 accent-[#0F766E]"
          />
          <span className="text-[11.5px] text-slate-700 leading-relaxed">
            I agree to receive information regarding my submitted enquiry by signing up on{' '}
            <strong className="text-[#0B1F22]">MBA Vidya (Aspiring Life Consultants Pvt. Ltd.)</strong> *
          </span>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="mv-btn-emerald w-full py-3.5 px-6 text-sm tracking-wide flex items-center justify-center gap-2 mt-1 disabled:opacity-60"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E0823D]" />
          <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-0.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>100% Unbiased, Data-Backed MBA Counselling</span>
        </div>
      </form>
    </div>
  );
}

/**
 * CounsellorApplicationModal (.jsx)
 * Opens whenever a student clicks "I Choose" on any of the 11 abroad country cards.
 */
export default function CounsellorApplicationModal({
  isOpen,
  onClose,
  selectedCountry = null
}) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[95] bg-[#0B1F22]/75 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Counsellor Application Registration Modal"
    >
      <div
        className="relative w-full max-w-[460px] bg-white rounded-3xl shadow-[0_30px_80px_rgba(11,31,34,0.45)] border border-[#E5E0D5] overflow-hidden my-auto max-h-[94dvh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1F22] via-[#C86D2D] to-[#0F766E] shrink-0" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Application Form"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0B1F22] text-slate-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto px-5 sm:px-7 pt-6 pb-6">
          <CounsellorApplicationForm
            selectedCountry={selectedCountry}
            onSuccess={onClose}
            sourceFormLabel="Counsellor Application Modal"
          />
        </div>
      </div>
    </div>
  );
}
