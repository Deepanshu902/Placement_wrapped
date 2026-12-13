import {
  ArrowRight,
  Play,
  Clock3,
  LockKeyhole,
  PencilLine,
  Layers3,
  ScanLine,
} from "lucide-react";
import { sample } from "../lib/questions";
import Poster from "./Poster";
export default function Landing({
  start,
  preview,
  resume,
}: {
  start: () => void;
  preview: () => void;
  resume: boolean;
}) {
  return (
    <main className="landing">
      <section className="hero">
        <div className="intro">
          <div className="edition">
            <i /> THE PLACEMENT SEASON RECAP
          </div>
          <h1>
            2026 was a year.
            <br />
            Your placement
            <br />
            season was a<br />
            <em>different story.</em>
          </h1>
          <p className="lead">
            From endless OAs to HR ghosting, let’s see how your placement season
            really went.
          </p>
          <div className="actions">
            <button className="primary" onClick={start}>
              {resume ? "Resume My Wrapped" : "Get My Wrapped"}
              <ArrowRight size={19} />
            </button>
            <button className="secondary" onClick={preview}>
              <Play size={15} />
              Preview a Wrapped
            </button>
          </div>
          <div className="assurances">
            <span>
              <Clock3 />
              ~60 seconds
            </span>
            <b>·</b>
            <span>
              <LockKeyhole />
              No sign-up
            </span>
            <b>·</b>
            <span>100% free</span>
          </div>
        </div>
        <div className="artstage">
          <div className="doodle">
            a peek at your wrapped
            <svg viewBox="0 0 77 39">
              <path d="M3 3q47-4 53 27m-10-5 11 8 3-14" />
            </svg>
          </div>
          <div className="stack">
            <div className="backpaper" />
            <div className="frontpaper">
              <Poster answers={sample} preview />
              <div className="tape" />
            </div>
          </div>
          <span className="artcaption">
            FIG. 01 <i /> SAMPLE WRAPPED
          </span>
        </div>
      </section>
      <section className="how">
        <div className="howhead">
          <span className="sectiontag">THE PROCESS</span>
          <h2>How it works</h2>
        </div>
        <div className="process">
          {[
            [
              PencilLine,
              "Spill the stats",
              "A few quick questions about your season.",
            ],
            [
              Layers3,
              "Meet your persona",
              "Your answers, a very specific personality.",
            ],
            [
              ScanLine,
              "Drop your Wrapped",
              "Save your card. Send it to the group chat.",
            ],
          ].map(([Icon, title, text], i) => {
            const Symbol = Icon as typeof PencilLine;
            return (
              <div className="howitem" key={i}>
                <span className={`howicon c${i}`}>
                  <Symbol size={22} />
                </span>
                <div>
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
