import type { Answers } from "./questions";
export const statLabels = {
  applications: "Applications",
  oa: "OAs taken",
  interviews: "Interviews",
  offers: "Offers",
  ghosted: "Times ghosted",
  rejections: "Rejections",
  dsa: "DSA problems solved",
  platform: "Top platform",
  status: "Placement status",
} as const;
export type StatKey = keyof typeof statLabels;
type Rule = {
  featured?: StatKey;
  name: string;
  color: string;
  icon: string;
  line: string;
  ending: string;
  match: (a: Answers) => boolean;
};
export const rules: Rule[] = [
  {
    name: "The Offer Collector",
    featured: "offers",
    color: "#c6ec88",
    icon: "✷",
    line: "Your inbox finally learned the word congratulations.",
    ending: "Take a breath before choosing your next chapter.",
    match: (a) => +a.offers > 1,
  },
  {
    name: "The Mass Recruiter Survivor",
    featured: "status",
    color: "#ffc57e",
    icon: "▦",
    line: "One auditorium. A sea of formals. Your name on the list.",
    ending: "That first day belongs to you.",
    match: (a) => a.status === "Mass recruiter offer",
  },
  {
    name: "The DSA Monk",
    featured: "dsa",
    color: "#90dbb1",
    icon: "∞",
    line: "Your longest streak had nothing to do with Snapchat.",
    ending: "All those patterns are coming with you.",
    match: (a) => +a.dsa >= 200,
  },
  {
    name: "The OA Warrior",
    featured: "oa",
    color: "#b9a2e8",
    icon: "⌘",
    line: "You didn’t choose the OA life. The OA life chose you.",
    ending: "A countdown timer has nothing on you.",
    match: (a) => +a.oa >= 12 && +a.oa >= 4 * +a.interviews,
  },
  {
    name: "The Interview Veteran",
    featured: "interviews",
    color: "#f4a78b",
    icon: "◎",
    line: "“Tell me about yourself” now has a director’s cut.",
    ending: "Your voice gets steadier with every conversation.",
    match: (a) => +a.interviews >= 8,
  },
  {
    name: "The Professional Ghostee",
    featured: "ghosted",
    color: "#c6b8f6",
    icon: "◌",
    line: "HR said they’d get back to you. It’s December.",
    ending: "Their silence says nothing about your potential.",
    match: (a) => +a.ghosted >= 10,
  },
  {
    name: "The Silent Achiever",
    featured: "offers",
    color: "#eedb88",
    icon: "✧",
    line: "Quiet grind. Very real offer letter.",
    ending: "Tell your group chat. This one deserves a celebration.",
    match: (a) => +a.offers > 0 || a.status === "Offer secured",
  },
  {
    name: "The Referral Hunter",
    featured: "platform",
    color: "#9ac9f4",
    icon: "↗",
    line: "Your connection request came with a neatly attached résumé.",
    ending: "Keep building those human connections.",
    match: (a) => ["LinkedIn", "Referrals"].includes(a.platform),
  },
  {
    name: "The Eternal Applicant",
    featured: "applications",
    color: "#fab4ca",
    icon: "↻",
    line: "Your résumé knows every upload form by heart.",
    ending: "The next application is a fresh possibility.",
    match: (a) => +a.applications >= 80 && a.status === "Still searching",
  },
  {
    name: "The Comeback Engineer",
    featured: "rejections",
    color: "#f8b392",
    icon: "↺",
    line: "Somewhere between “unfortunately” and “apply again.”",
    ending: "This season is one chapter of a much longer story.",
    match: (a) => +a.rejections >= 5,
  },
  {
    name: "The Campus Insider",
    featured: "platform",
    color: "#9bd9cb",
    icon: "⌂",
    line: "Placement cell notifications had their own ringtone.",
    ending: "Take the lessons beyond the campus gates.",
    match: (a) => a.platform === "Placement cell",
  },
  {
    name: "The Next Chapter",
    color: "#b6c7ef",
    icon: "✳",
    line: "Still writing the bit they’ll ask about in interviews.",
    ending: "You get to set the pace of what comes next.",
    match: () => true,
  },
];
export const classify = (a: Answers) => rules.find((r) => r.match(a))!;
export function cardStats(a: Answers): StatKey[] {
  const { featured } = classify(a);
  const defaults: StatKey[] = ["applications", "oa", "interviews"];
  if (!featured) return defaults;
  const first = featured === "offers" && !Number(a.offers) ? "status" : featured;
  return [first, ...defaults.filter((key) => key !== first)].slice(0, 3);
}
export function describe(a: Answers) {
  const descriptions: Record<string, string> = {
    "The Offer Collector": `${a.offers} offers means you have a choice to make.`,
    "The Mass Recruiter Survivor":
      "You made it through the mass recruitment drive.",
    "The DSA Monk": `${a.dsa} solved problems made practice your signature move.`,
    "The OA Warrior": `${a.oa} online assessments made timed tests your home turf.`,
    "The Interview Veteran": `${a.interviews} interviews gave you plenty of time on the hot seat.`,
    "The Professional Ghostee": `${a.ghosted} disappearing acts. You kept showing up.`,
    "The Silent Achiever": "An offer letter quietly sealed your season.",
    "The Referral Hunter": `${a.platform} was your route to the next conversation.`,
    "The Eternal Applicant": `${a.applications} applications, and you’re keeping the search going.`,
    "The Comeback Engineer": `${a.rejections} rejections didn’t get the last word.`,
    "The Campus Insider": "Your season unfolded through the placement cell.",
    "The Next Chapter": "Your placement journey has room for a plot twist.",
  };
  return descriptions[classify(a).name];
}
