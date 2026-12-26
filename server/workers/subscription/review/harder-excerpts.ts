// Fixed synthetic inputs. Only the tests execute these excerpts.
export const harderExcerpts = {
    H01: [
        "Process a string of 0 to 7 characters from abc-. Start with an empty two-key cache. Each letter writes that key as most recent, evicting the least recent if over capacity. A dash removes a if present. Return the resident keys joined in alphabetical order.",
        `function run(ops) {
  const live = new Map(), queue = [];
  for (const key of ops) {
    if (key === '-') { live.delete('a'); continue; }
    const rev = (live.get(key) ?? 0) + 1;
    live.set(key, rev);
    queue.push([key, rev]);
    while (live.size > 2) {
      const [k, r] = queue.shift();
      if (live.get(k) === r) live.delete(k);
    }
  }
  return [...live.keys()].sort().join('');
}`,
        "The returned keys can be wrong on a string without a dash.", "The returned keys can be wrong on a string with a dash.",
    ],
    H02: [
        "Return the maximum total value of jobs with pairwise disjoint half-open intervals [start,end). Jobs is a dense array of 0 to 4 integer triples [start,end,value] in any order, duplicates allowed. 0 <= start < end <= 3 and value is 1 or 2.",
        `function run(jobs) {
  const a = [...jobs].sort((x, y) => x[1] - y[1]), best = [0];
  a.forEach(([s, , v], i) => {
    let lo = 0, hi = i;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (a[m][1] <= s) lo = m + 1;
      else hi = m;
    }
    best.push(Math.max(best[i], best[lo] + v));
  });
  return best.at(-1);
}`,
        "With equal end times the result can exceed the optimum.", "With touching jobs the result can fall short of the optimum.",
    ],
    H03: [
        "Count non-overlapping aba matches, greedily from the left, in the concatenation of exactly three chunks. Each chunk is a string of 0 to 4 characters from ab.",
        `function run(chunks) {
  let tail = '', count = 0;
  for (const chunk of chunks) {
    const data = tail + chunk;
    let i = 0;
    while ((i = data.indexOf('aba', i)) !== -1) {
      count++;
      i += 3;
    }
    tail = data.slice(-2);
  }
  return count;
}`,
        "Splitting the data can make the count too high.", "Splitting the data can make the count too low.",
    ],
    H04: [
        "Return the final pair of counters, initially [0,0]. A string of 0 to 8 commands uses a and b to increment the first and second counter respectively. ( opens a savepoint, ) commits the innermost one, ! restores and closes the innermost one. Opens and closes are balanced and properly nested. An outer restore includes committed inner writes.",
        `function run(ops) {
  const v = [0, 0], stack = [new Map()];
  for (const op of ops) {
    if (op === '(') stack.push(new Map());
    else if (op === ')' || op === '!') {
      for (const [k, old] of stack.pop()) {
        if (op === '!') v[k] = old;
        else stack.at(-1).set(k, old);
      }
    } else {
      const k = Number(op === 'b'), log = stack.at(-1);
      if (!log.has(k)) log.set(k, v[k]);
      v[k]++;
    }
  }
  return v;
}`,
        "The final sum of the two counters can be too low after a restore.", "The final sum of the two counters can be too high after a restore.",
    ],
    H05: [
        "Return the largest area of an axis-aligned rectangle under a histogram of unit-width bars, or zero if empty. Input is a dense array of 0 to 7 heights, each an integer from 0 to 3.",
        `function run(h) {
  const stack = [-1];
  let area = 0;
  for (let i = 0; i <= h.length; i++) {
    while (stack.length > 1 && h[stack.at(-1)] >= (h[i] ?? 0)) {
      const j = stack.pop();
      area = Math.max(area, h[j] * (i - stack.at(-1) - 1));
    }
    stack.push(i);
  }
  return area;
}`,
        "Replacing a bar of equal height can underestimate the area.", "Popping a zero can allow an overestimate across a gap.",
    ],
    H06: [
        "Use standard JavaScript native promises and a FIFO microtask queue, with no other activity. On a single call without arguments, the promise must resolve to \"ab|cd\" (two batches, in order).",
        `async function run() {
  const done = [];
  let open = '';
  function put(x) {
    if (!open) Promise.resolve().then(() => {}).then(() => {
      done.push(open); open = '';
    });
    open += x;
  }
  put('a');
  const p = Promise.resolve().then(() => put('b')).then(() => put('c'));
  const q = Promise.resolve().then(() => Promise.resolve()).then(() => put('d'));
  await Promise.all([p, q]);
  return done.join('|');
}`,
        "The result is \"ab|c|d\".", "The result is \"abc|d\".",
    ],
    H07: [
        "Return the number of contiguous slices of length 2 through 4 whose sum is zero. Input is a dense array of 0 to 9 integers from -1 to 1.",
        `function run(xs) {
  const p = [0], counts = new Map();
  let total = 0;
  const change = (v, d) => counts.set(v, (counts.get(v) ?? 0) + d);
  for (let end = 1; end <= xs.length; end++) {
    p.push(p.at(-1) + xs[end - 1]);
    if (end >= 2) change(p[end - 2], 1);
    if (end >= 5) change(p[end - 5], -1);
    total += counts.get(p[end]) ?? 0;
  }
  return total;
}`,
        "Repeated prefix sums can make the count too low.", "A zero-sum slice of length five can make the count too high.",
    ],
    H08: [
        "Return the number of edges whose individual removal increases the number of connected components. Use an undirected graph on vertices 0,1,2,3. Input is a dense array of 0 to 5 integer pairs [u,v] with 0 <= u < v <= 3 in any order, including parallel edges.",
        `function run(edges) {
  const adj = [[], [], [], []], seen = [], low = [];
  edges.forEach(([a,b], i) => { adj[a].push([b,i]); adj[b].push([a,i]); });
  let time = 0, count = 0;
  function visit(x, via) {
    seen[x] = low[x] = ++time;
    for (const [y,i] of adj[x]) {
      if (i === via) continue;
      if (!seen[y]) {
        visit(y, i);
        if (low[y] > seen[x]) count++;
        low[x] = Math.min(low[x], low[y]);
      } else low[x] = Math.min(low[x], seen[y]);
    }
  }
  for (let i = 0; i < 4; i++) if (!seen[i]) visit(i, -1);
  return count;
}`,
        "With parallel edges the count can be too high.", "A graph containing a cycle can yield too low a count.",
    ],
    H09: [
        "Copy n consecutive bytes from src to dst in the same five-byte circular buffer. Read all source values as they were on entry. Return the updated bytes in index order. Input b is a Uint8Array of length 5 with values 0 or 1. Integer indices src,dst are 0 through 4. Integer n is 1 through 5-src. Only the destination may wrap.",
        `function run(b, src, dst, n) {
  const data = b.subarray(src, src + n);
  const head = Math.min(n, b.length - dst);
  b.set(data.subarray(0, head), dst);
  b.set(data.subarray(head), 0);
  return Array.from(b);
}`,
        "With dst greater than src, an overlapping copy can change a byte incorrectly.", "With dst less than src, an overlapping copy can change a byte incorrectly.",
    ],
    H10: [
        "Use undirected edges on vertices 0,1,2,3. Each edge is an ordered pair of distinct vertices in either order. base is a dense array of 0 to 2 permanent edges, possibly repeated. Add one temporary edge t, visit vertex x, then undo t. Return whether x and y are connected by permanent edges. x,y are any vertices.",
        `function run(base, t, x, y) {
  const p = [0,1,2,3], size = [1,1,1,1];
  const root = a => p[a] === a ? a : (p[a] = root(p[a]));
  function link([a,b]) {
    a = root(a); b = root(b);
    if (a === b) return () => {};
    if (size[a] < size[b]) [a,b] = [b,a];
    p[b] = a; size[a] += size[b];
    return () => { size[a] -= size[b]; p[b] = b; };
  }
  base.forEach(link);
  const undo = link(t);
  root(x); undo();
  return root(x) === root(y);
}`,
        "With just one permanent edge the result can be wrong.", "With two permanent edges the result can be wrong.",
    ],
} as const;
