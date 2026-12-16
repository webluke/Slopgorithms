const tables = {
  Published: ["Date", "Title", "Algorithm", "Aliases"],
  Retired: ["Algorithm", "Aliases", "Reason"],
};

function key(value, source) {
  const normalized = typeof value === "string" &&
    value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}+#]/gu, "");
  if (!normalized || /[|\r\n]/.test(value)) throw new Error(`${source}: invalid name`);
  return normalized;
}

function reserve(index, value, source) {
  const id = key(value, source);
  if (index.has(id)) {
    throw new Error(`${source}: "${value}" already reserved by ${index.get(id)}`);
  }
  index.set(id, source);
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
  const names = new Map();
  const published = new Set();
  const seen = new Set();
  const lines = history.split(/\r?\n/).map(line => line.trim());
  let section;
  let tableLine = 0;

  for (const [i, line] of lines.entries()) {
    if (!line) continue;
    const source = `content/covered.md:${i + 1}`;
    if (line.startsWith("## ")) {
      section = line.slice(3);
      if (!Object.hasOwn(tables, section) || seen.has(section)) {
        throw new Error(`${source}: unexpected section "${section}"`);
      }
      tableLine = 0;
      continue;
    }
    if (!section && !line.startsWith("|")) continue;
    const columns = tables[section];
    const cells = line.slice(1, -1).split("|").map(cell => cell.trim());
    if (!columns || !line.startsWith("|") || !line.endsWith("|") ||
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
    const [algorithm, aliases] = section === "Published" ? cells.slice(2) : cells;
    const owner = `${source} (${section}, ${algorithm})`;
    reserve(names, algorithm, owner);
    if (aliases) {
      for (const alias of aliases.split(",")) reserve(names, alias.trim(), owner);
    }
    if (section === "Published") {
      const [date, title] = cells;
      reserve(titles, title, owner);
      published.add(rowKey(date, title, algorithm, source));
    } else if (!cells[2]) {
      throw new Error(`${source}: missing retirement reason`);
    }
  }
  for (const section of Object.keys(tables)) {
    if (!seen.has(section)) throw new Error(`Missing ${section} section in content/covered.md`);
  }

  return ({date, title, algorithm}, file) => {
    const row = rowKey(date, title, algorithm, file);
    if (published.has(row)) return row;
    const owner = names.get(key(algorithm, file)) ?? titles.get(key(title, file));
    if (owner) throw new Error(`${file}: title or algorithm conflicts with ${owner}`);
    throw new Error(`${file}: missing entry in content/covered.md for ${row}`);
  };
}
