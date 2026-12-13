export const fields = {
  name: { label: "First name or nickname", type: "text", optional: true },
  college: { label: "College", type: "text", optional: true },
  year: { label: "Graduation year", options: ["2026", "2027", "Other"] },
  applications: { label: "Companies applied to", type: "number" },
  oa: { label: "Online assessments attempted", type: "number" },
  interviews: { label: "Interviews attended", type: "number" },
  rejections: { label: "Rejections received", type: "number" },
  ghosted: { label: "Times ghosted", type: "number" },
  offers: { label: "Offers received", type: "number" },
  dsa: { label: "DSA problems solved", type: "number", optional: true },
  status: {
    label: "Current placement status",
    options: [
      "Still searching",
      "Preparing",
      "Offer secured",
      "Mass recruiter offer",
      "Taking a break",
    ],
  },
  platform: {
    label: "Most-used platform",
    options: [
      "Placement cell",
      "LinkedIn",
      "Referrals",
      "Superset",
      "Company websites",
      "Other",
    ],
  },
  frustration: {
    label: "Most frustrating part",
    options: [
      "Radio silence",
      "Eligibility criteria",
      "Timed OAs",
      "Interview scheduling",
      "Nothing really",
    ],
  },
  word: { label: "Your season in one word", type: "text", optional: true },
} as const;
export type Key = keyof typeof fields;
export type Answers = Record<Key, string>;
export const blank = Object.fromEntries(
  Object.keys(fields).map((key) => [key, ""]),
) as Answers;
export const steps: { title: string; hint: string; keys: Key[] }[] = [
  {
    title: "Whose season is it?",
    hint: "A nickname works. Your roll number can sit this one out.",
    keys: ["name", "college", "year"],
  },
  {
    title: "Count the attempts.",
    hint: "Best guesses count. No spreadsheet required.",
    keys: ["applications", "oa", "interviews"],
  },
  {
    title: "The inbox report.",
    hint: "Rough numbers are fine. Zero is a real answer, too.",
    keys: ["rejections", "ghosted", "offers"],
  },
  {
    title: "Where are you now?",
    hint: "A snapshot, not a verdict.",
    keys: ["status", "dsa"],
  },
  {
    title: "Your placement habitat.",
    hint: "Where did you spend the season, and what tested your patience?",
    keys: ["platform", "frustration"],
  },
  {
    title: "One last field note.",
    hint: "Chaotic? Cinematic? Somehow survivable?",
    keys: ["word"],
  },
];
export const sample: Answers = {
  name: "Aarav",
  college: "",
  year: "2026",
  applications: "142",
  oa: "38",
  interviews: "6",
  ghosted: "12",
  rejections: "24",
  offers: "1",
  dsa: "90",
  status: "Offer secured",
  platform: "Superset",
  frustration: "Timed OAs",
  word: "Relentless",
};
export function valid(key: Key, value: string) {
  const field = fields[key];
  if (!value.trim()) return "optional" in field;
  if ("options" in field)
    return (field.options as readonly string[]).includes(value);
  if (field.type === "number") return /^\d{1,6}$/.test(value);
  return value.length <= 40;
}
