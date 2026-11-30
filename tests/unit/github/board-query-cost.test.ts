import { expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { projectById } from '../../../server/office/projects';
import { Store } from '../../../server/store/store';
import { CallLedger } from '../../../server/github/call-ledger';
import { withGitHubSource } from '../../../server/github/call-scope';
import { GitHubMonitor } from '../../../server/github/github';
import { meteredRunner } from '../../../server/github/metered-runner';
import { RateLimitSamples } from '../../../server/github/rate-limit-samples';

function projectPage(endCursor?: string) {
    return {
        title: 'Board', url: 'https://github.com/users/example/projects/1',
        fields: { nodes: [{ name: 'Status', options: [{ name: 'Ready' }] }], pageInfo: { hasNextPage: false } },
        items: { nodes: [], pageInfo: { hasNextPage: !!endCursor, endCursor } },
    };
}

async function readBoard(answers: object[]) {
    const root = mkdtempSync(join(tmpdir(), 'office-board-cost-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        const ledger = new CallLedger();
        const quota = new RateLimitSamples(async () => { throw new Error('Unexpected quota probe'); });
        const calls: string[][] = [];
        const run = meteredRunner(async (_program, args) => {
            calls.push(args);
            const answer = answers[calls.length - 1];
            if (!answer) throw new Error('Unexpected board page');
            return JSON.stringify(answer);
        }, ledger, quota);
        const monitor = new GitHubMonitor(store, run);
        const board = await withGitHubSource('assignments', () => monitor.board(), { project: store.project.id });
        for (const args of calls) {
            expect(args.find(arg => arg.startsWith('query='))).toMatch(/\)\s*\{\s*rateLimit\s*\{\s*cost\s*\}\s*user\s*\(/);
        }
        expect(quota.report().windows).toEqual([]);
        expect(ledger.report().projects).toMatchObject([{ project: store.project.id, sources: [{ source: 'assignments' }] }]);
        return { board, calls, counts: ledger.report().projects[0].sources[0].families[0] };
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
}

test('records the reported points on each project board page', async () => {
    const { board, calls, counts } = await readBoard([
        { data: { rateLimit: { cost: 2 }, user: { projectV2: projectPage('next') } } },
        { data: { rateLimit: { cost: 3 }, user: { projectV2: projectPage() } } },
    ]);
    expect(board).toMatchObject({ title: 'Board', error: '', lanes: ['Ready'] });
    expect(calls[1]).toContain('after=next');
    expect(counts).toMatchObject({ family: 'graphql', invocations: 2, pages: 2, points: 5, unknownCost: 0 });
});

test('retains both the reported cost and a GraphQL error', async () => {
    const { board, counts } = await readBoard([
        { data: { rateLimit: { cost: 2 }, user: null }, errors: [{ message: 'Board unavailable' }] },
    ]);
    expect(board?.error).toContain('Board unavailable');
    expect(counts).toMatchObject({ pages: 0, failures: 1, points: 2, unknownCost: 0 });
});

test.each([undefined, { cost: '3' }])('an unusable cost leaves the board readable and the cost unknown', async rateLimit => {
    const { board, counts } = await readBoard([{ data: { rateLimit, user: { projectV2: projectPage() } } }]);
    expect(board?.error).toBe('');
    expect(counts).toMatchObject({ pages: 1, points: 0, unknownCost: 1 });
});
