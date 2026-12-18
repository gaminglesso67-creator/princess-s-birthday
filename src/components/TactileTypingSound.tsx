"use client";

import { useEffect } from "react";
import { playTactileKeySound } from "@/lib/soundEffects";

const NON_TEXT_INPUT_TYPES = new Set([
  "range",
  "checkbox",
  "radio",
  "button",
  "submit",
  "reset",
  "color",
  "file",
  "hidden",
]);

function isTextFillTarget(target: EventTarget | null): boolean {
  if (target instanceof HTMLTextAreaElement) return true;
  if (target instanceof HTMLInputElement) {
    return !NON_TEXT_INPUT_TYPES.has(target.type);
  }
  if (target instanceof HTMLElement && target.isContentEditable) {
    return true;
  }
  return false;
}

/**
 * Global listener that adds a subtle, crisp tactile texting sound
 * whenever text is typed into any fill box (input or textarea) on the site.
 */
export function TactileTypingSound() {
  useEffect(() => {
    let lastSoundTime = 0;

    const trigger = (isBackspace: boolean) => {
      const now = performance.now();
      // Guard against double-firing when both keydown and input fire on mobile
      if (now - lastSoundTime < 22) return;
      lastSoundTime = now;
      playTactileKeySound(isBackspace);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isTextFillTarget(e.target)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Backspace" || e.key === "Delete") {
        trigger(true);
      } else if (e.key.length === 1 || e.key === "Enter") {
        trigger(false);
      }
    };

    // Fallback for mobile soft keyboards where keydown reports "Unidentified"
    const onInput = (e: Event) => {
      if (!isTextFillTarget(e.target)) return;
      const inputEvent = e as InputEvent;
      const isDelete =
        typeof inputEvent.inputType === "string" &&
        inputEvent.inputType.startsWith("delete");
      trigger(isDelete);
    };

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("input", onInput, true);

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("input", onInput, true);
    };
  }, []);

  return null;
}
