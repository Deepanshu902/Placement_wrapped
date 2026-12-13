import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { story } from "../lib/story";
import { classify } from "../lib/personality";
import type { Answers } from "../lib/questions";
import { WrappedMark } from "./Art";
function Counter({ value }: { value: number }) {
  const el = useRef<HTMLSpanElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const anim = animate(0, value, {
      duration: 0.55,
      onUpdate: (n) => {
        if (el.current)
          el.current.textContent = Math.round(n).toLocaleString("en-IN");
      },
    });
    return () => anim.stop();
  }, [value, reduced]);
  return <span ref={el}>{value.toLocaleString("en-IN")}</span>;
}
export default function Story({
  answers,
  done,
  back,
  preview,
}: {
  answers: Answers;
  done: () => void;
  back: () => void;
  preview: boolean;
}) {
  const [index, setIndex] = useState(0),
    touch = useRef(0),
    slides = story(answers),
    s = slides[index],
    p = classify(answers);
  function forward() {
    if (index === slides.length - 1) done();
    else setIndex(index + 1);
  }
  function previous() {
    if (index === 0) back();
    else setIndex(index - 1);
  }
  return (
    <main
      className="story"
      style={{
        background: ["#efe9d8", "#c1abef", "#fac093", "#c3d7a2"][index % 4],
        ...(s.title === p.name ? { background: p.color } : {}),
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 65) {
          if (dx < 0) forward();
          else previous();
        }
      }}
    >
      <div className="meter">
        {slides.map((_, i) => (
          <i className={i <= index ? "on" : ""} key={i} />
        ))}
      </div>
      <div className="sectiontag">
        {preview ? "SAMPLE STORY" : "YOUR FIELD NOTES"} /{" "}
        {String(index + 1).padStart(2, "0")} —{" "}
        {String(slides.length).padStart(2, "0")}
      </div>
      <motion.div
        className="chapter"
        key={index}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        aria-live="polite"
      >
        <WrappedMark size={60} />
        <small>{s.label}</small>
        <h1>
          {s.number !== undefined && (
            <>
              <Counter value={s.number} />
              <br />
            </>
          )}
          {s.title}
        </h1>
        <p>{s.line}</p>
        {s.celebrate && (
          <div aria-hidden="true" className="confetti">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${i * 5.6}%`,
                  animationDelay: `${(i % 5) * 0.08}s`,
                  background: ["#ff753e", "#252327", "#a98be0"][i % 3],
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
      <div className="flowactions">
        <button className="secondary" onClick={previous}>
          <ArrowLeft size={17} />
          Back
        </button>
        <button className="primary" onClick={forward}>
          {index === slides.length - 1 ? "See Wrapped Card" : "Next chapter"}
          <ArrowRight size={17} />
        </button>
      </div>
    </main>
  );
}
