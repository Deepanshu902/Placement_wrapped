import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { fields, steps, type Answers, type Key } from "../lib/questions";
export default function Quiz({
  answers,
  step,
  update,
  back,
  next,
}: {
  answers: Answers;
  step: number;
  update: (k: Key, v: string) => void;
  back: () => void;
  next: () => void;
}) {
  const s = steps[step];
  return (
    <main className="flow">
      <div className="meter">
        {steps.map((_, i) => (
          <i key={i} className={i <= step ? "on" : ""} />
        ))}
      </div>
      <div className="sectiontag">
        FIELD NOTES / {step + 1} OF {steps.length}
      </div>
      <motion.form
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <h1>{s.title}</h1>
        <p className="muted">{s.hint}</p>
        <div className="fields">
          {s.keys.map((k) => {
            const f = fields[k];
            return (
              <div key={k}>
                {"options" in f ? (
                  <fieldset>
                    <legend>{f.label}</legend>
                    <div className="choices">
                      {f.options.map((opt) => (
                        <label key={opt}>
                          <input
                            type="radio"
                            name={k}
                            required
                            checked={answers[k] === opt}
                            onChange={() => update(k, opt)}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ) : (
                  <label className="field">
                    {f.label}
                    {"optional" in f && <small>optional</small>}
                    <input
                      type={f.type}
                      required={!("optional" in f)}
                      min={0}
                      max={999999}
                      step={1}
                      maxLength={40}
                      inputMode={f.type === "number" ? "numeric" : "text"}
                      value={answers[k]}
                      placeholder={
                        f.type === "number"
                          ? "e.g. 0"
                          : k === "name"
                            ? "What should we call you?"
                            : k === "college"
                              ? "Your campus"
                              : "e.g. Chaotic"
                      }
                      onChange={(e) => update(k, e.target.value)}
                    />
                  </label>
                )}
              </div>
            );
          })}
        </div>
        <div className="flowactions">
          <button type="button" className="secondary" onClick={back}>
            <ArrowLeft size={16} />
            Back
          </button>
          <button className="primary">
            {step === steps.length - 1 ? "Reveal My Wrapped" : "Continue"}
            <ArrowRight size={17} />
          </button>
        </div>
      </motion.form>
    </main>
  );
}
