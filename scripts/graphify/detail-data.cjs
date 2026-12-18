'use strict';

// Embedded in the standalone page. Parse each cell separately so mutable style
// objects belong to one record even when they share a dictionary entry.
function unpack(cells, rows) {
  return rows.map(([shape, ...values]) => {
    const keys = JSON.parse(cells[shape]);
    return Object.fromEntries(keys.map((key, i) => [key, JSON.parse(cells[values[i]])]));
  });
}

// Graphify repeats long endpoint IDs, keys, labels and styles across the export.
// Index complete JSON values, including each record's ordered list of keys.
function detailData(records) {
  const index = new Map();
  function intern(value) {
    const json = JSON.stringify(value);
    if (!index.has(json)) index.set(json, index.size);
    return index.get(json);
  }
  const rows = records.map(record => [intern(Object.keys(record)), ...Object.values(record).map(intern)]);
  const cells = JSON.stringify([...index.keys()]).replaceAll('<', '\\u003c');
  return `(${unpack.toString()})(${cells},${JSON.stringify(rows)})`;
}

module.exports = { detailData };
