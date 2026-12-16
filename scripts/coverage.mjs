const columns = ["Date", "Title", "Algorithm", "Aliases", "Type", "Scenario"];
const sections = ["Published", "Previously covered elsewhere"];
const dayMs = 86_400_000;

function key(value, source) {
  const normalized = typeof value === "string" &&
    value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}+#]/gu, "");
  if (!normalized || /[|\r\n]/.test(value)) throw new Error(`${source}: invalid name`);
  return normalized;
}

// A later entry may connect two older spellings. Resolve all aliases before
// checking dates so table order cannot change eligibility or related links.
function aliasIndex() {
  const parents = new Map();
  function root(name) {
    let id = name;
    while (parents.has(id)) id = parents.get(id);
    if (id !== name) parents.set(name, id);
    return id;
  }
  function connect(name, alias) {
    const first = root(name);
    const other = root(alias);
    if (first !== other) parents.set(other, first);
  }
  return { root, connect };
}

function rowKey(date, title, algorithm, source) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      isNaN(Date.parse(date)) || !new Date(date).toISOString().startsWith(date)) {
    throw new Error(`${source}: invalid YYYY-MM-DD date "${date}"`);
  }
  return JSON.stringify([date, title, algorithm]);
}

export function readCoverage(history) {
  const titles = new Map();
  const names = aliasIndex();
  const published = new Map();
  const events = [];
  const seen = new Set();
  const lines = history.split(/\r?\n/).map(line => line.trim());
  let section;
  let tableLine = 0;

  for (const [i, line] of lines.entries()) {
    if (!line) continue;
    const source = `content/covered.md:${i + 1}`;
    if (line.startsWith("## ")) {
      section = line.slice(3);
      if (!sections.includes(section) || seen.has(section)) {
        throw new Error(`${source}: unexpected section "${section}"`);
      }
      tableLine = 0;
      continue;
    }
    if (!section && !line.startsWith("|")) continue;
    const cells = line.slice(1, -1).split("|").map(cell => cell.trim());
    if (!section || !line.startsWith("|") || !line.endsWith("|") ||
        cells.length !== columns.length) {
      throw new Error(`${source}: malformed coverage row`);
    }
    tableLine++;
    if (tableLine <= 2) {
      const valid = tableLine === 1
        ? cells.every((cell, j) => cell === columns[j])
        : cells.every(cell => /^:?-{3,}:?$/.test(cell));
      if (!valid) throw new Error(`${source}: invalid ${section} table header`);
      if (tableLine === 2) seen.add(section);
      continue;
    }
    const [date, title, algorithm, aliases, type, scenario] = cells;
    const local = section === "Published";
    const row = rowKey(date, title, algorithm, source);
    if (local || title) {
      const titleKey = key(title, source);
      if (titles.has(titleKey)) {
        throw new Error(`${source}: title already used at ${titles.get(titleKey)}`);
      }
      titles.set(titleKey, source);
    }
    if (!["feature", "bonus"].includes(type) && (local || type !== "unknown")) {
      throw new Error(`${source}: expected feature or bonus`);
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(scenario)) {
      throw new Error(`${source}: expected a kebab-case scenario`);
    }
    const name = key(algorithm, source);
    if (aliases) {
      for (const alias of aliases.split(",")) names.connect(name, key(alias.trim(), source));
    }
    const featured = type === "feature";
    if (local) published.set(row, featured);
    events.push({ name, algorithm, date, featured, scenario, source });
  }
  for (const section of sections) {
    if (!seen.has(section)) throw new Error(`Missing ${section} section in content/covered.md`);
  }

  const nextUse = new Map();
  const scenarios = new Set();
  for (const event of events.sort((a, b) => a.date.localeCompare(b.date))) {
    const { name, algorithm, date, featured, scenario, source } = event;
    const group = names.root(name);
    const pair = group + ":" + key(scenario, source);
    if (scenarios.has(pair)) {
      throw new Error(`${source}: ${algorithm} already used scenario "${scenario}"`);
    }
    scenarios.add(pair);
    const eligible = nextUse.get(group);
    if (eligible && date < eligible) {
      throw new Error(`${source}: ${algorithm} on ${date} is on cooldown until ${eligible}`);
    }
    const next = new Date(Date.parse(date) + (featured ? 180 : 90) * dayMs);
    nextUse.set(group, next.toISOString().slice(0, 10));
  }

  function matchPost({date, title, algorithm, featured}, file) {
    const row = rowKey(date, title, algorithm, file);
    if (!published.has(row)) throw new Error(`${file}: missing Published entry for ${row}`);
    if (published.get(row) !== featured) throw new Error(`${file}: coverage type disagrees with featured`);
    return row;
  }

  return {
    matchPost,
    groupFor: (algorithm) => names.root(key(algorithm, "algorithm")),
  };
}
