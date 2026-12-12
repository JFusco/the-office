import { expect, test } from 'vitest';
import { acceptedMaterial, reviewIdentity } from '../../../server/knowledge/review-material';
import { knowledgeStore, opportunity } from './knowledge-fixture';

test('structured causes and decisions change the review, occurrence text and observation ids do not', () => {
    const { store, close } = knowledgeStore();
    try {
        const subject = { kind: 'job' as const, id: 'run:with:colons' };
        const key = (id: string, result: unknown) => reviewIdentity(store, subject, acceptedMaterial(store, opportunity(id, { subject, stage: 'review' }), result));
        const stop = key('one', { outcome: 'blocked', cause: 'missing-build', summary: 'Cannot see build', at: 'yesterday' });
        expect(key('two', { outcome: 'blocked', cause: 'missing-build', summary: 'Build absent', at: 'today' })).toBe(stop);
        expect(key('three', { outcome: 'blocked', cause: 'permission' })).not.toBe(stop);
        expect(key('four', { outcome: 'passed', commit: 'new' })).toBeUndefined();
        expect(key('five', { outcome: 'blocked', cause: 'missing-build' })).not.toBe(stop);
        expect(key('six', { decision: 'stop' })).not.toBe(key('seven', { decision: 'continue' }));
        const decision = key('eight', { outcome: 'blocked', decision: 'wait', blocker: 'Waiting' });
        expect(key('nine', { outcome: 'blocked', decision: 'wait', blocker: 'Still waiting' })).toBe(decision);
        expect(key('ten', { outcome: 'blocked', decision: 'continue' })).not.toBe(decision);
    } finally { close(); }
});

test('discrete producers review accepted work without relying on an inactivity timer', () => {
    const { store, close } = knowledgeStore();
    try {
        for (const kind of ['investigation', 'orchestration', 'feature', 'message'] as const) {
            const event = opportunity(kind, { subject: { kind, id: 'same' }, phaseBoundary: false });
            expect(acceptedMaterial(store, event, { status: 'accepted' }).kind).toBe('change');
        }
    } finally { close(); }
});

test('a named verified check identifies the result independently of the observation', () => {
    const { store, close } = knowledgeStore();
    try {
        const subject = { kind: 'job' as const, id: 'run' };
        const key = (id: string, check: string, verified: boolean) => reviewIdentity(store, subject,
            acceptedMaterial(store, opportunity(id, { subject, stage: 'validate' }),
                { outcome: 'passed', commit: 'same-head', verified, check, at: id, summary: 'Read ' + id }));
        const lint = key('one', 'lint', true);
        expect(lint).toEqual(expect.any(String));
        expect(key('two', 'integration', true)).not.toBe(lint);
        expect(key('three', 'lint', true)).toBe(lint);
        expect(key('four', 'lint', false)).toBeUndefined();
    } finally { close(); }
});
