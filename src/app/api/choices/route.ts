import { NextResponse } from "next/server";
import {
  readChoicesStore,
  writeChoicesStore,
  type ChoicePrompt,
  type PromptType,
} from "@/lib/choicesStore";

export async function GET() {
  const prompts = await readChoicesStore();
  return NextResponse.json({ prompts });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: "select" | "add" | "delete" | "reset-selections";
      id?: string;
      option?: string;
      type?: PromptType;
      question?: string;
      options?: string[];
    };

    const prompts = await readChoicesStore();

    // Lock answer permanently once submitted (cannot be changed by visitor)
    if (body.action === "select" && body.id && typeof body.option === "string") {
      const cleanAnswer = body.option.trim();
      if (!cleanAnswer) {
        return NextResponse.json(
          { error: "Answer cannot be empty." },
          { status: 400 }
        );
      }

      const updated = prompts.map((p) => {
        if (p.id !== body.id) return p;
        // Already answered -> lock and ignore overwrite attempts
        if (p.selectedOption !== null) return p;
        return {
          ...p,
          selectedOption: cleanAnswer,
          selectedAt: new Date().toISOString(),
        };
      });
      await writeChoicesStore(updated);
      return NextResponse.json({ prompts: updated });
    }

    if (body.action === "add" && body.question?.trim()) {
      const promptType: PromptType = body.type === "text" ? "text" : "choice";
      const cleanOptions = Array.isArray(body.options)
        ? body.options.map((o) => o.trim()).filter(Boolean)
        : [];

      if (promptType === "choice" && cleanOptions.length < 2) {
        return NextResponse.json(
          { error: "Please provide at least two options for a choice question." },
          { status: 400 }
        );
      }

      const nextPrompt: ChoicePrompt = {
        id: `prompt-${Date.now()}`,
        type: promptType,
        question: body.question.trim(),
        options: promptType === "choice" ? cleanOptions : [],
        selectedOption: null,
        selectedAt: null,
      };
      const updated = [...prompts, nextPrompt];
      await writeChoicesStore(updated);
      return NextResponse.json({ prompts: updated });
    }

    if (body.action === "delete" && body.id) {
      const updated = prompts.filter((p) => p.id !== body.id);
      await writeChoicesStore(updated);
      return NextResponse.json({ prompts: updated });
    }

    if (body.action === "reset-selections") {
      const updated = prompts.map((p) => ({
        ...p,
        selectedOption: null,
        selectedAt: null,
      }));
      await writeChoicesStore(updated);
      return NextResponse.json({ prompts: updated });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request" },
      { status: 500 }
    );
  }
}
