import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { collegesData } from '../src/data/collegesData.js';
import {
  teachersOnBoard,
  managementTimesIssues,
  ourPrideSuccess,
  gdpiModules,
  globalMbaCountries
} from '../src/data/contentData.js';
import { defaultIemData } from './iemSeed.js';
import { defaultYoutubeShorts } from './youtubeShortsSeed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'mbavidya.db');

fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL;');

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'college';
}

const DEFAULT_FAQS = [
  {
    q: "How does MBA Vidya provide subsidized fees on college application forms?",
    a: "As an accredited admissions and academic advisory network partnering with over 64+ premier Indian management institutions, colleges provide us with subsidized and zero-fee application vouchers for our counseled candidates, saving thousands across multiple institutional applications."
  },
  {
    q: "What is the primary difference between MBA and PGDM in India?",
    a: "An MBA is a degree awarded by universities (or affiliated university colleges). A PGDM is an autonomous diploma awarded by institutes approved directly by AICTE. Both hold equal corporate recruitment standing, but PGDM curricula are updated frequently by industry advisory councils, often facilitating higher placement agility."
  },
  {
    q: "Are the GD/PI classes completely complimentary with counseling?",
    a: "Yes. When you shortlist or apply to your target B-schools through MBA Vidya, you automatically unlock complimentary access to our Online and Offline GD/PI masterclasses, 1-on-1 mock interview drills, soft skills sessions, and WAT essay assessments without paying separate coaching fees."
  },
  {
    q: "How do I schedule a 1-on-1 session with the Teachers on Board?",
    a: "Simply click on any mentor card under the 'Teachers on Board' section or click 'Free Guidance' in the navigation bar. Select your mentor and preferred domain, and our academic advisory desk will schedule your 30-minute private consultation slot."
  },
  {
    q: "Can I secure admissions if my CAT or XAT percentile is below 70?",
    a: "Yes. Many esteemed AICTE-approved B-Schools evaluate holistic profile parameters including undergraduate performance, MAT / CMAT / ATMA / NMAT scores, diversity points, and personal interview performance where average packages reach ₹8 to ₹12 LPA."
  }
];

