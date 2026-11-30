import express from 'express';
import type {Request, Response} from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  propertyInterest: string;
  message: string;
}

interface StoredEnquiry extends EnquiryPayload {
  id: string;
  submittedAt: string;
}

function sanitizeInput(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

async function saveEnquiry(entry: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(entry);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    try {
      const name = sanitizeInput(req.body?.name, 100);
      const phone = sanitizeInput(req.body?.phone, 24);
      const email = sanitizeInput(req.body?.email, 120);
      const propertyInterest = sanitizeInput(req.body?.propertyInterest, 120);
      const message = sanitizeInput(req.body?.message, 1500);

      if (name.length < 2) {
        res.status(400).json({error: 'Please enter your full name.'});
        return;
      }

      if (!isValidPhone(phone)) {
        res.status(400).json({error: 'Please enter a valid 10-digit phone or WhatsApp number.'});
        return;
      }

      if (email && !isValidEmail(email)) {
        res.status(400).json({error: 'Please enter a valid email address.'});
        return;
      }

      if (!propertyInterest) {
        res.status(400).json({error: 'Please select a property interest.'});
        return;
      }

      if (message.length < 8) {
        res.status(400).json({error: 'Please share a brief message about your requirement.'});
        return;
      }

      const id = `DHE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      const submittedAt = new Date().toISOString();

      const record: StoredEnquiry = {
        id,
        name,
        phone,
        email,
        propertyInterest,
        message,
        submittedAt,
      };

      await saveEnquiry(record);

      res.status(201).json({
        referenceId: id,
        submittedAt,
        propertyInterest,
      });
    } catch (err) {
      console.error('Failed to store enquiry:', err);
      res.status(500).json({error: 'Unable to record your enquiry right now. Please reach us directly on +91 92631 49148.'});
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dream Home Estates server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
