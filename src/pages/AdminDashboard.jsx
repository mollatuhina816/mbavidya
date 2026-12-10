import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  LogOut,
  Users,
  Building2,
  GraduationCap,
  Award,
  HelpCircle,
  Settings,
  Globe,
  Plus,
  Trash2,
  Save,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  Download
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { apiFetch } from '../utils/api';

const TOKEN_KEY = 'mbavidya_admin_token';

export default function AdminDashboard() {
  const {
    colleges,
    teachers,
    successStories,
    faqs,
    settings,
    iem,
    refreshData
  } = useSiteData();

  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [authChecked, setAuthChecked] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: '' });
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('leads');
  const [leads, setLeads] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [busy, setBusy] = useState(false);

  // Forms
  const [newCollege, setNewCollege] = useState({
    name: '',
    location: '',
    programs: 'PGDM, MBA',
    fee: '',
    avgPackage: '',
    highestPackage: '',
    affiliations: 'AICTE, NBA',
    logoUrl: '',
    campusImage: '',
    videoUrl: ''
  });

  const [newStory, setNewStory] = useState({
    studentName: '',
    location: '',
    college: '',
    specialization: '',
    batch: '2026-2028',
    photo: '',
    quote: ''
  });

  const [newFaq, setNewFaq] = useState({ q: '', a: '' });
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [iemDraft, setIemDraft] = useState(iem || {});
  const [teacherDraft, setTeacherDraft] = useState(teachers[0] || {});

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    if (iem) setIemDraft(iem);
  }, [iem]);

  useEffect(() => {
    if (teachers[0]) setTeacherDraft(teachers[0]);
  }, [teachers]);

  const notify = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  const authFetch = useCallback(
    async (url, options = {}) => {
      const res = await apiFetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {})
        }
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        throw new Error('Session expired. Please log in again.');
      }
      const rawText = await res.text();
      let data = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch {
          throw new Error('Invalid JSON response from API server.');
        }
      }
      if (!res.ok) throw new Error(data.error || 'Request failed');
      return data;
    },
    [token]
  );

  const loadLeads = useCallback(async () => {
    if (!token) return;
    try {
      const rows = await authFetch('/api/admin/leads');
      setLeads(rows);
    } catch {}
  }, [token, authFetch]);

  useEffect(() => {
    if (!token) {
      setAuthChecked(true);
      return;
    }
    authFetch('/api/admin/me')
      .then(() => {
        setAuthChecked(true);
        loadLeads();
      })
      .catch(() => {
        setAuthChecked(true);
      });
  }, [token, authFetch, loadLeads]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const rawText = await res.text();
      let json = {};
      if (rawText) {
        try {
          json = JSON.parse(rawText);
        } catch {
          throw new Error('Backend API server is not running. Run "npm run server" (port 5000) and try again.');
        }
      } else if (!res.ok) {
        throw new Error('Backend API server is not reachable on port 5000. Run "npm run server" and try again.');
      }
      if (!res.ok) throw new Error(json.error || 'Invalid credentials');
      localStorage.setItem(TOKEN_KEY, json.token);
      setToken(json.token);
    } catch (err) {
      setLoginError(err.message || 'Unable to connect to Admin API.');
    }
  };

  const handleLogout = async () => {
    try {
      await authFetch('/api/admin/logout', { method: 'POST' });
    } catch {}
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
  };

  const exportLeadsCsv = () => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Location', 'Program', 'Specialization', 'College', 'Source Page', 'Status', 'Created At'];
    const csvRows = [
      headers.join(','),
      ...leads.map((l) =>
        [
          l.id,
          l.fullName,
          l.phone,
          l.email,
          l.location,
          l.program,
          l.specialization,
          l.collegeInterest,
          l.sourcePage,
          l.status,
          l.createdAt
        ]
          .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mbavidya-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#E2E8F0] flex items-center justify-center font-sans text-sm text-slate-600">
        Loading MBA Vidya Admin CMS...
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#E2E8F0] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-300 shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-[#FDCE45] flex items-center justify-center mx-auto shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="font-vintage text-2xl font-extrabold text-slate-950">
              MBA Vidya Dynamic CMS
            </h1>
            <p className="text-xs text-slate-500 font-sans">
              Sign in to manage Colleges, /iem Page, Teachers, Stories & Leads
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[11px] font-sans font-bold uppercase text-slate-600 block mb-1">
                Username
              </label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-sans font-bold uppercase text-slate-600 block mb-1">
                Password
              </label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl vintage-btn-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Sign In to Admin Panel
            </button>
          </form>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
            <Link to="/" className="text-slate-600 hover:text-black font-semibold flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Site
            </Link>
            <span className="text-[10px] font-sans text-slate-400">Default: admin / mbavidya2026</span>
          </div>
        </div>
      </div>
    );
  }

  const navTabs = [
    { id: 'leads', label: `Leads (${leads.length})`, icon: Users },
    { id: 'colleges', label: `Colleges (${colleges.length})`, icon: Building2 },
    { id: 'iem', label: 'IEM /iem Page', icon: Globe },
    { id: 'teachers', label: `Teachers (${teachers.length})`, icon: GraduationCap },
    { id: 'stories', label: `Our Pride (${successStories.length})`, icon: Award },
    { id: 'faqs', label: `FAQs (${faqs.length})`, icon: HelpCircle },
    { id: 'settings', label: 'Site Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#E2E8F0] text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="bg-white rounded-3xl border border-slate-300 p-5 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-950 text-[#FDCE45] flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-vintage text-xl font-extrabold text-slate-950">
                MBA Vidya Dynamic Admin CMS
              </h1>
              <p className="text-xs font-sans text-slate-500">
                Live SQLite Backend • Instant Real-Time Updates Across All Pages
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800"
            >
              View Website
            </Link>
            <Link
              to="/iem"
              className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-800"
            >
              View /iem Page
            </Link>
            <button
              onClick={() => {
                refreshData();
                loadLeads();
                notify('Synced latest live database records.');
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-700 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 bg-white p-2 rounded-2xl border border-slate-300 shadow-xs">
          {navTabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-sans font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-950 text-[#FDCE45] shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            TAB 1: LEADS INBOX
           ============================================================ */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-vintage text-xl font-bold text-slate-950">Student Inquiries & Leads</h2>
                <p className="text-xs text-slate-500">All leads submitted from Homepage, College Detail Pages, and /iem Landing Page.</p>
              </div>
              <button
                onClick={exportLeadsCsv}
                className="px-4 py-2 rounded-xl vintage-btn-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#FDCE45]" /> Export CSV
              </button>
            </div>

            {leads.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-2xl">
                No leads recorded yet. Submit a form on `/` or `/iem` to see live leads appear here instantly!
              </div>
            ) : (
              <div className="overflow-x-auto -mx-2 sm:mx-0 px-2 sm:px-0">
                <table className="w-full min-w-[680px] text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-600 font-sans uppercase text-[10px]">
                      <th className="p-3 rounded-l-xl">Student</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Interest / Program</th>
                      <th className="p-3">Source</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 rounded-r-xl text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {leads.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">
                          {l.fullName}
                          <div className="text-[10px] font-sans text-slate-400">{l.location || 'N/A'}</div>
                        </td>
                        <td className="p-3 font-sans">
                          <div className="font-semibold text-slate-800">{l.phone}</div>
                          <div className="text-slate-500">{l.email}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-900">{l.collegeInterest || l.program || 'General'}</div>
                          <div className="text-slate-500">{l.specialization || l.teacherInterest || ''}</div>
                        </td>
                        <td className="p-3 font-sans">
                          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold">
                            {l.sourcePage}
                          </span>
                        </td>
                        <td className="p-3">
                          <select
                            value={l.status}
                            onChange={async (e) => {
                              await authFetch(`/api/admin/leads/${l.id}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: e.target.value })
                              });
                              loadLeads();
                              notify(`Updated lead #${l.id} status.`);
                            }}
                            className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Converted">Converted</option>
                          </select>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={async () => {
                              await authFetch(`/api/admin/leads/${l.id}`, { method: 'DELETE' });
                              loadLeads();
                              notify('Lead deleted.');
                            }}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                            title="Delete lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            TAB 2: COLLEGES MANAGER
           ============================================================ */}
        {activeTab === 'colleges' && (
          <div className="space-y-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await authFetch('/api/admin/colleges', {
                    method: 'POST',
                    body: JSON.stringify(newCollege)
                  });
                  setNewCollege({
                    name: '',
                    location: '',
                    programs: 'PGDM, MBA',
                    fee: '',
                    avgPackage: '',
                    highestPackage: '',
                    affiliations: 'AICTE, NBA',
                    logoUrl: '',
                    campusImage: '',
                    videoUrl: ''
                  });
                  await refreshData();
                  notify('New college added to live database!');
                } finally {
                  setBusy(false);
                }
              }}
              className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-4"
            >
              <h2 className="font-vintage text-lg font-bold text-slate-950 flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#D49520]" /> Add New Business School
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <input
                  placeholder="College Full Name *"
                  value={newCollege.name}
                  onChange={(e) => setNewCollege({ ...newCollege, name: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                  required
                />
                <input
                  placeholder="City / Location *"
                  value={newCollege.location}
                  onChange={(e) => setNewCollege({ ...newCollege, location: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                  required
                />
                <input
                  placeholder="Programs (e.g. PGDM, MBA)"
                  value={newCollege.programs}
                  onChange={(e) => setNewCollege({ ...newCollege, programs: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
                <input
                  placeholder="Course Fee (e.g. ₹ 10.50 Lakh)"
                  value={newCollege.fee}
                  onChange={(e) => setNewCollege({ ...newCollege, fee: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
                <input
                  placeholder="Avg CTC (e.g. 9,00,000/-)"
                  value={newCollege.avgPackage}
                  onChange={(e) => setNewCollege({ ...newCollege, avgPackage: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
                <input
                  placeholder="Highest CTC (e.g. 24,00,000/-)"
                  value={newCollege.highestPackage}
                  onChange={(e) => setNewCollege({ ...newCollege, highestPackage: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
                <input
                  placeholder="Approvals (AICTE, NBA)"
                  value={newCollege.affiliations}
                  onChange={(e) => setNewCollege({ ...newCollege, affiliations: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
                <input
                  placeholder="Campus Image URL (/assets/...)"
                  value={newCollege.campusImage}
                  onChange={(e) => setNewCollege({ ...newCollege, campusImage: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Add College Live
              </button>
            </form>

            <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-3">
              <h3 className="font-vintage text-lg font-bold text-slate-950">
                Live Colleges Directory ({colleges.length})
              </h3>
              <div className="max-h-[460px] overflow-y-auto divide-y divide-slate-200 text-xs">
                {colleges.map((c) => (
                  <div key={c.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-slate-900">{c.name}</div>
                      <div className="text-slate-500 font-sans">
                        {c.location} • {c.programs} • Fee: {c.fee} • Avg: {c.avgPackage}
                      </div>
                    </div>
                    <button
                      onClick={async () => {
                        if (!confirm(`Delete ${c.name}?`)) return;
                        await authFetch(`/api/admin/colleges/${c.id}`, { method: 'DELETE' });
                        await refreshData();
                        notify(`Deleted ${c.name}.`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: IEM /iem LANDING PAGE EDITOR
           ============================================================ */}
        {activeTab === 'iem' && iemDraft?.hero && (
          <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-vintage text-xl font-bold text-slate-950">
                  IEM Landing Page Manager (`/iem`)
                </h2>
                <p className="text-xs text-slate-500">
                  Dynamically update session year (2026-27), hero banner, buttons, and footer for www.mbavidya.app/iem
                </p>
              </div>
              <button
                onClick={async () => {
                  setBusy(true);
                  try {
                    await authFetch('/api/admin/iem', {
                      method: 'PUT',
                      body: JSON.stringify(iemDraft)
                    });
                    await refreshData();
                    notify('Saved /iem landing page changes live!');
                  } finally {
                    setBusy(false);
                  }
                }}
                disabled={busy}
                className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#FDCE45]" /> Save /iem Changes
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Admission Session</label>
                <input
                  value={iemDraft.session || ''}
                  onChange={(e) => setIemDraft({ ...iemDraft, session: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Hero Badge Text</label>
                <input
                  value={iemDraft.hero.badgeText || ''}
                  onChange={(e) =>
                    setIemDraft({ ...iemDraft, hero: { ...iemDraft.hero, badgeText: e.target.value } })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Form Title</label>
                <input
                  value={iemDraft.hero.formTitle || ''}
                  onChange={(e) =>
                    setIemDraft({ ...iemDraft, hero: { ...iemDraft.hero, formTitle: e.target.value } })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Brochure Button Text</label>
                <input
                  value={iemDraft.hero.brochureBtnText || ''}
                  onChange={(e) =>
                    setIemDraft({ ...iemDraft, hero: { ...iemDraft.hero, brochureBtnText: e.target.value } })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div className="md:col-span-2">
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Hero Subtitle</label>
                <textarea
                  rows={2}
                  value={iemDraft.hero.subtitle || ''}
                  onChange={(e) =>
                    setIemDraft({ ...iemDraft, hero: { ...iemDraft.hero, subtitle: e.target.value } })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div className="md:col-span-2">
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Footer Text</label>
                <input
                  value={iemDraft.footerText || ''}
                  onChange={(e) => setIemDraft({ ...iemDraft, footerText: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: TEACHERS MANAGER
           ============================================================ */}
        {activeTab === 'teachers' && teacherDraft?.name && (
          <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-vintage text-xl font-bold text-slate-950">Chief Mentor Profile ({teacherDraft.name})</h2>
              <button
                onClick={async () => {
                  await authFetch(`/api/admin/teachers/${teacherDraft.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(teacherDraft)
                  });
                  await refreshData();
                  notify('Updated mentor profile live!');
                }}
                className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#FDCE45]" /> Save Teacher Profile
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Name</label>
                <input
                  value={teacherDraft.name || ''}
                  onChange={(e) => setTeacherDraft({ ...teacherDraft, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Closing Signature</label>
                <input
                  value={teacherDraft.closingSignature || ''}
                  onChange={(e) => setTeacherDraft({ ...teacherDraft, closingSignature: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
              <div className="md:col-span-2">
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Teaching Philosophy Quote</label>
                <textarea
                  rows={2}
                  value={teacherDraft.philosophy?.quote || ''}
                  onChange={(e) =>
                    setTeacherDraft({
                      ...teacherDraft,
                      philosophy: { ...(teacherDraft.philosophy || {}), quote: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 5: OUR PRIDE STORIES
           ============================================================ */}
        {activeTab === 'stories' && (
          <div className="space-y-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await authFetch('/api/admin/stories', {
                  method: 'POST',
                  body: JSON.stringify(newStory)
                });
                setNewStory({ studentName: '', location: '', college: '', specialization: '', batch: '2026-2028', photo: '', quote: '' });
                await refreshData();
                notify('Added new student success story!');
              }}
              className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-4 text-xs"
            >
              <h2 className="font-vintage text-lg font-bold text-slate-950">Add Student Success Story</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input placeholder="Student Name *" required value={newStory.studentName} onChange={(e) => setNewStory({ ...newStory, studentName: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
                <input placeholder="Location (e.g. Kolkata)" value={newStory.location} onChange={(e) => setNewStory({ ...newStory, location: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
                <input placeholder="Admitted College (e.g. IEM)" value={newStory.college} onChange={(e) => setNewStory({ ...newStory, college: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
                <input placeholder="Specialization" value={newStory.specialization} onChange={(e) => setNewStory({ ...newStory, specialization: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
                <input placeholder="Batch (e.g. 2026-2028)" value={newStory.batch} onChange={(e) => setNewStory({ ...newStory, batch: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
                <input placeholder="Photo URL (/assets/pride/...)" value={newStory.photo} onChange={(e) => setNewStory({ ...newStory, photo: e.target.value })} className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <textarea rows={2} placeholder="Student Quote" value={newStory.quote} onChange={(e) => setNewStory({ ...newStory, quote: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              <button type="submit" className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase cursor-pointer">
                Add Story Live
              </button>
            </form>

            <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md divide-y divide-slate-200 text-xs">
              {successStories.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-slate-900">{s.studentName} — {s.college}</div>
                    <div className="text-slate-500">{s.location} • {s.specialization} • {s.batch}</div>
                  </div>
                  <button
                    onClick={async () => {
                      await authFetch(`/api/admin/stories/${s.id}`, { method: 'DELETE' });
                      await refreshData();
                      notify('Story removed.');
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 6: FAQS MANAGER
           ============================================================ */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await authFetch('/api/admin/faqs', { method: 'POST', body: JSON.stringify(newFaq) });
                setNewFaq({ q: '', a: '' });
                await refreshData();
                notify('FAQ added live!');
              }}
              className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-3 text-xs"
            >
              <h2 className="font-vintage text-lg font-bold text-slate-950">Add FAQ Item</h2>
              <input placeholder="Question *" required value={newFaq.q} onChange={(e) => setNewFaq({ ...newFaq, q: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              <textarea rows={2} placeholder="Answer *" required value={newFaq.a} onChange={(e) => setNewFaq({ ...newFaq, a: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              <button type="submit" className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase cursor-pointer">
                Add FAQ Live
              </button>
            </form>

            <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md divide-y divide-slate-200 text-xs">
              {faqs.map((f) => (
                <div key={f.id} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-slate-900">{f.q}</div>
                    <div className="text-slate-600 mt-1">{f.a}</div>
                  </div>
                  <button
                    onClick={async () => {
                      await authFetch(`/api/admin/faqs/${f.id}`, { method: 'DELETE' });
                      await refreshData();
                      notify('FAQ deleted.');
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 7: GLOBAL SITE SETTINGS
           ============================================================ */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl border border-slate-300 p-6 shadow-md space-y-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-vintage text-xl font-bold text-slate-950">Global Site Settings</h2>
                <p className="text-slate-500">Update phone numbers, WhatsApp, YouTube Shorts video ID, and admission session site-wide.</p>
              </div>
              <button
                onClick={async () => {
                  await authFetch('/api/admin/settings', {
                    method: 'PUT',
                    body: JSON.stringify(settingsDraft)
                  });
                  await refreshData();
                  notify('Global site settings saved live!');
                }}
                className="px-5 py-2.5 rounded-xl vintage-btn-primary text-xs font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#FDCE45]" /> Save Settings
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Primary Helpline Phone</label>
                <input value={settingsDraft.primaryPhone || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, primaryPhone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Secondary Helpline Phone</label>
                <input value={settingsDraft.secondaryPhone || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, secondaryPhone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">WhatsApp Number (digits only)</label>
                <input value={settingsDraft.whatsappNumber || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">YouTube Shorts Video ID</label>
                <input value={settingsDraft.shortsVideoId || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, shortsVideoId: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Admission Cycle</label>
                <input value={settingsDraft.admissionCycle || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, admissionCycle: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div>
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">Admissions Email</label>
                <input value={settingsDraft.email || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300" />
              </div>
              <div className="md:col-span-2">
                <label className="font-sans font-bold uppercase text-slate-500 block mb-1">
                  Razorpay Payment Page URL (₹1,000 Counsellor Application)
                </label>
                <input
                  type="url"
                  placeholder="https://rzp.io/rzp/your-payment-page-link"
                  value={settingsDraft.razorpayPaymentUrl || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, razorpayPaymentUrl: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