const DEFAULT_SETTINGS = {
  primaryPhone: '+91 90517 72900',
  secondaryPhone: '+91 90517 73700',
  whatsappNumber: '919051772900',
  email: 'admissions@mbavidya.in',
  admissionCycle: '2026-27',
  shortsVideoId: 'Jsqv4uUrnM4',
  razorpayPaymentUrl: 'https://rzp.io/rzp/CW9aPTqM',
  counsellingFeeAmount: '1000',
  iemScriptUrl: 'https://script.google.com/macros/s/AKfycbzO0XwNrNc5BqJm6r8s9rVXbZMHzKngwkgYkBNsWkgdmKsc6V5k1v_ygbGl4z-UaH5yFg/exec'
};

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS colleges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      location TEXT DEFAULT '',
      programs TEXT DEFAULT 'PGDM',
      fee TEXT DEFAULT '',
      highestPackage TEXT DEFAULT '',
      avgPackage TEXT DEFAULT '',
      onlineAppCost TEXT DEFAULT '1200/-',
      guideMeCost TEXT DEFAULT '600/-',
      affiliations TEXT DEFAULT '["AICTE"]',
      logoUrl TEXT DEFAULT '',
      campusImage TEXT DEFAULT '',
      videoUrl TEXT DEFAULT '',
      videoThumbnail TEXT DEFAULT '',
      sortOrder INTEGER DEFAULT 0,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      dataJson TEXT NOT NULL,
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS success_stories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentName TEXT NOT NULL,
      location TEXT DEFAULT '',
      college TEXT DEFAULT '',
      convertedCollege TEXT DEFAULT '',
      specialization TEXT DEFAULT '',
      batch TEXT DEFAULT '2026-2028',
      photo TEXT DEFAULT '',
      quote TEXT DEFAULT '',
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS magazines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      edition TEXT DEFAULT '',
      coverTag TEXT DEFAULT '',
      coverImage TEXT DEFAULT '',
      description TEXT DEFAULT '',
      highlights TEXT DEFAULT '[]',
      readTime TEXT DEFAULT '15 mins read',
      downloads TEXT DEFAULT '10,000+ Downloads',
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS gdpi_modules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataJson TEXT NOT NULL,
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS global_mba_countries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataJson TEXT NOT NULL,
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS iem_page (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      dataJson TEXT NOT NULL,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT NOT NULL,
      email TEXT DEFAULT '',
      phone TEXT NOT NULL,
      location TEXT DEFAULT '',
      program TEXT DEFAULT '',
      specialization TEXT DEFAULT '',
      collegeInterest TEXT DEFAULT '',
      teacherInterest TEXT DEFAULT '',
      score TEXT DEFAULT '',
      sourcePage TEXT DEFAULT '/',
      sourceForm TEXT DEFAULT 'General Inquiry',
      status TEXT DEFAULT 'New',
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      token TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS youtube_shorts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      videoId TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT DEFAULT 'MBA Vidya Official',
      sortOrder INTEGER DEFAULT 0
    );
  `);

  seedIfEmpty();
}

function seedIfEmpty() {
  // 1. Seed 64 Colleges
  const collegeCount = db.prepare('SELECT COUNT(*) AS cnt FROM colleges').get().cnt;
  if (collegeCount === 0) {
    const insertCollege = db.prepare(`
      INSERT INTO colleges (
        slug, name, location, programs, fee, highestPackage, avgPackage,
        onlineAppCost, guideMeCost, affiliations, logoUrl, campusImage,
        videoUrl, videoThumbnail, sortOrder
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const usedSlugs = new Set();
    collegesData.forEach((c, idx) => {
      let baseSlug = slugify(c.name);
      let finalSlug = baseSlug;
      let counter = 2;
      while (usedSlugs.has(finalSlug)) {
        finalSlug = `${baseSlug}-${counter++}`;
      }
      usedSlugs.add(finalSlug);

      insertCollege.run(
        finalSlug,
        c.name || '',
        c.location || '',
        c.programs || 'PGDM',
        c.fee || '',
        c.highestPackage || '',
        c.avgPackage || '',
        c.onlineAppCost || '1200/-',
        c.guideMeCost || '600/-',
        JSON.stringify(c.affiliations || ['AICTE']),
        c.logoUrl || '',
        c.campusImage || c.clgPicUrl || '',
        c.videoUrl || '',
        c.videoThumbnail || '',
        idx + 1
      );
    });
  }

  // 2. Seed Teachers (Sajal Mitra)
  const teacherCount = db.prepare('SELECT COUNT(*) AS cnt FROM teachers').get().cnt;
  if (teacherCount === 0) {
    const insertTeacher = db.prepare('INSERT INTO teachers (name, dataJson, sortOrder) VALUES (?, ?, ?)');
    teachersOnBoard.forEach((t, idx) => {
      insertTeacher.run(t.name, JSON.stringify(t), idx + 1);
    });
  }

  // 3. Seed Our Pride Success Stories
  const storyCount = db.prepare('SELECT COUNT(*) AS cnt FROM success_stories').get().cnt;
  if (storyCount === 0) {
    const insertStory = db.prepare(`
      INSERT INTO success_stories (studentName, location, college, convertedCollege, specialization, batch, photo, quote, sortOrder)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    ourPrideSuccess.forEach((s, idx) => {
      insertStory.run(
        s.studentName,
        s.location || '',
        s.college || '',
        s.convertedCollege || s.college || '',
        s.specialization || '',
        s.batch || '2026-2028',
        s.photo || '',
        s.quote || '',
        idx + 1
      );
    });
  }

  // 4. Seed Magazines
  const magCount = db.prepare('SELECT COUNT(*) AS cnt FROM magazines').get().cnt;
  if (magCount === 0) {
    const insertMag = db.prepare(`
      INSERT INTO magazines (slug, title, edition, coverTag, coverImage, description, highlights, readTime, downloads, sortOrder)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    managementTimesIssues.forEach((m, idx) => {
      insertMag.run(
        m.id || `vol-${idx + 1}`,
        m.title,
        m.edition || '',
        m.coverTag || '',
        m.coverImage || '',
        m.description || '',
        JSON.stringify(m.highlights || []),
        m.readTime || '15 mins read',
        m.downloads || '10,000+ Downloads',
        idx + 1
      );
    });
  }

  // 5. Seed FAQs
  const faqCount = db.prepare('SELECT COUNT(*) AS cnt FROM faqs').get().cnt;
  if (faqCount === 0) {
    const insertFaq = db.prepare('INSERT INTO faqs (question, answer, sortOrder) VALUES (?, ?, ?)');
    DEFAULT_FAQS.forEach((f, idx) => {
      insertFaq.run(f.q, f.a, idx + 1);
    });
  }

  // 6. Seed GD/PI Modules
  const gdpiCount = db.prepare('SELECT COUNT(*) AS cnt FROM gdpi_modules').get().cnt;
  if (gdpiCount === 0) {
    const insertGdpi = db.prepare('INSERT INTO gdpi_modules (dataJson, sortOrder) VALUES (?, ?)');
    gdpiModules.forEach((mod, idx) => {
      insertGdpi.run(JSON.stringify(mod), idx + 1);
    });
  }

  // 7. Seed Global MBA Countries
  const globalCount = db.prepare('SELECT COUNT(*) AS cnt FROM global_mba_countries').get().cnt;
  if (globalCount === 0) {
    const insertGlobal = db.prepare('INSERT INTO global_mba_countries (dataJson, sortOrder) VALUES (?, ?)');
    globalMbaCountries.forEach((country, idx) => {
      insertGlobal.run(JSON.stringify(country), idx + 1);
    });
  }

  // 8. Seed IEM Landing Page (Session 2026-27)
  const iemRow = db.prepare('SELECT id FROM iem_page WHERE id = 1').get();
  if (!iemRow) {
    db.prepare('INSERT INTO iem_page (id, dataJson) VALUES (1, ?)').run(JSON.stringify(defaultIemData));
  }

  // 9. Seed Site Settings
  const upsertSetting = db.prepare('INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)');
  Object.entries(DEFAULT_SETTINGS).forEach(([k, v]) => {
    upsertSetting.run(k, String(v));
  });
  // Ensure empty razorpayPaymentUrl is populated with the default Razorpay Payment Page link
  db.prepare("UPDATE site_settings SET value = ? WHERE key = 'razorpayPaymentUrl' AND (value IS NULL OR TRIM(value) = '')")
    .run(DEFAULT_SETTINGS.razorpayPaymentUrl);

  // 10. Seed MBA Vidya YouTube Shorts
  const shortsCount = db.prepare('SELECT COUNT(*) AS cnt FROM youtube_shorts').get().cnt;
  if (shortsCount === 0) {
    const insertShort = db.prepare(
      'INSERT OR IGNORE INTO youtube_shorts (videoId, title, category, sortOrder) VALUES (?, ?, ?, ?)'
    );
    defaultYoutubeShorts.forEach((s, idx) => {
      insertShort.run(s.videoId, s.title, s.category || 'MBA Vidya Official', idx + 1);
    });
  }
}

