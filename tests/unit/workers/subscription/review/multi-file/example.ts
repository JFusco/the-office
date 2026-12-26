import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect } from 'vitest';
import { grade } from '../../../../../../server/workers/subscription/review/grade';
import { reviews } from '../../../../../../server/workers/subscription/review/multi-file/reviews';

// Only reviewed, checked-in modules. Each example has its own module graph.
// All imports are eager. Remove the files once Node has linked the entry point.
export function example<T>(id: keyof typeof reviews) {
    const dir = mkdtempSync(join(tmpdir(), 'review-modules-'));
    try {
        const sources = Object.entries(reviews[id].files);
        for (const [name, source] of sources) {
            if (!/^[a-z]+\.cjs$/.test(name)) throw Error('Unexpected module');
            writeFileSync(join(dir, name), source, { flag: 'wx', mode: 0o600 });
        }
        const load = createRequire(join(dir, 'entry.cjs'));
        const run: T = load('./' + sources[0][0]);
        const modules = new Map<string, unknown>();
        for (const [name] of sources) {
            const path = load.resolve('./' + name);
            if (!load.cache[path]?.loaded) throw Error('Unused module ' + name);
            modules.set(name, load.cache[path]!.exports);
            delete load.cache[path];
        }
        const found = new Set<'A' | 'B'>();
        const verify = (answer: 'A' | 'B' | 'OK') => {
            expect([...found]).toEqual(answer === 'OK' ? [] : [answer]);
            expect(grade(id, answer)).toBe('correct');
        };
        return { run, found, verify, modules };
    } finally { rmSync(dir, { recursive: true, force: true }); }
}

export function* sequences(alphabet: string, limit: number, prefix = ''): Generator<string> {
    yield prefix;
    if (limit) for (const letter of alphabet) yield* sequences(alphabet, limit - 1, prefix + letter);
}
