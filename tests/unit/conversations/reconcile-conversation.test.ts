import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { reconcileConversation } from '../../../server/conversations/reconcile-conversation';
import { projectById } from '../../../server/office/projects';
import { Store } from '../../../server/store/store';
import type { TeamMessage } from '../../../src/shared';

const NOW = new Date('2026-11-20T12:00:00.000Z');
const stores: Store[] = [], roots: string[] = [];
afterEach(() => { stores.splice(0).forEach(store => store.close()); roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })); });

const message = (over: Partial<TeamMessage>): TeamMessage => ({ id: 'm', requestId: over.id ?? 'm', from: 'human', to: 'pm', ticket: '', actionId: '', body: 'Fixture request', status: 'answered', createdAt: '2026-11-20T09:00:00.000Z', sessionId: '', recheck: false, error: '', recipients: [], receipts: [], ...over } as TeamMessage);

/** A failed human conversation in one project, asked again and answered in another. */
function setup() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-reconcile-')); roots.push(root);
    const [brain, cec] = ['brain', 'cec'].map(id => new Store(':memory:', structuredClone(projectById(id)), resolve(root, id), { now: () => NOW, monotonic: () => 0 }));
    stores.push(brain, cec);
    const original = message({ id: 'old', status: 'failed', body: 'Discuss CEC goals', error: 'Old schema failure' });
    const retry = message({ id: 'retry', body: 'Retry: Discuss CEC goals' });
    const reply = message({ id: 'reply', requestId: 'retry', from: 'pm', to: 'human' as never, body: 'Goals discussed' });
    brain.state.messages.push(original);
    cec.state.messages.push(retry, reply);
    return { brain, cec, original, retry, reply };
}
const input = { id: 'old', replacementProject: 'cec', replacementId: 'retry' };

test('the retry named across projects is recorded, with the substring match and an empty receipt list, and the failure is kept', () => {
    const f = setup();
    reconcileConversation(f.brain, f.cec, input, NOW);
    expect(f.original).toMatchObject({ status: 'failed', error: 'Old schema failure' });
    expect(f.original.resolvedBy).toEqual({ messageId: 'retry', project: 'cec', verifiedAt: NOW.toISOString() });
    expect(f.brain.replay(0).at(-1)?.message).toBe('Earlier failed conversation has a verified completed retry. Original failure retained in history.');
});

test('a retry that is missing, unanswered, about other words, or answered with an uncertain or unverified receipt is refused and nothing is recorded', () => {
    const refusal = 'A matching completed retry and certain reply are required';
    const cases: ((f: ReturnType<typeof setup>) => void)[] = [
        f => { f.retry.status = 'working'; },
        f => { f.retry.body = 'Retry: another subject'; },
        f => { f.reply.status = 'failed'; },
        f => { f.reply.receipts = [{ id: 'r', action: 'comment', target: 'GH-1', verified: true, uncertain: true, detail: '' }]; },
        f => { f.reply.receipts = [{ id: 'r', action: 'comment', target: 'GH-1', verified: false, uncertain: false, detail: '' }]; },
        f => { f.original.status = 'answered'; },
    ];
    for (const change of cases) {
        const f = setup();
        change(f);
        expect(() => reconcileConversation(f.brain, f.cec, input, NOW)).toThrow(refusal);
        expect(f.original.resolvedBy).toBeUndefined();
    }
    const f = setup();
    expect(() => reconcileConversation(f.brain, f.cec, { ...input, replacementId: 'missing' }, NOW)).toThrow(refusal);
    expect(f.original.resolvedBy).toBeUndefined();
});