// Helper query functions
export function getAllColleges() {
  const rows = db.prepare('SELECT * FROM colleges ORDER BY sortOrder ASC, id ASC').all();
  return rows.map((r) => ({
    ...r,
    affiliations: JSON.parse(r.affiliations || '[]'),
    clgPicUrl: r.campusImage
  }));
}

export function getAllTeachers() {
  const rows = db.prepare('SELECT * FROM teachers ORDER BY sortOrder ASC, id ASC').all();
  return rows.map((r) => ({
    ...JSON.parse(r.dataJson),
    id: r.id
  }));
}

export function getAllStories() {
  return db.prepare('SELECT * FROM success_stories ORDER BY sortOrder ASC, id ASC').all();
}

export function getAllMagazines() {
  const rows = db.prepare('SELECT * FROM magazines ORDER BY sortOrder ASC, id ASC').all();
  return rows.map((r) => ({
    ...r,
    id: r.slug,
    dbId: r.id,
    highlights: JSON.parse(r.highlights || '[]')
  }));
}

export function getAllFaqs() {
  const rows = db.prepare('SELECT * FROM faqs ORDER BY sortOrder ASC, id ASC').all();
  return rows.map((r) => ({ id: r.id, q: r.question, a: r.answer }));
}

export function getGdpiModules() {
  return db.prepare('SELECT * FROM gdpi_modules ORDER BY sortOrder ASC, id ASC').all().map((r) => JSON.parse(r.dataJson));
}

export function getGlobalMbaCountries() {
  return db.prepare('SELECT * FROM global_mba_countries ORDER BY sortOrder ASC, id ASC').all().map((r) => JSON.parse(r.dataJson));
}

export function getIemPageData() {
  const row = db.prepare('SELECT dataJson FROM iem_page WHERE id = 1').get();
  return row ? JSON.parse(row.dataJson) : defaultIemData;
}

export function getSiteSettings() {
  const rows = db.prepare('SELECT key, value FROM site_settings').all();
  const map = { ...DEFAULT_SETTINGS };
  rows.forEach((r) => {
    map[r.key] = r.value;
  });
  return map;
}

export function getAllYoutubeShorts() {
  return db.prepare('SELECT * FROM youtube_shorts ORDER BY sortOrder ASC, id ASC').all();
}

export function createAdminSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO admin_sessions (token, username) VALUES (?, ?)').run(token, username);
  return token;
}

export function validateAdminSession(token) {
  if (!token) return null;
  return db.prepare('SELECT token, username FROM admin_sessions WHERE token = ?').get(token) || null;
}

export function deleteAdminSession(token) {
  if (!token) return;
  db.prepare('DELETE FROM admin_sessions WHERE token = ?').run(token);
}
