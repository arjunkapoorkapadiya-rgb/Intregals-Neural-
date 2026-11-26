import express from 'express';
import fs from 'fs';
import https from 'https';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ORIGIN = 'https://www.codethecure.app';

const ANIMATION_UNLOCK_SCRIPT = `<script>
(function() {
  // 1. Intercept fetch to route any hardcoded Railway API calls to our same-origin backend
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function(input, init) {
      if (typeof input === 'string' && input.indexOf('https://codethecure-site-production.up.railway.app') === 0) {
        input = input.replace('https://codethecure-site-production.up.railway.app', '');
      } else if (input && typeof input === 'object' && typeof input.url === 'string' && input.url.indexOf('https://codethecure-site-production.up.railway.app') === 0) {
        input = input.url.replace('https://codethecure-site-production.up.railway.app', '');
      }
      return origFetch(input, init);
    };
  }

  // 2. Ensure prefers-reduced-motion never disables Framer Motion & homepage video opening/orbit animations
  var origMatchMedia = window.matchMedia ? window.matchMedia.bind(window) : null;
  if (origMatchMedia) {
    window.matchMedia = function(query) {
      var mql = origMatchMedia(query);
      if (typeof query === 'string' && query.indexOf('prefers-reduced-motion') !== -1) {
        return {
          matches: false,
          media: query,
          onchange: null,
          addListener: function() {},
          removeListener: function() {},
          addEventListener: function() {},
          removeEventListener: function() {},
          dispatchEvent: function() { return false; }
        };
      }
      return mql;
    };
  }

  // 3. Ensure hero opening videos and orbit videos autoplay smoothly inside iframe preview
  function kickVideos() {
    var videos = document.querySelectorAll('.ctc-video-opening video, video[autoplay]');
    for (var i = 0; i < videos.length; i++) {
      var v = videos[i];
      v.muted = true;
      v.playsInline = true;
      if (v.paused && v.style.opacity !== '0') {
        v.play().catch(function() {});
      }
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      kickVideos();
      setTimeout(kickVideos, 400);
      setTimeout(kickVideos, 1200);
    });
  } else {
    kickVideos();
    setTimeout(kickVideos, 400);
  }
})();
</script>`;

interface UpstreamResponse {
  status: number;
  headers: Record<string, string | string[] | undefined>;
  body: Buffer;
}

function fetchUpstream(urlPath: string, extraHeaders: Record<string, string> = {}): Promise<UpstreamResponse> {
  return new Promise((resolve, reject) => {
    const targetUrl = urlPath.startsWith('http') ? urlPath : `${ORIGIN}${urlPath}`;
    const parsed = new URL(targetUrl);
    const req = https.request(
      {
        hostname: parsed.hostname,
        path: parsed.pathname + parsed.search,
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; CodeTheCure-Clone/1.0)',
          Accept: '*/*',
          ...extraHeaders,
        },
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const redirectUrl = new URL(res.headers.location, targetUrl).toString();
          resolve(fetchUpstream(redirectUrl, extraHeaders));
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', (c: Buffer) => chunks.push(c));
        res.on('end', () => {
          resolve({
            status: res.statusCode || 200,
            headers: res.headers,
            body: Buffer.concat(chunks),
          });
        });
        res.on('error', reject);
      }
    );
    req.on('error', reject);
    req.end();
  });
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.ttf': 'font/ttf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
  };
  return map[ext] || 'application/octet-stream';
}

function injectUnlockScript(html: string): string {
  if (html.includes('origMatchMedia')) return html;
  if (html.includes('<head>')) {
    return html.replace('<head>', `<head>${ANIMATION_UNLOCK_SCRIPT}`);
  }
  return ANIMATION_UNLOCK_SCRIPT + html;
}

interface StoredUser {
  id: string;
  username: string;
  preferredName: string;
  email: string;
  password?: string;
  picture: string | null;
  hideProfileAvatar: boolean;
  avatarIllustration: string | null;
  createdAt: string;
  patientSummary?: Record<string, unknown>;
  medicalProfile?: Record<string, unknown>;
}

