import { createRequire } from 'node:module';
import { test, expect } from 'vitest';

const { mergeGh } = createRequire(import.meta.url)('../../../scripts/wiki/lib/merge-reads.cjs');
const env = { GH_TOKEN: 'bot', WIKI_READ_TOKEN: 'repository' };

test('discovery retries temporary failures on the repository quota', () => {
    const pauses: number[] = [];
    const gh = mergeGh({ env, random: () => 0.5, pause: (ms: number) => pauses.push(ms),
        execute(_args: string[], child: NodeJS.ProcessEnv) {
            expect(child.GH_TOKEN).toBe('repository');
            expect(child.WIKI_READ_TOKEN).toBeUndefined();
            if (pauses.length < 2) throw new Error('HTTP 503');
            return 'ok';
        },
    });
    expect(gh('api', '--paginate', '--slurp', 'repos/org/project/pulls')).toBe('ok');
    expect(pauses).toEqual([1500, 2500]);
});

test('bot operations and throttled reads stop immediately, outages stop after three reads', () => {
    for (const [args, message, token, count] of [
        [['api', 'user'], 'HTTP 503', 'bot', 1],
        [['api', 'repos/a/b/dispatches', '--method', 'POST'], 'HTTP 503', 'bot', 1],
        [['api', 'repos/a/b/comments/1', '--method', 'PATCH'], 'HTTP 503', 'bot', 1],
        [['pr', 'merge', '1'], 'HTTP 503', 'bot', 1],
        [['api', 'repos/a/b'], 'HTTP 403', 'repository', 1],
        [['api', 'repos/a/b'], 'HTTP 429', 'repository', 1],
        [['api', 'repos/a/b'], 'HTTP 503 Retry-After: 30', 'repository', 1],
        [['api', 'repos/a/b', '--jq', '.default_branch'], 'HTTP 502', 'repository', 3],
    ] as const) {
        let calls = 0;
        const gh = mergeGh({ env, pause() {}, execute(_args: string[], child: NodeJS.ProcessEnv) {
            calls++;
            expect(child.GH_TOKEN).toBe(token);
            throw new Error(message);
        } });
        expect(() => gh(...args)).toThrow(message);
        expect(calls).toBe(count);
    }
});
