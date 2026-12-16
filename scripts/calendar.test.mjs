import assert from "node:assert/strict";
import test from "node:test";
import { weekRange, weekStart, weekUrl } from "../src/lib/calendar.ts";

test("weeks start Sunday UTC and include Saturday across New Year", () => {
  for (const date of ["2025-12-28", "2026-01-01", "2026-01-03T23:59:59Z"]) {
    assert.equal(weekStart(new Date(date)), "2025-12-28");
  }
  assert.equal(weekStart(new Date("2026-01-04")), "2026-01-04");
});

test("navigation includes empty weeks and keeps the newest week at home", () => {
  const weeks = weekRange("2026-11-29", "2026-12-13");
  assert.deepEqual(weeks, ["2026-12-13", "2026-12-06", "2026-11-29"]);
  assert.equal(weekUrl(weeks[0], weeks[0]), "/");
  assert.equal(weekUrl(weeks[1], weeks[0]), "/week/2026-12-06/");
});
