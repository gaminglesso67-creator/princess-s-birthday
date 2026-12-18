import { NextResponse } from "next/server";
import {
  addHerLetter,
  deleteHerLetter,
  getHerLetters,
} from "@/lib/herLetterStore";

export async function GET() {
  const letters = getHerLetters();
  return NextResponse.json({ letters });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: "save" | "delete";
      feeling?: string;
      message?: string;
      id?: string;
    };

    if (body.action === "delete") {
      if (!body.id) {
        return NextResponse.json({ error: "Missing id" }, { status: 400 });
      }
      const letters = deleteHerLetter(body.id);
      return NextResponse.json({ letters });
    }

    const message = (body.message ?? "").trim();
    if (!message) {
      return NextResponse.json(
        { error: "Please write a few words before sealing your letter." },
        { status: 400 }
      );
    }

    const letters = addHerLetter(body.feeling ?? "", message);
    return NextResponse.json({ letters });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