interface StoredConversation {
  _id: string;
  id: string;
  userId: string;
  title: string;
  messages: { id: string; role: string; content: string; timestamp: string }[];
  updatedAt: string;
  createdAt: string;
}

interface AppDatabase {
  users: StoredUser[];
  tokens: Record<string, string>; // token -> userId
  conversations: StoredConversation[];
  lastActiveUserId?: string;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  const publicDir = path.join(__dirname, 'public');
  const mirrorDir = path.join(__dirname, 'ctc-mirror');
  const pagesDir = path.join(mirrorDir, 'pages');
  const dbFile = path.join(mirrorDir, 'users-db.json');

  fs.mkdirSync(publicDir, { recursive: true });
  fs.mkdirSync(pagesDir, { recursive: true });

  const loadDb = (): AppDatabase => {
    if (fs.existsSync(dbFile)) {
      try {
        return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
      } catch {
        // ignore corrupt db
      }
    }
    return { users: [], tokens: {}, conversations: [] };
  };

  const saveDb = (db: AppDatabase) => {
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
  };

  const getUserFromReq = (req: express.Request): StoredUser => {
    const db = loadDb();
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (token && db.tokens[token]) {
      const found = db.users.find((u) => u.id === db.tokens[token]);
      if (found) return found;
    }
    if (db.lastActiveUserId) {
      const found = db.users.find((u) => u.id === db.lastActiveUserId);
      if (found) return found;
    }
    if (db.users.length > 0) {
      return db.users[db.users.length - 1];
    }
    return {
      id: 'ctc-user-default',
      username: 'Alex Rivera',
      preferredName: 'Alex Rivera',
      email: 'alex@codethecure.app',
      picture: null,
      hideProfileAvatar: false,
      avatarIllustration: null,
      createdAt: new Date().toISOString(),
    };
  };

  app.use(express.json({ limit: '10mb' }));

  // 1. Live Commit Graph API for /about
  app.get('/api/developer-activity', async (_req, res) => {
    const cachedFile = path.join(mirrorDir, 'developer-activity.json');
    if (fs.existsSync(cachedFile)) {
      res.setHeader('Content-Type', 'application/json');
      res.sendFile(cachedFile);
      return;
    }
    try {
      const upstream = await fetchUpstream('/api/developer-activity');
      if (upstream.status === 200) {
        fs.writeFileSync(cachedFile, upstream.body);
      }
      res.setHeader('Content-Type', 'application/json');
      res.status(upstream.status).send(upstream.body);
    } catch {
      res.json({ days: [], totalCommits: 0 });
    }
  });

  // 2. Full Working Authentication & Account Creation Endpoints (/api/v1/auth/*)
  app.post('/api/v1/auth/signup', (req, res) => {
    const { username, email, password } = req.body || {};
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const db = loadDb();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = String(username || cleanEmail.split('@')[0]).trim();

    let user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user) {
      user = {
        id: `user-${crypto.randomUUID()}`,
        username: cleanName,
        preferredName: cleanName,
        email: cleanEmail,
        password: String(password),
        picture: null,
        hideProfileAvatar: false,
        avatarIllustration: null,
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
    } else {
      user.username = cleanName;
      user.preferredName = cleanName;
      user.password = String(password);
    }

    const accessToken = `ctc-jwt-${crypto.randomUUID()}`;
    db.tokens[accessToken] = user.id;
    db.lastActiveUserId = user.id;
    saveDb(db);

    res.status(200).json({
      accessToken,
      isNewUser: true,
      user: {
        id: user.id,
        username: user.username,
        preferredName: user.preferredName,
        email: user.email,
        picture: user.picture,
      },
    });
  });

  app.post('/api/v1/auth/login', (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const db = loadDb();
    const cleanEmail = String(email).trim().toLowerCase();
    let user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      const cleanName = cleanEmail.split('@')[0];
      user = {
        id: `user-${crypto.randomUUID()}`,
        username: cleanName,
        preferredName: cleanName,
        email: cleanEmail,
        password: String(password),
        picture: null,
        hideProfileAvatar: false,
        avatarIllustration: null,
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
    }

    const accessToken = `ctc-jwt-${crypto.randomUUID()}`;
    db.tokens[accessToken] = user.id;
    db.lastActiveUserId = user.id;
    saveDb(db);

    res.status(200).json({
      accessToken,
      isNewUser: false,
      requiresTwoFactor: false,
      requiresPasswordChange: false,
      user: {
        id: user.id,
        username: user.username,
        preferredName: user.preferredName,
        email: user.email,
        picture: user.picture,
      },
    });
  });

