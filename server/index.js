import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  db,
  initDatabase,
  slugify,
  getAllColleges,
  getAllTeachers,
  getAllStories,
  getAllMagazines,
  getAllFaqs,
  getGdpiModules,
  getGlobalMbaCountries,
  getIemPageData,
  getSiteSettings,
  getAllYoutubeShorts,
  createAdminSession,
  validateAdminSession,
  deleteAdminSession
} from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

initDatabase();

const app = express();
const PORT = process.env.PORT || 5000;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'mbavidya2026';

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Admin Auth Middleware
function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const session = validateAdminSession(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized. Please log in to Admin Panel.' });
  }
  req.admin = session;
  next();
}

// ============================================================
// PUBLIC DYNAMIC API ENDPOINTS
// ============================================================
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: 'sqlite', timestamp: new Date().toISOString() });
});

app.get('/api/bootstrap', (_req, res) => {
  try {
    res.json({
      colleges: getAllColleges(),
      teachers: getAllTeachers(),
      successStories: getAllStories(),
      magazines: getAllMagazines(),
      faqs: getAllFaqs(),
      gdpiModules: getGdpiModules(),
      globalMbaCountries: getGlobalMbaCountries(),
      settings: getSiteSettings(),
      iem: getIemPageData(),
      youtubeShorts: getAllYoutubeShorts()
    });
  } catch (err) {
    console.error('Bootstrap error:', err);
    res.status(500).json({ error: 'Failed to load site data' });
  }
});

app.get('/api/colleges', (_req, res) => {
  res.json(getAllColleges());
});

app.get('/api/colleges/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM colleges WHERE slug = ? OR CAST(id AS TEXT) = ?').get(req.params.slug, req.params.slug);
  if (!row) return res.status(404).json({ error: 'College not found' });
  res.json({
    ...row,
    affiliations: JSON.parse(row.affiliations || '[]'),
    clgPicUrl: row.campusImage
  });
});

app.get('/api/iem', (_req, res) => {
  res.json(getIemPageData());
});

app.get('/api/settings', (_req, res) => {
  res.json(getSiteSettings());
});

// Unified Lead Submission API (Saves to SQLite + optionally relays to Google Apps Script for /iem)
app.post('/api/leads', async (req, res) => {
  try {
    const {
      fullName = '',
      name = '',
      email = '',
      emailAddress = '',
      phone = '',
      phoneNumber = '',
      location = '',
      currentLocation = '',
      city = '',
      program = '',
      specialization = '',
      collegeInterest = '',
      teacherInterest = '',
      score = '',
      sourcePage = '/',
      sourceForm = 'General Form'
    } = req.body || {};

    const cleanName = String(fullName || name).trim();
    const cleanEmail = String(email || emailAddress).trim();
    const cleanPhone = String(phone || phoneNumber).trim();
    const cleanLoc = String(location || currentLocation || city).trim();

    if (!cleanName || !cleanPhone) {
      return res.status(400).json({ error: 'Full name and phone number are required.' });
    }

    const result = db.prepare(`
      INSERT INTO leads (
        fullName, email, phone, location, program, specialization,
        collegeInterest, teacherInterest, score, sourcePage, sourceForm, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')
    `).run(
      cleanName,
      cleanEmail,
      cleanPhone,
      cleanLoc,
      String(program || '').trim(),
      String(specialization || '').trim(),
      String(collegeInterest || '').trim(),
      String(teacherInterest || '').trim(),
      String(score || '').trim(),
      String(sourcePage || '/').trim(),
      String(sourceForm || 'General Form').trim()
    );

    // Optional non-blocking relay to user's existing Google Apps Script for /iem
    if (String(sourcePage).includes('/iem')) {
      const settings = getSiteSettings();
      if (settings.iemScriptUrl) {
        const params = new URLSearchParams({
          fullName: cleanName,
          emailAddress: cleanEmail,
          phoneNumber: cleanPhone,
          currentLocation: cleanLoc,
          specialization: String(specialization || '').trim(),
          sourcePage: 'mbavidya.app/iem',
          sourceForm: String(sourceForm || 'iemLeadForm')
        });
        fetch(settings.iemScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString()
        }).catch(() => {});
      }
    }

    res.status(201).json({
      success: true,
      result: 'success',
      id: Number(result.lastInsertRowid),
      message: 'Your application & guidance request has been saved successfully.'
    });
  } catch (err) {
    console.error('Lead submit error:', err);
    res.status(500).json({ error: 'Failed to submit inquiry.' });
  }
});

