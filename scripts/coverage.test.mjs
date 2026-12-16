import test from "node:test";
import assert from "node:assert/strict";
import { readCoverage } from "./coverage.mjs";

const history = `## Published
| Date | Title | Algorithm | Aliases |
| --- | --- | --- | --- |
| 2026-12-15 | First | Binary Search | Half-interval search, Bisection search |
## Retired
| Algorithm | Aliases | Reason |
| --- | --- | --- |
| Topological Sort | Kahn's algorithm | Pasta |
`;
const next = (algorithm, aliases = "", title = "Second") =>
  history.replace("## Retired", `| 2026-12-16 | ${title} | ${algorithm} | ${aliases} |
## Retired`);

test("allows distinct related techniques and empty aliases", () => {
  const match = readCoverage(next("Binary Search on Answer"));
  match({date: "2026-12-16", title: "Second", algorithm: "Binary Search on Answer"}, "second.md");
});

test("rejects collisions in both directions across both tables", () => {
  for (const name of ["binary-search", "HALF INTERVAL SEARCH", "Bisection Search",
    "Topological Sort", "Kahn’s Algorithm"]) {
    assert.throws(() => readCoverage(next(name)), /already reserved/);
    assert.throws(() => readCoverage(next("Other", name)), /already reserved/);
  }
  assert.throws(() => readCoverage(next("Other", "", "First!")), /already reserved/);
});

test("requires exact published entries and rejects unregistered retired aliases", () => {
  const match = readCoverage(history);
  const post = {date: "2026-12-16", title: "Second", algorithm: "Kahn’s algorithm"};
  assert.throws(() => match(post, "second.md"), /Retired/);
  assert.throws(() => match({...post, algorithm: "Other"}, "second.md"), /missing entry/);
});
