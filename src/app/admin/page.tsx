"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Heart,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
} from "lucide-react";
import type { ChoicePrompt, PromptType } from "@/lib/choicesStore";
import type { HerLetterEntry } from "@/lib/herLetterStore";

const ADMIN_PASSCODE = "2912";

export default function AdminPanelPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [prompts, setPrompts] = useState<ChoicePrompt[]>([]);
  const [herLetters, setHerLetters] = useState<HerLetterEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const [newType, setNewType] = useState<PromptType>("choice");
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptionsText, setNewOptionsText] = useState("");
  const [formError, setFormError] = useState("");

  const loadPrompts = useCallback(async () => {
    setLoading(true);
    try {
      const [choicesRes, lettersRes] = await Promise.all([
        fetch("/api/choices", { cache: "no-store" }),
        fetch("/api/her-letter", { cache: "no-store" }),
      ]);
      const choicesData = (await choicesRes.json()) as {
        prompts?: ChoicePrompt[];
      };
      const lettersData = (await lettersRes.json()) as {
        letters?: HerLetterEntry[];
      };
      if (Array.isArray(choicesData.prompts)) {
        setPrompts(choicesData.prompts);
      }
      if (Array.isArray(lettersData.letters)) {
        setHerLetters(lettersData.letters);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteLetter = async (id: string) => {
    const res = await fetch("/api/her-letter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", id }),
    });
    const data = (await res.json()) as { letters?: HerLetterEntry[] };
    if (data.letters) setHerLetters(data.letters);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setAuthError("");
      void loadPrompts();
    } else {
      setAuthError("Incorrect passcode.");
    }
  };

  const handleAddPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!newQuestion.trim()) {
      setFormError("Please enter a question.");
      return;
    }

    const options =
      newType === "choice"
        ? newOptionsText
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
        : [];

    if (newType === "choice" && options.length < 2) {
      setFormError("Please enter at least 2 options (one per line).");
      return;
    }

    const res = await fetch("/api/choices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add",
        type: newType,
        question: newQuestion.trim(),
        options,
      }),
    });
    const data = (await res.json()) as { prompts?: ChoicePrompt[]; error?: string };
    if (data.prompts) {
      setPrompts(data.prompts);
      setNewQuestion("");
      setNewOptionsText("");
    } else if (data.error) {
      setFormError(data.error);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch("/api/choices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", id }),
    });
    const data = (await res.json()) as { prompts?: ChoicePrompt[] };
    if (data.prompts) setPrompts(data.prompts);
  };

  const handleResetSelections = async () => {
    const res = await fetch("/api/choices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset-selections" }),
    });
    const data = (await res.json()) as { prompts?: ChoicePrompt[] };
    if (data.prompts) setPrompts(data.prompts);
  };

  if (!unlocked) {
    return (
      <main className="min-h-[100svh] w-full bg-bg-0 text-fg flex items-center justify-center px-6">
        <form
          onSubmit={handleUnlock}
          className="atelier-card w-full max-w-sm rounded-2xl p-8 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/40 text-accent flex items-center justify-center mx-auto mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-display font-bold text-2xl text-fg">
            Private Admin Panel
          </h1>
          <p className="mt-2 text-xs text-fg/55">
            Enter your passcode to manage questions and see Vaishnavi&apos;s answers.
          </p>

          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Passcode"
            className="mt-6 w-full rounded-xl bg-bg-0 border border-white/15 px-4 py-3 text-center text-sm tracking-[0.3em] text-fg focus:outline-none focus:border-accent"
          />

          {authError && (
            <p className="mt-3 text-xs text-[#ff8aa0]">{authError}</p>
          )}

          <button
            type="submit"
            className="atelier-btn mt-5 w-full rounded-full py-3 text-xs tracking-[0.2em] uppercase font-semibold cursor-pointer"
          >
            Unlock
          </button>
        </form>
      </main>
    );
  }

  const answeredCount = prompts.filter((p) => p.selectedOption).length;

  return (
    <main className="min-h-[100svh] w-full bg-bg-0 text-fg py-12 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-fg">
              Birthday Choices Admin
            </h1>
            <p className="mt-1 text-sm text-fg/60 tabular-nums">
              {answeredCount} of {prompts.length} answered by Vaishnavi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadPrompts()}
              className="atelier-btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleResetSelections()}
              className="atelier-btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear answers</span>
            </button>
            <Link
              href="/"
              className="atelier-btn inline-flex items-center rounded-full px-5 py-2 text-xs tracking-[0.16em] uppercase font-semibold"
            >
              View site
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Her locked answers */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display font-bold text-xl text-fg mb-2">
              Her Answers
            </h2>

            {prompts.length === 0 ? (
              <div className="atelier-card rounded-2xl p-8 text-center text-sm text-fg/55">
                No questions yet. Add one on the right.
              </div>
            ) : (
              prompts.map((prompt) => (
                <article
                  key={prompt.id}
                  className="atelier-card rounded-2xl p-6 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-fg/45">
                        {prompt.type === "text" ? "Text Box Question" : "Multiple Choice"}
                      </span>
                      <h3 className="mt-0.5 font-display font-bold text-lg text-fg">
                        {prompt.question}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDelete(prompt.id)}
                      aria-label="Delete prompt"
                      className="text-fg/45 hover:text-[#ff8aa0] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {prompt.selectedOption ? (
                    <div className="rounded-xl bg-accent/15 border border-accent/45 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Her answer: {prompt.selectedOption}</span>
                      </span>
                      {prompt.selectedAt && (
                        <span className="text-[11px] text-fg/55 tabular-nums">
                          {new Date(prompt.selectedAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-bg-0/60 border border-white/10 px-4 py-3 inline-flex items-center gap-2 text-xs text-fg/50">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Waiting for her answer...</span>
                    </div>
                  )}

                  {prompt.type !== "text" && prompt.options.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {prompt.options.map((opt, idx) => (
                        <span
                          key={`${prompt.id}-${idx}-${opt}`}
                          className={`text-xs px-3 py-1 rounded-full border ${
                            prompt.selectedOption === opt
                              ? "border-accent text-accent bg-accent/10 font-medium"
                              : "border-white/10 text-fg/55"
                          }`}
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))
            )}
          </div>

          {/* Right: Add new Multiple Choice or Text Box question */}
          <form
            onSubmit={handleAddPrompt}
            className="lg:col-span-5 atelier-card rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <h2 className="font-display font-bold text-xl text-fg">
              Add a New Question
            </h2>

            {/* Question type selector */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-bg-0 border border-white/10">
              <button
                type="button"
                onClick={() => setNewType("choice")}
                className={`py-2 rounded-lg text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer ${
                  newType === "choice"
                    ? "bg-accent text-bg-0"
                    : "text-fg/65 hover:text-fg"
                }`}
              >
                Choices
              </button>
              <button
                type="button"
                onClick={() => setNewType("text")}
                className={`py-2 rounded-lg text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer ${
                  newType === "text"
                    ? "bg-accent text-bg-0"
                    : "text-fg/65 hover:text-fg"
                }`}
              >
                Text Box
              </button>
            </div>

            <div>
              <label
                htmlFor="question"
                className="block text-xs uppercase tracking-[0.16em] text-fg/60 mb-2"
              >
                Question for Vaishnavi
              </label>
              <input
                id="question"
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder={
                  newType === "text"
                    ? "e.g., Write one wish you want me to grant"
                    : "e.g., What should we do this evening?"
                }
                className="w-full rounded-xl bg-bg-0 border border-white/15 px-4 py-3 text-sm text-fg placeholder:text-fg/35 focus:outline-none focus:border-accent"
              />
            </div>

            {newType === "choice" && (
              <div>
                <label
                  htmlFor="options"
                  className="block text-xs uppercase tracking-[0.16em] text-fg/60 mb-2"
                >
                  Options (one per line)
                </label>
                <textarea
                  id="options"
                  rows={5}
                  value={newOptionsText}
                  onChange={(e) => setNewOptionsText(e.target.value)}
                  placeholder={"Cafe & Coffee\nMovie Night\nLong Drive\nSurprise Me"}
                  className="w-full rounded-xl bg-bg-0 border border-white/15 px-4 py-3 text-sm text-fg placeholder:text-fg/35 focus:outline-none focus:border-accent resize-none"
                />
              </div>
            )}

            {formError && (
              <p className="text-xs text-[#ff8aa0]">{formError}</p>
            )}

            <button
              type="submit"
              className="atelier-btn w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs tracking-[0.2em] uppercase font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add to website</span>
            </button>
          </form>
        </div>

        {/* Her Final Letter Back Inbox */}
        <section className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-2xl text-fg">
              Her Letter Back ({herLetters.length})
            </h2>
          </div>

          {herLetters.length === 0 ? (
            <div className="atelier-card rounded-2xl p-8 text-center text-sm text-fg/55">
              She hasn&apos;t unsealed and sent her final letter yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {herLetters.map((entry) => (
                <article
                  key={entry.id}
                  className="atelier-card rounded-2xl p-6 space-y-3 !border-accent/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-accent">
                        Feeling: {entry.feeling}
                      </span>
                      <p className="text-[11px] text-fg/45 mt-0.5">
                        {new Date(entry.submittedAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteLetter(entry.id)}
                      aria-label="Delete letter"
                      className="text-fg/45 hover:text-[#ff7b93] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-fg/88 whitespace-pre-wrap">
                    {entry.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
