import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export interface HerLetterEntry {
  id: string;
  feeling: string;
  message: string;
  submittedAt: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "princess-birthday-data")
  : path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "her-letter.json");

let memoryFallback: HerLetterEntry[] | null = null;

function ensureStore(): HerLetterEntry[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      fs.writeFileSync(STORE_FILE, JSON.stringify([], null, 2), "utf-8");
      memoryFallback = [];
      return [];
    }
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as HerLetterEntry[];
    if (Array.isArray(parsed)) {
      memoryFallback = parsed;
      return parsed;
    }
  } catch {
    if (memoryFallback) return memoryFallback;
  }
  memoryFallback = [];
  return [];
}

function writeStore(entries: HerLetterEntry[]) {
  memoryFallback = entries;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(entries, null, 2), "utf-8");
  } catch {
    // Keep in-memory state if filesystem is read-only
  }
}

export function getHerLetters(): HerLetterEntry[] {
  return ensureStore();
}

export function addHerLetter(feeling: string, message: string): HerLetterEntry[] {
  const entries = ensureStore();
  const entry: HerLetterEntry = {
    id: `letter-${Date.now()}`,
    feeling: feeling.trim() || "From the heart",
    message: message.trim(),
    submittedAt: new Date().toISOString(),
  };
  const next = [entry, ...entries];
  writeStore(next);
  return next;
}

export function deleteHerLetter(id: string): HerLetterEntry[] {
  const entries = ensureStore();
  const next = entries.filter((e) => e.id !== id);
  writeStore(next);
  return next;
}
