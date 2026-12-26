export const importer = {
    change: "Stream newline-delimited labels into the importer instead of assembling a whole response. Keep one decoder and pass text chunks to the existing row builder.",
    contract: "run(text, i, j) returns an array of labels. The string consists of 0 to 4 characters from {x, U+00E9, U+1F41D, CR, LF}. The integer byte cuts satisfy 0 <= i <= j <= the UTF-8 byte length. LF separates rows. Remove a single CR immediately before each LF. Keep any other CR, preserve empty rows terminated by LF, and include a nonempty final unterminated row. No normalization. Use Node 24.",
    files: {
        'labels.cjs': `const { chunks } = require('./body.cjs');
const { builder } = require('./builder.cjs');
module.exports = function run(text, i, j) {
  const rows = builder(), decoder = new TextDecoder('utf-8');
  for (const part of chunks(text, i, j)) {
    rows.write(decoder.decode(part, { stream: true }));
  }
  rows.write(decoder.decode());
  return rows.end();
};`,
        'body.cjs': `exports.chunks = (text, i, j) => {
  const b = Buffer.from(text);
  return [b.subarray(0, i), b.subarray(i, j), b.subarray(j)];
};`,
        'builder.cjs': `exports.builder = () => {
  const labels = [];
  let open = '';
  return {
    write(text) {
      const rows = (open + text).split('\\n');
      open = rows.pop();
      for (const row of rows)
        labels.push(row.endsWith('\\r') ? row.slice(0, -1) : row);
    },
    end() { return open ? [...labels, open] : labels; }
  };
};`,
    },
    findings: [
        "A cut inside a non-ASCII character can put a replacement character in a label.",
        "When CR and LF straddle different chunks, a CR belonging to the terminator can leak into the result.",
    ],
} as const;
