"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const TARGET_TEXT = "satustudio.id";
const WIDE_POOL = "abcefghjknopqrstuvxyz23456789";
const NARROW_POOL = "iljt1r";
const STORAGE_KEY = "satustudio_intro_seen";
const SCRAMBLE_STEP_MS = 45;
const LOCK_START_MS = 240;
const LOCK_INTERVAL_MS = 72;
const HOLD_AFTER_LOCK_MS = 320;
const CURTAIN_DURATION_MS = 760;

function randomCharFor(target: string) {
  const pool = target === "i" ? NARROW_POOL : WIDE_POOL;
  return pool[Math.floor(Math.random() * pool.length)] ?? target;
}

export function IntroSplash() {
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");
  const [displayChars, setDisplayChars] = useState<string[]>(() =>
    TARGET_TEXT.split(""),
  );
  const [lockedCount, setLockedCount] = useState(0);
  const prevOverflowRef = useRef<string>("");
  const exitingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
      window.clearInterval(id);
    }
    timersRef.current = [];
  }, []);

  const finishImmediately = useCallback(() => {
    clearAllTimers();
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    document.body.style.overflow = prevOverflowRef.current;
    setPhase("done");
  }, [clearAllTimers]);

  const startExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    clearAllTimers();
    setDisplayChars(TARGET_TEXT.split(""));
    setLockedCount(TARGET_TEXT.length);
    setPhase("exiting");
    const doneTimer = window.setTimeout(() => {
      finishImmediately();
    }, CURTAIN_DURATION_MS + 40);
    timersRef.current.push(doneTimer);
  }, [clearAllTimers, finishImmediately]);

  useEffect(() => {
    prevOverflowRef.current = document.body.style.overflow;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      finishImmediately();
      return;
    }

    document.body.style.overflow = "hidden";
    const startTime = Date.now();

    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const locked = Math.min(
        TARGET_TEXT.length,
        Math.max(0, Math.floor((elapsed - LOCK_START_MS) / LOCK_INTERVAL_MS)),
      );

      setLockedCount(locked);
      setDisplayChars(
        TARGET_TEXT.split("").map((char, idx) => {
          if (idx < locked || char === ".") {
            return char;
          }
          return randomCharFor(char);
        }),
      );

      if (locked >= TARGET_TEXT.length) {
        window.clearInterval(intervalId);
        const holdTimer = window.setTimeout(() => {
          startExit();
        }, HOLD_AFTER_LOCK_MS);
        timersRef.current.push(holdTimer);
      }
    }, SCRAMBLE_STEP_MS);

    timersRef.current.push(intervalId);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        startExit();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearAllTimers();
      document.body.style.overflow = prevOverflowRef.current;
    };
  }, [clearAllTimers, finishImmediately, startExit]);

  if (phase === "done") {
    return null;
  }

  const progress = Math.min(1, lockedCount / TARGET_TEXT.length);

  return (
    <div
      role="dialog"
      aria-label="Pembuka satustudio.id"
      aria-modal="true"
      onClick={startExit}
      style={{
        transform: phase === "exiting" ? "translateY(-100%)" : "translateY(0)",
        transition: `transform ${CURTAIN_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
      }}
      className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center border-b border-divider bg-canvas shadow-[0_12px_36px_rgba(20,25,23,0.06)] will-change-transform"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Image
            src="/brand/logo-128.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
          />
          <p className="text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
            <span className="sr-only">{TARGET_TEXT}</span>
            <span aria-hidden="true" className="inline-flex">
              {TARGET_TEXT.split("").map((char, idx) => (
                <span key={idx} className="relative inline-block">
                  <span className="invisible">{char}</span>
                  <span
                    className={`absolute inset-0 flex items-center justify-center transition-colors duration-150 ${
                      idx < lockedCount || char === "."
                        ? "text-ink"
                        : "text-primary/65"
                    }`}
                  >
                    {displayChars[idx] ?? char}
                  </span>
                </span>
              ))}
            </span>
          </p>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] w-44 overflow-hidden rounded-full bg-divider sm:w-56"
        >
          <div
            style={{ transform: `scaleX(${progress})` }}
            className="h-full w-full origin-left bg-primary transition-transform duration-150 ease-out"
          />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-surface/60"
      />
    </div>
  );
}
