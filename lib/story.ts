import { classify, describe } from "./personality";
import type { Answers } from "./questions";
export function story(a: Answers) {
  const p = classify(a),
    won =
      +a.offers > 0 ||
      a.status.includes("offer") ||
      a.status === "Offer secured";
  const chapters: {
    label: string;
    title: string;
    line: string;
    number?: number;
    celebrate?: boolean;
  }[] = [
    {
      label: "Opening notes",
      title: `${a.name ? `${a.name}, this` : "This"} was your 2026.`,
      line: `${a.college ? `${a.college}. ` : ""}${a.year === "Other" ? "Placement season" : `Batch of ${a.year}`}. You had dreams. Companies had eligibility criteria.`,
    },
  ];
  if (+a.applications)
    chapters.push({
      label: "The application era",
      number: +a.applications,
      title: "companies applied to.",
      line:
        +a.applications >= 50
          ? "Applying for jobs became its own full-time job."
          : "Every application started with a little hope and one more PDF.",
    });
  if (+a.oa)
    chapters.push({
      label: "Against the clock",
      number: +a.oa,
      title: "online assessments.",
      line:
        a.frustration === "Timed OAs"
          ? "Your least favourite soundtrack? A ticking OA timer."
          : "Camera on. Tabs closed. Brain compiling.",
    });
  if (+a.ghosted)
    chapters.push({
      label: "The ghosting era",
      number: +a.ghosted,
      title: "unanswered hellos.",
      line: "Somewhere, an HR inbox is still thinking about it.",
    });
  if (+a.dsa || +a.interviews)
    chapters.push({
      label: "The grind",
      number: +a.dsa || +a.interviews,
      title: +a.dsa ? "DSA problems solved." : "interviews attended.",
      line:
        +a.dsa && +a.interviews
          ? `And ${a.interviews} interviews on top. That’s a lot of thinking out loud.`
          : "Small sessions add up. You put in the work.",
    });
  chapters.push(
    {
      label: "Your placement personality",
      title: p.name,
      line: `${describe(a)} ${p.line}`,
    },
    {
      label: "The final chapter",
      title: won
        ? "Cue the offer-letter confetti."
        : a.status === "Taking a break"
          ? "Intermission, on your terms."
          : "Your story is still open.",
      line: `${a.word ? `In your words: “${a.word}”. ` : ""}${p.ending}`,
      celebrate: won,
    },
  );
  return chapters;
}
