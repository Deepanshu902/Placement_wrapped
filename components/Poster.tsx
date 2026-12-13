import type { CSSProperties } from "react";
import { cardStats, classify, statLabels, type StatKey } from "../lib/personality";
import type { Answers } from "../lib/questions";
import { WrappedMark, Runner } from "./Art";
export type Visibility = Partial<Record<StatKey | "name" | "line", boolean>>;
export default function Poster({
  answers,
  show = {},
  format = "cover",
  preview = false,
}: {
  answers: Answers;
  show?: Visibility;
  format?: "cover" | "square" | "portrait";
  preview?: boolean;
}) {
  const p = classify(answers);
  return (
    <article
      className={`poster ${format}`}
      style={{ "--paper": p.color } as CSSProperties}
    >
      <div className="posterhead">
        <span>
          <WrappedMark size={16} /> PLACEMENT WRAPPED
        </span>
        <b>2026</b>
      </div>
      <div className="postertitle">
        <small>
          {preview
            ? "PERSONALITY REVEAL"
            : show.name !== false && answers.name
              ? `${answers.name.toUpperCase()}’S FIELD NOTES`
              : "YOUR FIELD NOTES"}
        </small>
        <h2>{p.name}</h2>
      </div>
      <div className="plate">
        <Runner />
        <span className="glyph">{p.icon}</span>
      </div>
      <div className="posterstats">
        {cardStats(answers)
          .filter((k) => show[k] !== false)
          .map((k) => (
            <div key={k}>
              <strong
                style={k === "platform" || k === "status" ? { fontSize: 14, letterSpacing: 0 } : +answers[k] >= 10000 ? { fontSize: 18 } : undefined}
              >
                {k === "platform" || k === "status" ? answers[k] : Number(answers[k]).toLocaleString("en-IN")}
              </strong>
              <small>{statLabels[k]}</small>
            </div>
          ))}
      </div>
      {show.line !== false && <p className="posterline">“{p.line}”</p>}
      <div className="posterfoot">
        <span>
          {preview ? "FIELD NOTES / SAMPLE 001" : "CREATE YOUR OWN WRAPPED"}
        </span>
        <span className="barcode" />
      </div>
    </article>
  );
}
