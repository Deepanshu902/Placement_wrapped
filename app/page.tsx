"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { LockKeyhole, X } from "lucide-react";
import dynamic from "next/dynamic";
import {
  blank,
  fields,
  sample,
  steps,
  valid,
  type Answers,
  type Key,
} from "../lib/questions";
import Landing from "../components/Landing";
import Quiz from "../components/Quiz";
import { WrappedMark } from "../components/Art";
const Story = dynamic(() => import("../components/Story")),
  CardStudio = dynamic(() => import("../components/CardStudio"));
const key = "placement-wrapped-2026.v1";
const subscribe = (fn: () => void) => {
  window.addEventListener("progress", fn);
  return () => window.removeEventListener("progress", fn);
};
function saved() {
  try {
    return Boolean(localStorage.getItem(key));
  } catch {
    return false;
  }
}
function readDraft() {
  const a = { ...blank };
  let step = 0;
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (raw) {
      for (const k of Object.keys(fields) as Key[]) {
        const v = raw.answers?.[k];
        if (typeof v === "string" && valid(k, v)) a[k] = v;
      }
      const first = steps.findIndex((s) => s.keys.some((k) => !valid(k, a[k])));
      step = Math.max(
        0,
        Math.min(
          Number.isInteger(raw.step) ? raw.step : 0,
          first < 0 ? steps.length - 1 : first,
        ),
      );
    }
  } catch {}
  return { a, step };
}
export default function Page() {
  const [mode, view] = useState<"home" | "quiz" | "story" | "card">("home"),
    [answers, setAnswers] = useState<Answers>(blank),
    [step, setStep] = useState(0),
    [demo, setDemo] = useState(false),
    [localNote, note] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    resume = useSyncExternalStore(subscribe, saved, () => false);
  function go(m: typeof mode) {
    view(m);
    window.scrollTo(0, 0);
  }
  function save(a: Answers, n: number) {
    setAnswers(a);
    setStep(n);
    try {
      localStorage.setItem(key, JSON.stringify({ answers: a, step: n }));
      window.dispatchEvent(new Event("progress"));
    } catch {
      note("Storage is unavailable. Your answers will last for this visit.");
    }
  }
  function start(edit = false) {
    const d = readDraft();
    setDemo(false);
    save(d.a, edit ? 0 : d.step);
    go("quiz");
  }
  function clear() {
    try {
      localStorage.removeItem(key);
      window.dispatchEvent(new Event("progress"));
      setAnswers({ ...blank });
      setStep(0);
      note("Saved answers cleared.");
      go("home");
    } catch {
      note("Your browser could not clear saved answers.");
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <header>
          <div className="headinner">
            <button
              className="brand"
              aria-label="Placement Wrapped home"
              onClick={() => go("home")}
            >
              <WrappedMark />
              <span>
                Placement
                <br />
                Wrapped<span className="branddot">.</span>
              </span>
            </button>
            <div className="issue">
              <span />
              YEARBOOK SERIES <b>/</b> <strong>VOL. 2026</strong>
            </div>
          </div>
        </header>
        {mode === "home" ? (
          <Landing
            start={() => start()}
            resume={resume}
            preview={() => {
              setDemo(true);
              go("story");
            }}
          />
        ) : mode === "quiz" ? (
          <Quiz
            answers={answers}
            step={step}
            update={(k, v) => save({ ...answers, [k]: v }, step)}
            back={() => (step ? save(answers, step - 1) : go("home"))}
            next={() => {
              if (steps[step].keys.every((k) => valid(k, answers[k]))) {
                if (step < steps.length - 1) save(answers, step + 1);
                else go("story");
              } else
                note(
                  "Use whole numbers from 0 to 999999, and fill in the required choices.",
                );
            }}
          />
        ) : mode === "story" ? (
          <Story
            answers={demo ? sample : answers}
            preview={demo}
            done={() => go("card")}
            back={() => go(demo ? "home" : "quiz")}
          />
        ) : (
          <CardStudio
            answers={demo ? sample : answers}
            preview={demo}
            restart={() => start(!demo)}
          />
        )}
        <footer>
          <span>Your placement season. Your trauma. Your Wrapped.</span>
          <button
            onClick={() => {
              note("");
              dialog.current?.showModal();
            }}
          >
            <LockKeyhole size={13} /> Privacy & saved answers
          </button>
        </footer>
        {localNote && (
          <p className="status" role="status">
            {localNote}
          </p>
        )}
        <dialog ref={dialog}>
          <button
            className="close"
            aria-label="Close privacy details"
            onClick={() => {
              dialog.current?.close();
              note("");
            }}
          >
            <X />
          </button>
          <div className="sectiontag">FIELD NOTES / PRIVACY</div>
          <h2>Yours, locally.</h2>
          <p>
            Your answers stay in this browser. No account, uploads or analytics.
            Your personality is a playful take on self-reported numbers.
          </p>
          <p>
            Only the details you choose appear on your exported card. Clearing
            answers removes your saved questionnaire from this device.
          </p>
          <button className="secondary" disabled={!resume} onClick={clear}>
            Clear saved answers
          </button>
          <p role="status">{localNote}</p>
        </dialog>
      </div>
    </MotionConfig>
  );
}