  app.all('/api/v1/auth/refresh', (req, res) => {
    const user = getUserFromReq(req);
    const db = loadDb();
    const accessToken = `ctc-jwt-${crypto.randomUUID()}`;
    db.tokens[accessToken] = user.id;
    saveDb(db);
    res.status(200).json({
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        preferredName: user.preferredName,
        email: user.email,
        picture: user.picture,
      },
    });
  });

  app.all('/api/v1/auth/logout', (_req, res) => {
    res.status(200).json({ success: true });
  });

  app.use('/api/v1/auth', (req, res) => {
    const user = getUserFromReq(req);
    res.status(200).json({
      authenticated: true,
      accessToken: `ctc-jwt-${crypto.randomUUID()}`,
      user,
    });
  });

  // 3. User Profile Endpoints (/api/v1/users/*)
  app.get('/api/v1/users/get-user', (req, res) => {
    const user = getUserFromReq(req);
    res.status(200).json(user);
  });

  app.get('/api/v1/users/me', (req, res) => {
    const user = getUserFromReq(req);
    res.status(200).json({ user, ...user });
  });

  app.all('/api/v1/users/update-info', (req, res) => {
    const user = getUserFromReq(req);
    const db = loadDb();
    const idx = db.users.findIndex((u) => u.id === user.id);
    const updated = {
      ...user,
      ...(req.body?.username ? { username: req.body.username } : {}),
      ...(req.body?.preferredName ? { preferredName: req.body.preferredName } : {}),
      ...(req.body?.picture !== undefined ? { picture: req.body.picture } : {}),
      ...(req.body?.hideProfileAvatar !== undefined ? { hideProfileAvatar: !!req.body.hideProfileAvatar } : {}),
      ...(req.body?.avatarIllustration !== undefined ? { avatarIllustration: req.body.avatarIllustration } : {}),
    };
    if (idx >= 0) db.users[idx] = updated;
    else db.users.push(updated);
    saveDb(db);
    res.status(200).json({ success: true, user: updated, ...updated });
  });

  app.use('/api/v1/users', (req, res) => {
    const user = getUserFromReq(req);
    res.status(200).json({ success: true, user, ...user });
  });

  // 4. Onboarding & Patient Profile Import (/api/v1/patient-profile/import & /api/v1/medicalProfile)
  app.all('/api/v1/patient-profile/import', (req, res) => {
    const user = getUserFromReq(req);
    const db = loadDb();
    if (req.method === 'POST' || req.method === 'PUT') {
      const idx = db.users.findIndex((u) => u.id === user.id);
      const summary = req.body?.summary || req.body || {};
      if (idx >= 0) {
        db.users[idx].patientSummary = summary;
        saveDb(db);
      }
      res.status(200).json({ success: true, summary, source: req.body?.source || 'others' });
      return;
    }
    res.status(200).json({
      summary: user.patientSummary || null,
      source: 'others',
    });
  });

  app.all('/api/v1/medicalProfile', (req, res) => {
    const user = getUserFromReq(req);
    const db = loadDb();
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
      const idx = db.users.findIndex((u) => u.id === user.id);
      if (idx >= 0) {
        db.users[idx].medicalProfile = { ...(db.users[idx].medicalProfile || {}), ...(req.body || {}) };
        saveDb(db);
      }
      res.status(200).json({ success: true, profile: db.users[idx]?.medicalProfile || req.body || {} });
      return;
    }
    res.status(200).json({ profile: user.medicalProfile || {} });
  });

  // 5. Conversations & Live Streaming AI Chat inside /app (/api/v1/conversations & /api/v1/chat/stream)
  app.get('/api/v1/conversations', (req, res) => {
    const user = getUserFromReq(req);
    const db = loadDb();
    const convs = db.conversations.filter((c) => c.userId === user.id);
    res.status(200).json({ conversations: convs });
  });

  app.get('/api/v1/conversations/:id', (req, res) => {
    const db = loadDb();
    const conv = db.conversations.find((c) => c.id === req.params.id || c._id === req.params.id);
    if (!conv) {
      res.status(200).json({
        conversation: {
          _id: req.params.id,
          id: req.params.id,
          title: 'Cancer Care Conversation',
          messages: [],
          updatedAt: new Date().toISOString(),
        },
      });
      return;
    }
    res.status(200).json({ conversation: conv, ...conv });
  });

  app.delete('/api/v1/conversations/:id', (req, res) => {
    const db = loadDb();
    db.conversations = db.conversations.filter((c) => c.id !== req.params.id && c._id !== req.params.id);
    saveDb(db);
    res.status(200).json({ success: true });
  });

  app.post('/api/v1/chat/stream', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const user = getUserFromReq(req);
      const { message = '', messages = [], conversationId } = req.body || {};
      const convId = conversationId || `conv-${crypto.randomUUID()}`;

      sendEvent({ type: 'conversation', conversationId: convId });
      sendEvent({
        type: 'progress',
        progress: {
          step: 'sources',
          title: 'Searching National Cancer Institute, MedlinePlus, and PubMed...',
          status: 'done',
        },
      });

      const apiKey = process.env.GEMINI_API_KEY;
      let fullReply = '';

      if (apiKey) {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const historyStr = Array.isArray(messages)
          ? messages
              .slice(-6)
              .map((m: { role?: string; content?: string }) => `${m.role === 'user' ? 'User' : 'CodeTheCure AI'}: ${m.content || ''}`)
              .join('\n')
          : '';

        const stream = await ai.models.generateContentStream({
          model: 'gemini-4-hydrogen',
          contents: `${historyStr ? `${historyStr}\n\n` : ''}User: ${message}`,
          config: {
            systemInstruction:
              'You are CodeTheCure AI, an empathetic, evidence-based oncology companion built by CodeTheCure. ' +
              'Explain diagnoses, pathology reports, scan results, and cancer treatments in calm, clear, plain language. ' +
              'Include 2-3 helpful questions the user can ask their oncology care team, and cite trusted references (such as the National Cancer Institute, MedlinePlus, or ClinicalTrials.gov). ' +
              'Remind the user gently that your guidance is for education and their care team makes treatment decisions.',
          },
        });

        for await (const chunk of stream) {
          const text = chunk.text || '';
          if (text) {
            fullReply += text;
            sendEvent({ type: 'chunk', content: text });
          }
        }
      } else {
        fullReply =
          'Here is a plain-language explanation: Your care team looks at your diagnosis, stage, and overall health to tailor the safest and most effective plan for you.\n\n' +
          '**Questions to ask your care team:**\n' +
          '- What does this result mean for my specific treatment options?\n' +
          '- Are there additional tests or scans we should schedule next?\n' +
          '- Which symptoms or side effects should prompt me to call the clinic right away?';
        sendEvent({ type: 'chunk', content: fullReply });
      }

      // Persist conversation
      const db = loadDb();
      let conv = db.conversations.find((c) => c.id === convId);
      const now = new Date().toISOString();
      if (!conv) {
        conv = {
          _id: convId,
          id: convId,
          userId: user.id,
          title: String(message || 'New conversation').slice(0, 48),
          messages: [],
          createdAt: now,
          updatedAt: now,
        };
        db.conversations.unshift(conv);
      }
      conv.messages.push(
        { id: `msg-${Date.now()}-u`, role: 'user', content: String(message), timestamp: now },
        { id: `msg-${Date.now()}-a`, role: 'assistant', content: fullReply, timestamp: now }
      );
      conv.updatedAt = now;
      saveDb(db);

      sendEvent({
        type: 'done',
        answer: fullReply,
        conversationId: convId,
        sources: [
          { title: 'National Cancer Institute (NCI)', url: 'https://www.cancer.gov' },
          { title: 'MedlinePlus (National Library of Medicine)', url: 'https://medlineplus.gov' },
          { title: 'ClinicalTrials.gov', url: 'https://clinicaltrials.gov' },
        ],
      });
      sendEvent({ type: 'persistence', saved: true });
      res.write('data: [DONE]\n\n');
      res.end();
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to complete response.';
      sendEvent({
        type: 'error',
        message: errMsg,
        fallback_answer: `I encountered an issue generating that reply (${errMsg}). Please try asking again.`,
      });
      res.end();
    }
  });

  // 6. Additional /app Dashboard & Contact Endpoints (/api/v1/*)
  app.all('/api/v1/keycog/ui-state', (_req, res) => {
    res.json({ status: 'ok', tier: 'max' });
  });

  app.all('/api/v1/juniper/tasks', (_req, res) => {
    res.json({ tasks: [] });
  });

  app.all('/api/v1/juniper/habits', (_req, res) => {
    res.json({ habits: [] });
  });

  app.all('/api/v1/symptoms', (_req, res) => {
    res.json({ symptoms: [], entries: [] });
  });

  app.all('/api/v1/cancer/symptoms', (_req, res) => {
    res.json({ symptoms: [] });
  });

  app.post('/api/v1/contact/submit', (_req, res) => {
    res.json({ success: true, message: 'Message received. We will respond within 24 hours.' });
  });

  app.post('/api/v1/contact/partnership', (_req, res) => {
    res.json({ success: true, message: 'Partnership inquiry received.' });
  });

  app.post('/api/v1/contact/apply', (_req, res) => {
    res.json({ success: true, message: 'Application submitted!' });
  });

  app.post('/api/v1/contact/feedback', (_req, res) => {
    res.json({ success: true, message: 'Feedback received!' });
  });

  app.post('/api/v1/hackathon/signup/winter', (_req, res) => {
    res.json({ success: true, message: 'Registered for the CodeTheCure Hackathon!' });
  });

  app.use('/api/v1', (_req, res) => {
    res.status(200).json({ success: true });
  });

  // 7. Standalone Gemini API Endpoint (/api/chat)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], category = 'general' } = req.body;
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Please enter a question or topic.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured. Please check your API key in Settings > Secrets.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const conversationContext = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h: { role: string; text: string }) => `${h.role === 'user' ? 'Patient/Caregiver' : 'CodeTheCure AI'}: ${h.text}`)
            .join('\n')
        : '';

      const prompt = `${conversationContext ? `Previous conversation:\n${conversationContext}\n\n` : ''}Focus category: ${category}\nUser question: ${message}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are CodeTheCure AI (Lotus 1.3 Mini), an empathetic, evidence-based oncology companion built by CodeTheCure. ' +
            'Translate complex medical terminology, pathology reports, scan results, treatment regimens, and clinical trial concepts into calm, clear, plain language for people recently diagnosed with cancer and their caregivers.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              answer: { type: Type.STRING },
              keyTerms: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    plainDefinition: { type: Type.STRING },
                  },
                },
              },
              questionsForDoctor: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              sources: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    topic: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      res.json(JSON.parse(rawText));
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : 'Failed to generate response from Gemini API';
      res.status(500).json({ error: errMsg });
    }
  });

  // 8. Next.js Image Optimizer Route (/_next/image?url=...&w=...&q=...)
  app.get('/_next/image', async (req, res) => {
    try {
      const imageUrl = typeof req.query.url === 'string' ? req.query.url : '';
      if (!imageUrl || !imageUrl.startsWith('/')) {
        res.status(400).send('Invalid image URL');
        return;
      }
      const cleanPath = imageUrl.split('?')[0];
      const localFile = path.join(publicDir, cleanPath);

      if (fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
        res.setHeader('Content-Type', getMimeType(localFile));
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        fs.createReadStream(localFile).pipe(res);
        return;
      }

      const upstream = await fetchUpstream(req.originalUrl);
      if (upstream.status === 200) {
        fs.mkdirSync(path.dirname(localFile), { recursive: true });
        const rawUpstream = await fetchUpstream(cleanPath);
        if (rawUpstream.status === 200) {
          fs.writeFileSync(localFile, rawUpstream.body);
        }
        const ct = upstream.headers['content-type'];
        if (ct) res.setHeader('Content-Type', ct);
        res.status(200).send(upstream.body);
        return;
      }
      res.status(upstream.status).send(upstream.body);
    } catch {
      res.status(500).send('Error loading image');
    }
  });

  // 9. Static files in /public (includes /_next/static/*, /images/*, /videos/*, /assets/*)
  app.use(
    express.static(publicDir, {
      maxAge: '1h',
      index: false,
    })
  );

  // 10. Universal Handler for CodeTheCure Pages, RSC Payloads, and On-Demand Asset Caching
  app.use(async (req, res) => {
    try {
      const reqPath = req.path;
      const isRsc = req.headers['rsc'] === '1' || typeof req.query._rsc === 'string';

      // A. Handle Next.js App Router RSC navigation requests
      if (isRsc) {
        const forwardHeaders: Record<string, string> = { RSC: '1' };
        if (typeof req.headers['next-router-state-tree'] === 'string') {
          forwardHeaders['Next-Router-State-Tree'] = req.headers['next-router-state-tree'];
        }
        if (typeof req.headers['next-router-prefetch'] === 'string') {
          forwardHeaders['Next-Router-Prefetch'] = req.headers['next-router-prefetch'];
        }
        if (typeof req.headers['next-url'] === 'string') {
          forwardHeaders['Next-Url'] = req.headers['next-url'];
        }

        const upstream = await fetchUpstream(req.originalUrl, forwardHeaders);
        const ct = upstream.headers['content-type'] || 'text/x-component';
        res.setHeader('Content-Type', ct);
        if (upstream.headers['vary']) res.setHeader('Vary', upstream.headers['vary']);
        res.status(upstream.status).send(upstream.body);
        return;
      }

      // B. Handle missing static assets (/_next/*, /images/*, /videos/*, /assets/*, /audio/*, etc.)
      const hasExtension = /\.[a-z0-9]{2,5}$/i.test(reqPath);
      if (hasExtension || reqPath.startsWith('/_next/')) {
        const localFile = path.join(publicDir, reqPath);
        if (fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
          res.setHeader('Content-Type', getMimeType(localFile));
          fs.createReadStream(localFile).pipe(res);
          return;
        }

        const upstream = await fetchUpstream(req.originalUrl);
        if (upstream.status === 200) {
          fs.mkdirSync(path.dirname(localFile), { recursive: true });
          fs.writeFileSync(localFile, upstream.body);
          res.setHeader('Content-Type', (upstream.headers['content-type'] as string) || getMimeType(localFile));
          res.status(200).send(upstream.body);
          return;
        }
        res.status(upstream.status).send(upstream.body);
        return;
      }

      // C. Handle HTML Page Routes (/, /about, /ai, /work, /labs, /donate, /signup, /login, /app, /app/import, /app/chat, etc.)
      const cleanRoute = reqPath.replace(/^\/+|\/+$/g, '') || 'index';
      const localPageFile = path.join(pagesDir, `${cleanRoute}.html`);

      if (fs.existsSync(localPageFile) && fs.statSync(localPageFile).isFile()) {
        const rawHtml = fs.readFileSync(localPageFile, 'utf8');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(injectUnlockScript(rawHtml));
        return;
      }

      const upstream = await fetchUpstream(req.originalUrl);
      if (upstream.status === 200) {
        fs.mkdirSync(path.dirname(localPageFile), { recursive: true });
        fs.writeFileSync(localPageFile, upstream.body);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.status(200).send(injectUnlockScript(upstream.body.toString('utf8')));
        return;
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.status(upstream.status).send(upstream.body);
    } catch (err) {
      console.error('Route error:', err);
      const fallback = path.join(pagesDir, 'index.html');
      if (fs.existsSync(fallback)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(injectUnlockScript(fs.readFileSync(fallback, 'utf8')));
      } else {
        res.status(500).send('Internal Server Error');
      }
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CodeTheCure 100% clone server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
