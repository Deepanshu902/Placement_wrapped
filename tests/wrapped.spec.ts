import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { blank, sample, type Answers } from "../lib/questions";
import { classify, rules } from "../lib/personality";
import { story } from "../lib/story";
test("each personality is reachable; an empty season stays encouraging", () => {
  const profiles: Partial<Answers>[] = [
    { offers: "3" },
    { status: "Mass recruiter offer" },
    { dsa: "201" },
    sample,
    { interviews: "9" },
    { ghosted: "11" },
    { offers: "1" },
    { platform: "Referrals" },
    { applications: "100", status: "Still searching" },
    { rejections: "6" },
    { platform: "Placement cell" },
    {},
  ];
  expect(profiles.map((a) => classify({ ...blank, ...a }).name)).toEqual(
    rules.map((r) => r.name),
  );
  expect(story(blank)).toHaveLength(3);
  expect(story(blank).at(-1)?.celebrate).toBe(false);
});
test("mobile draft, navigation, story, card privacy and PNG export", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Get My Wrapped" }).click();
  await page.getByLabel("First name or nickname").fill("Sam");
  await page.getByText("2027", { exact: true }).click();
  const next = () =>
    page.getByRole("button", { name: "Continue", exact: true }).click();
  await next();
  await page.getByLabel("Companies applied to").fill("140");
  await page.reload();
  await page.getByRole("button", { name: "Resume My Wrapped" }).click();
  await expect(page.getByLabel("Companies applied to")).toHaveValue("140");
  await page.getByLabel("Online assessments attempted").fill("38");
  await page.getByLabel("Interviews attended").fill("6");
  await next();
  await page.getByLabel("Rejections received").fill("24");
  await page.getByLabel("Times ghosted").fill("12");
  await page.getByLabel("Offers received").fill("0");
  await next();
  await page.getByText("Still searching", { exact: true }).click();
  await page.getByLabel("DSA problems solved").fill("240");
  await next();
  await page.getByText("Superset", { exact: true }).click();
  await page.getByText("Timed OAs", { exact: true }).click();
  await next();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.getByLabel("Superset")).toBeChecked();
  await next();
  await page.getByRole("button", { name: "Reveal My Wrapped" }).click();
  await expect(
    page.getByRole("heading", { name: "Sam, this was your 2026." }),
  ).toBeVisible();
  for (let i = 0; i < 6; i++)
    await page.getByRole("button", { name: "Next chapter" }).click();
  await page.getByRole("button", { name: "See Wrapped Card" }).click();
  await expect(page.locator(".poster h2")).toHaveText("The DSA Monk");
  await expect(page.locator(".posterstats > div").first()).toHaveText("240DSA problems solved");
  await page.getByRole("checkbox", { name: "DSA problems solved" }).uncheck();
  await expect(page.locator(".poster")).not.toContainText("240");
  await page.getByRole("checkbox", { name: "DSA problems solved" }).check();
  await page.getByRole("checkbox", { name: "Name", exact: true }).uncheck();
  await page
    .getByRole("checkbox", { name: "Applications", exact: true })
    .uncheck();
  await expect(page.locator(".poster")).not.toContainText("Sam");
  await expect(page.locator(".poster")).not.toContainText("Applications");
  for (const [format, height] of [
    ["Story · 9:16", 1920],
    ["Post · 1:1", 1080],
  ] as const) {
    await page.getByRole("button", { name: format }).click();
    const downloaded = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download PNG" }).click();
    const buffer = await readFile((await (await downloaded).path())!);
    expect(buffer.readUInt32BE(16)).toBe(1080);
    expect(buffer.readUInt32BE(20)).toBe(height);
    expect(buffer.length).toBeGreaterThan(20000);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Privacy & saved answers" }).click();
  await page.getByRole("button", { name: "Clear saved answers" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Saved answers cleared.",
  );
  await page.getByRole("button", { name: "Close privacy details" }).click();
  await expect(
    page.getByRole("button", { name: "Get My Wrapped" }),
  ).toBeVisible();
});
test("sample story never writes a draft; landing fits phone and desktop", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.getByRole("button", { name: "Preview a Wrapped" }).click();
  await expect(page.locator(".story")).toContainText("SAMPLE STORY");
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
