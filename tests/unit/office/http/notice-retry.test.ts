import { expect, test } from 'vitest';
import { commandRoute } from '../../../../server/office/http/commands';
import { configureNotices, queueMergeNotice } from '../../../../server/conversations/notifications';
import { projectStore } from '../../incidents/incident-fixture';

test('a retry can select one blocked DM by project, ticket and notice ID', async () => {
    const store = projectStore('cec');
    try {
        configureNotices(store, { enabled: true, recipients: 'both', workspace: 'Fixture', mappings: '' });
        const key = 'CEC-999';
        queueMergeNotice(store, { key, prUrl: 'https://example.invalid/pr/1', mergeCommit: 'a'.repeat(40),
            mergedAt: '2099-01-01T00:00:00Z', summary: 'Merged.', assignees: [{ id: 'writer' }], reporter: { id: 'reporter' } });
        const entries = store.state.coordination!.notices!.entries;
        expect(entries).toHaveLength(2);
        for (const n of entries) {
            n.status = 'blocked';
            (store.state.workLog ??= []).push({ requestId: n.id, stage: 'slack-recipient', status: 'completed' } as any);
        }
        const url = new URL('http://127.0.0.1:4318/api/commands?project=cec');
        const retry = (noticeId?: unknown) => commandRoute(new Request(url, {
            method: 'POST', body: JSON.stringify({ action: 'retry-notice-recipient', key, noticeId }),
        }), url, { store, project: 'cec' } as never);
        await expect(retry()).rejects.toThrow('Multiple blocked');
        expect((await retry(entries[1].id))?.status).toBe(202);
        expect(entries.map(n => n.status)).toEqual(['blocked', 'queued']);
        for (const stale of [entries[1].id, '', null, 'unknown']) {
            await expect(retry(stale)).rejects.toThrow();
            expect(entries[0].status).toBe('blocked');
        }
        expect((await retry(entries[0].id))?.status).toBe(202);
        expect(entries.map(n => n.status)).toEqual(['queued', 'queued']);
    } finally { store.close(); }
});
