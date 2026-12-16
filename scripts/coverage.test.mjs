import test from "node:test";
import assert from "node:assert/strict";
import { readCoverage, readImages } from "./coverage.mjs";

const header = `| Date | Title | Algorithm | Aliases | Type | Scenario | Created UTC | Generator | Model |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |`;
const attribution = {createdAt: "2026-12-16T01:23:45Z", generatedBy: "Example bot", model: "unknown"};
const first = "| 2026-12-15 | First | Binary Search | Half-interval search, Bisection search | bonus | games |";
const external = "| 2026-12-15 | | Topological Sort | Kahn's algorithm | unknown | pasta |";
function coverage(rows, elsewhere = external) {
  return readCoverage(`## Published
${header}
${rows.map(row => row + " 2026-12-16T01:23:45Z | Example bot | unknown |").join("\n")}
## Previously covered elsewhere
${header}
${elsewhere} | | |`);
}
const next = (date, name = "Binary Search", aliases = "") =>
  `| ${date} | Second | ${name} | ${aliases} | feature | bus-capacity |`;

test("90 days after bonus, then 180 after a feature, independent of row order", () => {
  assert.throws(() => coverage([first, next("2027-03-14")]), /until 2027-03-15/);
  const second = next("2027-03-15", "HALF INTERVAL SEARCH");
  const third = "| 2027-09-11 | Third | Bisection search | | bonus | auctions |";
  assert.throws(() => coverage([third.replace("09-11", "09-10"), first, second]), /until 2027-09-11/);
  coverage([third, first, second]);
});

test("aliases link transitively and include external publications", () => {
  const alias = "Kahn’s Algorithm";
  assert.throws(() => coverage([next("2027-03-14", alias)]), /until 2027-03-15/);
  const { groupFor } = coverage([next("2027-03-15", alias, "Topological ordering")]);
  assert.equal(groupFor("Topological Sort"), groupFor("Topological ordering"));
  assert.throws(() => coverage([first, next("2026-12-15", "Other", "Binary Search")]), /cooldown/);
  assert.throws(() => coverage([next("2027-03-15", alias)], external.replace("unknown", "feature")), /until 2027-06-13/);
});

test("titles and scenario pairs stay unique after the cooldown", () => {
  const later = next("2029-01-01", "Bisection Search");
  assert.throws(() => coverage([first, later.replace("bus-capacity", "games")]), /already used scenario/);
  assert.throws(() => coverage([first, later.replace("Second", "FIRST!")]), /title already used/);
  assert.throws(() => coverage([next("2029-01-01", "Topological Sort").replace("bus-capacity", "pasta")]), /already used scenario/);
});

test("related techniques remain distinct and published type matches frontmatter", () => {
  const algorithm = "Binary Search on Answer";
  const date = "2026-12-15";
  const { matchPost, groupFor } = coverage([first, next(date, algorithm)]);
  assert.notEqual(groupFor(algorithm), groupFor("Binary Search"));
  const post = { ...attribution, date, title: "Second", algorithm, featured: true };
  matchPost(post, "second.md");
  assert.throws(() => matchPost({...post, featured: false}, "second.md"), /coverage type/);
  assert.throws(() => matchPost({...post, title: "Missing"}, "second.md"), /missing Published/);
});

test("post credits preserve creation time independently of publication date", () => {
  const { matchPost } = coverage([first]);
  const post = { ...attribution, date: "2026-12-15", title: "First", algorithm: "Binary Search", featured: false };
  matchPost(post, "first.md");
  for (const field of Object.keys(attribution)) {
    assert.throws(() => matchPost({...post, [field]: "different"}, "first.md"), /disagrees/);
  }
});

test("image credits require the matching publication date, path and full UTC time", () => {
  const table = `| Date | Image | Created UTC | Generator | Model |
| --- | --- | --- | --- | --- |
| 2026-12-15 | /images/example.png | 2026-12-16T01:23:45.678Z | Image bot | unknown |`;
  const match = readImages(table);
  match("2026-12-15", "/images/example.png");
  assert.throws(() => match("2026-12-16", "/images/example.png"), /missing image credit/);
  assert.throws(() => match("2026-12-15", "/images/other.png"), /missing image credit/);
  assert.throws(() => readImages(table.replace("T01:23:45.678Z", "")), /timestamp/);
  assert.throws(() => readImages(table.replace("unknown", "")), /missing generator or model/);
});