// ============================================================
// ADMIN AUTHENTICATION
// ============================================================
app.post('/api/admin/login', (req, res) => {
  const { username = '', password = '' } = req.body || {};
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = createAdminSession(username);
    return res.json({ success: true, token, username });
  }
  return res.status(401).json({ error: 'Invalid admin username or password.' });
});

app.post('/api/admin/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  deleteAdminSession(token);
  res.json({ success: true });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ authenticated: true, username: req.admin.username });
});

// ============================================================
// ADMIN CRUD: LEADS
// ============================================================
app.get('/api/admin/leads', requireAdmin, (_req, res) => {
  const rows = db.prepare('SELECT * FROM leads ORDER BY id DESC').all();
  res.json(rows);
});

app.patch('/api/admin/leads/:id', requireAdmin, (req, res) => {
  const { status } = req.body || {};
  if (!status) return res.status(400).json({ error: 'Status is required' });
  db.prepare('UPDATE leads SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/leads/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM leads WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============================================================
// ADMIN CRUD: COLLEGES
// ============================================================
app.post('/api/admin/colleges', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.name) return res.status(400).json({ error: 'College name is required' });
  const baseSlug = slugify(b.name);
  let slug = baseSlug;
  let n = 2;
  while (db.prepare('SELECT id FROM colleges WHERE slug = ?').get(slug)) {
    slug = `${baseSlug}-${n++}`;
  }
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sortOrder), 0) AS m FROM colleges').get().m;
  const affiliations = Array.isArray(b.affiliations)
    ? b.affiliations
    : String(b.affiliations || 'AICTE').split(',').map((s) => s.trim()).filter(Boolean);

  const info = db.prepare(`
    INSERT INTO colleges (
      slug, name, location, programs, fee, highestPackage, avgPackage,
      onlineAppCost, guideMeCost, affiliations, logoUrl, campusImage,
      videoUrl, videoThumbnail, sortOrder
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    b.name.trim(),
    b.location || '',
    b.programs || 'PGDM',
    b.fee || '',
    b.highestPackage || '',
    b.avgPackage || '',
    b.onlineAppCost || '1200/-',
    b.guideMeCost || '600/-',
    JSON.stringify(affiliations),
    b.logoUrl || '',
    b.campusImage || '',
    b.videoUrl || '',
    b.videoThumbnail || '',
    maxOrder + 1
  );
  res.status(201).json({ success: true, id: Number(info.lastInsertRowid), slug });
});

app.put('/api/admin/colleges/:id', requireAdmin, (req, res) => {
  const b = req.body || {};
  const affiliations = Array.isArray(b.affiliations)
    ? b.affiliations
    : String(b.affiliations || 'AICTE').split(',').map((s) => s.trim()).filter(Boolean);

  db.prepare(`
    UPDATE colleges SET
      name = ?, location = ?, programs = ?, fee = ?, highestPackage = ?,
      avgPackage = ?, onlineAppCost = ?, guideMeCost = ?, affiliations = ?,
      logoUrl = ?, campusImage = ?, videoUrl = ?
    WHERE id = ?
  `).run(
    b.name || '',
    b.location || '',
    b.programs || 'PGDM',
    b.fee || '',
    b.highestPackage || '',
    b.avgPackage || '',
    b.onlineAppCost || '1200/-',
    b.guideMeCost || '600/-',
    JSON.stringify(affiliations),
    b.logoUrl || '',
    b.campusImage || '',
    b.videoUrl || '',
    req.params.id
  );
  res.json({ success: true });
});

app.delete('/api/admin/colleges/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM colleges WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============================================================
// ADMIN CRUD: TEACHERS
// ============================================================
app.post('/api/admin/teachers', requireAdmin, (req, res) => {
  const data = req.body || {};
  if (!data.name) return res.status(400).json({ error: 'Teacher name is required' });
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sortOrder), 0) AS m FROM teachers').get().m;
  const info = db.prepare('INSERT INTO teachers (name, dataJson, sortOrder) VALUES (?, ?, ?)').run(
    data.name,
    JSON.stringify(data),
    maxOrder + 1
  );
  res.status(201).json({ success: true, id: Number(info.lastInsertRowid) });
});

app.put('/api/admin/teachers/:id', requireAdmin, (req, res) => {
  const data = req.body || {};
  db.prepare('UPDATE teachers SET name = ?, dataJson = ? WHERE id = ?').run(
    data.name || 'Mentor',
    JSON.stringify(data),
    req.params.id
  );
  res.json({ success: true });
});

app.delete('/api/admin/teachers/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM teachers WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============================================================
// ADMIN CRUD: SUCCESS STORIES
// ============================================================
app.post('/api/admin/stories', requireAdmin, (req, res) => {
  const s = req.body || {};
  if (!s.studentName) return res.status(400).json({ error: 'Student name is required' });
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sortOrder), 0) AS m FROM success_stories').get().m;
  const info = db.prepare(`
    INSERT INTO success_stories (studentName, location, college, convertedCollege, specialization, batch, photo, quote, sortOrder)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    s.studentName,
    s.location || '',
    s.college || '',
    s.convertedCollege || s.college || '',
    s.specialization || '',
    s.batch || '2026-2028',
    s.photo || '',
    s.quote || '',
    maxOrder + 1
  );
  res.status(201).json({ success: true, id: Number(info.lastInsertRowid) });
});

