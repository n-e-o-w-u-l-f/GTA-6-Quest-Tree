import test from "node:test";
import assert from "node:assert/strict";
import { getDaylightProfile } from "../data/daylight-cycle.js";

test("23 December is the equal day/night anchor", () => {
  const profile = getDaylightProfile("2026-12-23");
  assert.equal(profile.daylightHours, 12);
  assert.equal(profile.darknessHours, 12);
  assert.equal(profile.isEqualDayNight, true);
});

test("daylight starts increasing on 24 December", () => {
  const before = getDaylightProfile("2026-12-22");
  const anchor = getDaylightProfile("2026-12-23");
  const after = getDaylightProfile("2026-12-24");
  assert.ok(before.daylightHours < anchor.daylightHours);
  assert.ok(after.daylightHours > anchor.daylightHours);
  assert.equal(after.trend, "lengthening");
});

test("daylight increases toward the June peak and decreases afterward", () => {
  const december = getDaylightProfile("2026-12-24");
  const spring = getDaylightProfile("2027-03-21");
  const summer = getDaylightProfile("2027-06-21");
  const autumn = getDaylightProfile("2027-09-21");
  const nextDecember = getDaylightProfile("2027-12-22");
  assert.ok(december.daylightHours < spring.daylightHours);
  assert.ok(spring.daylightHours < summer.daylightHours);
  assert.ok(summer.daylightHours > autumn.daylightHours);
  assert.equal(summer.trend, "peak");
  assert.ok(autumn.daylightHours > nextDecember.daylightHours);
});

test("daylight and darkness always total 24 hours", () => {
  for (const date of ["2026-12-23", "2027-01-01", "2027-06-21", "2027-12-23", "2028-02-29"]) {
    const profile = getDaylightProfile(date);
    assert.ok(Math.abs(profile.daylightHours + profile.darknessHours - 24) < 1e-9);
  }
});

test("the equal-day/night anchor repeats every year and daylight lengthens after it", () => {
  for (const year of [2026, 2027, 2028, 2030]) {
    const anchor = getDaylightProfile(`${year}-12-23`);
    const after = getDaylightProfile(`${year}-12-24`);
    const nextDay = getDaylightProfile(`${year}-12-25`);
    assert.equal(anchor.daylightHours, 12);
    assert.equal(anchor.darknessHours, 12);
    assert.ok(after.daylightHours > anchor.daylightHours);
    assert.ok(nextDay.daylightHours > after.daylightHours);
  }
});

test("the configured summer maximum is explicit and adjustable", () => {
  const defaultProfile = getDaylightProfile("2027-06-21");
  const customProfile = getDaylightProfile("2027-06-21", { peakDaylightHours: 14 });
  assert.equal(defaultProfile.daylightHours, 13.5);
  assert.equal(customProfile.daylightHours, 14);
});
