import { expect, test } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { LEGACY_JIRA_CONNECTION } from '../../../server/office/config';
import { projectById } from '../../../server/office/projects';
import { preflightPRs, withAzurePreflightPRs } from '../../../server/jira-azure/preflight-pr-read';
import { knowledgeStore } from '../knowledge/knowledge-fixture';
const pr = (id = 1, commit = 'a'.repeat(40)) => ({ pullRequestId: id, status: 'active', repository: { id: LEGACY_JIRA_CONNECTION.repositoryId, name: LEGACY_JIRA_CONNECTION.repository },
    title: 'CEC-900 fixture', isDraft: true, sourceRefName: 'refs/heads/codex/cec-900', targetRefName: 'refs/heads/staging', lastMergeSourceCommit: { commitId: commit }, description: 'Fixture evidence' });
test('native reader keeps active PRs beyond recent history and proves complete pagination', async () => {
    const calls: string[][] = [];
    const rows = await preflightPRs(projectById('cec'), async args => {
        calls.push(args);
        if (args[2] === 'show') return pr(Number(args[4]));
        if (args.includes('all')) return [{ ...pr(900), status: 'completed' }];
        return args.at(-1) === '0' ? Array.from({ length: 100 }, (_, i) => pr(i + 1)) : [pr(101)];
    });
    expect(rows).toHaveLength(101);
    expect(rows.at(-1)?.id).toBe(101);
    expect(calls.filter(args => args[2] === 'list').at(-1)).toContain('100');
    expect(calls.filter(args => args[2] === 'show')).toHaveLength(101);
});
test.each([
    { repository: { id: 'foreign', name: LEGACY_JIRA_CONNECTION.repository } },
    { repository: { id: LEGACY_JIRA_CONNECTION.repositoryId, name: 'foreign' } },
    { lastMergeSourceCommit: { commitId: '' } },
    { sourceRefName: '' },
    { description: { unexpected: true } },
])('missing or changed provider identity cannot establish PR absence: %j', async patch => {
    await expect(preflightPRs(projectById('cec'), async args => args.includes('all') ? [] : [{ ...pr(), ...patch }])).rejects.toThrow('incomplete');
});
test.each([null, undefined, ''])('a legitimately empty PR description remains readable (%s)', async description => {
    const rows = await preflightPRs(projectById('cec'), async args => args[2] === 'show' ? { ...pr(), description } : args.includes('all') ? [] : [{ ...pr(), description }]);
    expect(rows[0].description).toBe('');
});
test('read-only model receives bound native evidence, and successful assessment is fenced by another complete read', async () => {
    const f = knowledgeStore('cec'); let reads = 0, models = 0;
    try {
        const result = await withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read this issue', async task => {
            models++;
            expect(task).toContain('Do not run Azure CLI in this read-only worker');
            expect(task).toContain('"completeActivePRCoverage":true');
            expect(task).toContain('Current session visibility');
            return { blocker: '', existingPrId: 1 };
        }, async args => { reads++; return args[2] === 'show' ? pr() : args.includes('all') ? [] : [pr()]; });
        expect(result.existingPrId).toBe(1); expect(models).toBe(1); expect(reads).toBe(6);
        const dir = resolve(f.store.dataRoot, 'preflight-reads', readdirSync(resolve(f.store.dataRoot, 'preflight-reads'))[0]);
        expect(JSON.parse(readFileSync(resolve(dir, 'before.json'), 'utf8')).repositoryId).toBe(LEGACY_JIRA_CONNECTION.repositoryId);
        expect(JSON.parse(readFileSync(resolve(dir, 'after.json'), 'utf8')).prs[0].commit).toBe('a'.repeat(40));
    } finally { f.close(); }
});
test('changed PR head after the model blocks admission and retains both observations', async () => {
    const f = knowledgeStore('cec'); let calls = 0;
    try {
        await expect(withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read', async () => ({ blocker: '' }), async args => {
            calls++; const row=pr(1, (calls <= 3 ? 'a' : 'b').repeat(40));return args[2] === 'show' ? row : args.includes('all') ? [] : [row];
        })).rejects.toThrow('changed during readback');
        const dir = resolve(f.store.dataRoot, 'preflight-reads', readdirSync(resolve(f.store.dataRoot, 'preflight-reads'))[0]);
        expect(readdirSync(dir).sort()).toEqual(['after.json', 'before.json', 'intent.json']);
    } finally { f.close(); }
});
test('full description changes after the model block admission even when the PR head stays unchanged', async () => {
    const f = knowledgeStore('cec'); let details = 0;
    try {
        await expect(withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read', async task => {
            expect(task).toContain('CEC-900 appears beyond the abbreviated list body');
            return { blocker: '' };
        }, async args => args[2] === 'show' ? { ...pr(), description: ++details === 1 ? 'x'.repeat(400)+'CEC-900 appears beyond the abbreviated list body' : 'Changed body' } : args.includes('all') ? [] : [pr()])).rejects.toThrow('changed during readback');
    } finally { f.close(); }
});
test('an unrelated pull request that opens or closes during the read-back does not stop it, and is recorded', async () => {
    const f = knowledgeStore('cec'); let lists = 0;
    const other = { ...pr(2), title: 'docs(help): explain a parked step', sourceRefName: 'refs/heads/docs/parked-step', description: 'Help text only.' };
    try {
        // The first inventory holds this ticket's pull request and an unrelated one; the second, taken after the model, only the ticket's.
        const result = await withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read', async () => ({ blocker: '', existingPrId: 1 }),
            async args => args[2] === 'show' ? (args.includes('2') ? other : pr()) : args.includes('all') ? [] : ++lists === 1 ? [pr(), other] : [pr()]);
        expect(result.existingPrId).toBe(1);
        const events = (f.store.db.prepare('SELECT body FROM events ORDER BY id').all() as { body: string }[]).map(row => JSON.parse(row.body));
        expect(events.filter(event => event.kind === 'preflight-prs-changed').map(event => event.message)).toEqual(['CEC-900: pull request #2 changed while the ticket was being read and does not concern it; dispatch continues.']);
    } finally { f.close(); }
});
test('an assignment review continues past several unrelated changes and names each', async () => {
    const f = knowledgeStore('cec'); let lists = 0;
    const other = (id: number) => ({ ...pr(id), title: `chore: unrelated ${id}`, sourceRefName: `refs/heads/chore/unrelated-${id}`, description: '' });
    try {
        await withAzurePreflightPRs(f.store, 'assignment-review', 'CEC-900', 'Review', async () => ({ outcome: 'ready' }),
            async args => args[2] === 'show' ? (args.includes('2') ? other(2) : args.includes('3') ? other(3) : pr()) : args.includes('all') ? [] : ++lists === 1 ? [pr(), other(2)] : [pr(), other(3)]);
        const events = (f.store.db.prepare('SELECT body FROM events ORDER BY id').all() as { body: string }[]).map(row => JSON.parse(row.body));
        expect(events.filter(event => event.kind === 'preflight-prs-changed').map(event => event.message)).toEqual(['CEC-900: pull requests #2, #3 changed while the ticket was being read and do not concern it; dispatch continues.']);
    } finally { f.close(); }
});
test('a missing full PR read stops before any model attempt', async () => {
    const f = knowledgeStore('cec'); let models = 0;
    try {
        await expect(withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read', async () => { models++; return {}; }, async args => {
            if(args[2] === 'show') throw new Error('PR detail unavailable');
            return args.includes('all') ? [] : [pr()];
        })).rejects.toThrow('PR detail unavailable');
        expect(models).toBe(0);
    } finally { f.close(); }
});
test('unknown session ownership remains blocked, with no extra model or provider retry', async () => {
    const f = knowledgeStore('cec'); let calls = 0;
    try {
        const result = await withAzurePreflightPRs(f.store, 'assignment-review', 'CEC-900', 'Read', async () => ({ outcome: 'blocked', ownershipChecked: false }), async () => { calls++; return []; });
        expect(result).toEqual({ outcome: 'blocked', ownershipChecked: false }); expect(calls).toBe(2);
    } finally { f.close(); }
});
test('native provider denial stops before spending a model attempt', async () => {
    const f = knowledgeStore('cec'); let models = 0;
    try {
        await expect(withAzurePreflightPRs(f.store, 'readback', 'CEC-900', 'Read', async () => { models++; return {}; }, async () => { throw new Error('Provider denied'); })).rejects.toThrow('Provider denied');
        expect(models).toBe(0);
    } finally { f.close(); }
});
test('other projects and non-preflight stages keep their existing worker path', async () => {
    const f = knowledgeStore('brain');
    try {
        expect(await withAzurePreflightPRs(f.store, 'readback', 'GH-900', 'Original', async task => task, async () => { throw new Error('Wrong provider'); })).toBe('Original');
    } finally { f.close(); }
});