app.put('/api/admin/stories/:id', requireAdmin, (req, res) => {
  const s = req.body || {};
  db.prepare(`
    UPDATE success_stories SET
      studentName = ?, location = ?, college = ?, convertedCollege = ?,
      specialization = ?, batch = ?, photo = ?, quote = ?
    WHERE id = ?
  `).run(
    s.studentName || '',
    s.location || '',
    s.college || '',
    s.convertedCollege || s.college || '',
    s.specialization || '',
    s.batch || '2026-2028',
    s.photo || '',
    s.quote || '',
    req.params.id
  );
  res.json({ success: true });
});

app.delete('/api/admin/stories/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM success_stories WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============================================================
// ADMIN CRUD: FAQS
// ============================================================
app.post('/api/admin/faqs', requireAdmin, (req, res) => {
  const { q, a } = req.body || {};
  if (!q || !a) return res.status(400).json({ error: 'Question and answer are required' });
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sortOrder), 0) AS m FROM faqs').get().m;
  const info = db.prepare('INSERT INTO faqs (question, answer, sortOrder) VALUES (?, ?, ?)').run(q, a, maxOrder + 1);
  res.status(201).json({ success: true, id: Number(info.lastInsertRowid) });
});

app.put('/api/admin/faqs/:id', requireAdmin, (req, res) => {
  const { q, a } = req.body || {};
  db.prepare('UPDATE faqs SET question = ?, answer = ? WHERE id = ?').run(q || '', a || '', req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============================================================
// ADMIN CRUD: SITE SETTINGS & IEM LANDING PAGE (/iem)
// ============================================================
app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const settings = req.body || {};
  const upsert = db.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  Object.entries(settings).forEach(([k, v]) => {
    upsert.run(k, String(v ?? ''));
  });
  res.json({ success: true, settings: getSiteSettings() });
});

app.put('/api/admin/iem', requireAdmin, (req, res) => {
  const data = req.body || {};
  db.prepare('UPDATE iem_page SET dataJson = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = 1').run(JSON.stringify(data));
  res.json({ success: true, iem: getIemPageData() });
});

// ============================================================
// SERVE BUILT REACT SPA (supports www.mbavidya.app/iem directly!)
// ============================================================
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders(res, filePath) {
        if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
          res.setHeader('Pragma', 'no-cache');
          res.setHeader('Expires', '0');
        }
      }
    })
  );
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`MBA Vidya Dynamic Full-Stack Server running at http://localhost:${PORT}`);
});
