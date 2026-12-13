export const site = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || "placementwrapped.vercel.app"}`,
);
