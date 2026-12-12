import { test, expect } from 'vitest';
import { GitHubIssuePublisher } from '../../../server/github/issue-publication';
import type { EffectIntent } from '../../../src/shared';
import { knowledgeStore } from '../knowledge/knowledge-fixture';
test('duplicate coverage includes paginated open issues and repair PRs and rejects an incomplete envelope', async () => {
    const f = knowledgeStore();
    try {
        let response = JSON.stringify([[{ number: 1, title: 'one', body: 'cause', html_url: 'https://example.com/1' }], [{ number: 2, title: 'two', body: '', html_url: 'https://example.com/2', pull_request: {} }]]);
        const provider = new GitHubIssuePublisher(f.store, { id: 'fix', marker: () => 'office-improvement-fix' }, async (_cmd, args) => { expect(args).toContain('--paginate'); return response; });
        expect(await provider.openItems()).toEqual([{ key: 'GH-1', text: 'one\ncause', url: 'https://example.com/1' }, { key: 'GH-2', text: 'two\n', url: 'https://example.com/2' }]);
        response = '[]'; await expect(provider.openItems()).rejects.toThrow('Incomplete');
        response = '[[{"number":3,"title":"title","html_url":""}]]'; await expect(provider.openItems()).rejects.toThrow('Incomplete');
        response = '{}'; await expect(provider.openItems()).rejects.toThrow('Incomplete');
        const other = { number: 3, title: 'Other', html_url: 'https://example.com/3' };
        for (const row of [other, { ...other, body: 7 }]) {
            response = JSON.stringify([[row]]);
            await expect(provider.openItems()).rejects.toThrow('Incomplete');
        }
        response = JSON.stringify([[{ ...other, body: null }]]);
        expect(await provider.openItems()).toEqual([{ key: 'GH-3', text: 'Other\n', url: other.html_url }]);
    } finally { f.close(); }
});

test('improvement marker read-back requires bodies for every inventory row and verifies saved content', async () => {
    const { store, close } = knowledgeStore();
    try {
        const marker = 'office-improvement-fix';
        const payload = { title: 'Improve marker validation', body: marker + '\nVerify the exact marker', labels: [], assignees: [] };
        const marked = { ...payload, number: 1, html_url: 'https://github.com/' + store.project.repository + '/issues/1',
            state: 'open', user: { login: 'JFusco' } };
        const other = { number: 2, title: 'Other', html_url: 'https://github.com/' + store.project.repository + '/issues/2' };
        let otherRow: typeof other & { body?: string | null } = other;
        let directReads = 0;
        const provider = new GitHubIssuePublisher(store, { id: 'fix', marker: () => marker }, async (_cmd, args, options) => {
            expect(options?.readOnly).toBe(true);
            if (args.includes('--paginate')) return JSON.stringify([[marked], [otherRow]]);
            expect(args[1]).toBe('repos/' + store.project.repository + '/issues/1');
            directReads++;
            return JSON.stringify(marked);
        });
        const now = store.clock.now().toISOString();
        const intent: EffectIntent = {
            id: 'improvement:fix:create', work: { projectId: store.project.id, kind: 'issue', id: 'fix' }, attemptId: 'fix',
            operation: 'improvement-create', target: store.project.repository, authorization: 'harper-improvement-queue-v1',
            payload: { operation: { id: 'create', kind: 'create', payload, expected: {} }, key: '', marker },
            expectedState: {}, status: 'uncertain', createdAt: now, dispatchedAt: now, verifiedAt: '',
            receipt: null, error: 'Lost response', elapsedMs: null,
        };
        expect(await provider.readBack(intent)).toMatchObject({ verified: false });
        expect(directReads).toBe(0);
        otherRow = { ...other, body: null };
        expect(await provider.readBack(intent)).toMatchObject({ verified: true, receipt: { key: 'GH-1', url: marked.html_url } });
        expect(directReads).toBeGreaterThan(0);
    } finally { close(); }
});
