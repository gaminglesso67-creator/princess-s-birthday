import { promises as fs } from "fs";
import os from "os";
import path from "path";

export type PromptType = "choice" | "text";

export interface ChoicePrompt {
  id: string;
  type?: PromptType;
  question: string;
  options: string[];
  selectedOption: string | null;
  selectedAt: string | null;
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "princess-birthday-data")
  : path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "choices-store.json");
const SEED_PATH = path.join(process.cwd(), "data", "choices-store.json");

let memoryFallback: ChoicePrompt[] | null = null;

const DEFAULT_PROMPTS: ChoicePrompt[] = [
  {
    id: "treat-spot",
    type: "choice",
    question: "Where should we celebrate your 19th birthday treat?",
    options: [
      "Cozy Cafe & Dessert",
      "Sunset Drive & Street Food",
      "Movie & Dinner Night",
      "Surprise Me",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "dessert-pick",
    type: "choice",
    question: "What dessert are you craving most right now?",
    options: [
      "Chocolate Truffle Cake",
      "Cheesecake",
      "Ice Cream & Brownies",
      "Red Velvet",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "next-outing",
    type: "choice",
    question: "Pick our next outing together",
    options: [
      "Golden Hour Photo Walk",
      "Mall & Arcade Day",
      "Quiet Park Afternoon",
      "Late-Night Coffee Run",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "movie-vibe",
    type: "choice",
    question: "Choose our cozy movie night vibe",
    options: [
      "Warm Rom-Com",
      "Animated Comfort Film",
      "Mystery Thriller",
      "Classic Rewatch Together",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "deep-peace",
    type: "choice",
    question: "When life gets loud or overwhelming, what brings you peace the fastest?",
    options: [
      "A long quiet talk where you just listen",
      "Sitting together in comfortable silence",
      "A late walk with no destination",
      "Hearing that everything will be okay",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "deep-dream-19",
    type: "text",
    question:
      "What is one quiet dream you are carrying into 19 that you haven't told many people about?",
    options: [],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "deep-seen",
    type: "choice",
    question: "What kind of moment makes you feel the most loved and truly seen?",
    options: [
      "Remembering the tiny things I mention once",
      "Showing up without being asked",
      "Long unhurried conversations at night",
      "Being reassured when I doubt myself",
    ],
    selectedOption: null,
    selectedAt: null,
  },
  {
    id: "deep-freeze-memory",
    type: "text",
    question:
      "If you could freeze one memory of us so you could step back into it anytime, which one would you choose — and why?",
    options: [],
    selectedOption: null,
    selectedAt: null,
  },
];

function normalizePrompts(list: ChoicePrompt[]): ChoicePrompt[] {
  return list.map((p) => ({
    ...p,
    type: p.type === "text" ? "text" : "choice",
  }));
}

export async function readChoicesStore(): Promise<ChoicePrompt[]> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as ChoicePrompt[];
    if (Array.isArray(parsed)) {
      const normalized = normalizePrompts(parsed);
      memoryFallback = normalized;
      return normalized;
    }
  } catch {
    if (memoryFallback) return memoryFallback;

    // On Vercel, try reading bundled seed file before falling back to defaults
    if (process.env.VERCEL) {
      try {
        const seedRaw = await fs.readFile(SEED_PATH, "utf-8");
        const seedParsed = JSON.parse(seedRaw) as ChoicePrompt[];
        if (Array.isArray(seedParsed)) {
          const normalized = normalizePrompts(seedParsed);
          await writeChoicesStore(normalized);
          return normalized;
        }
      } catch {
        // Fall through to DEFAULT_PROMPTS
      }
    }

    await writeChoicesStore(DEFAULT_PROMPTS);
  }
  return memoryFallback ?? DEFAULT_PROMPTS;
}

export async function writeChoicesStore(prompts: ChoicePrompt[]): Promise<void> {
  const normalized = normalizePrompts(prompts);
  memoryFallback = normalized;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(normalized, null, 2), "utf-8");
  } catch {
    // Keep in-memory state if filesystem is read-only
  }
}
