import type { CSSProperties } from "react";
import { classify } from "../lib/personality";
import type { Answers } from "../lib/questions";
import { Burst, Runner } from "./Art";
export const statFields = [
  ["applications", "Applications"],
  ["oa", "OAs taken"],
  ["interviews", "Interviews"],
] as const;
export type Visibility = {
  name: boolean;
  line: boolean;
  applications: boolean;
  oa: boolean;
  interviews: boolean;
};
export const visible: Visibility = {
  name: true,
  line: true,
  applications: true,
  oa: true,
  interviews: true,
};
export default function Poster({
  answers,
  show = visible,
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
          <Burst size={16} /> PLACEMENT WRAPPED
        </span>
        <b>2026</b>
      </div>
      <div className="postertitle">
        <small>
          {preview
            ? "PERSONALITY REVEAL"
            : show.name && answers.name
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
        {statFields
          .filter(([k]) => show[k])
          .map(([k, label]) => (
            <div key={k}>
              <strong
                style={+answers[k] >= 10000 ? { fontSize: 18 } : undefined}
              >
                {Number(answers[k]).toLocaleString("en-IN")}
              </strong>
              <small>{label}</small>
            </div>
          ))}
      </div>
      {show.line && <p className="posterline">“{p.line}”</p>}
      <div className="posterfoot">
        <span>
          {preview ? "FIELD NOTES / SAMPLE 001" : "CREATE YOUR OWN WRAPPED"}
        </span>
        <span className="barcode" />
      </div>
    </article>
  );
}
