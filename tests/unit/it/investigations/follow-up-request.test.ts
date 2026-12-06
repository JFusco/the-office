import { expect, test } from 'vitest';
import { investigationCandidates } from '../../../../server/it/investigations/candidates';
import { investigationFollowUpRequest } from '../../../../server/it/investigations/follow-up-request';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { nextHandoffId } from '../../../../server/knowledge/handoff-admission';
import { investigationFixture } from './fixture';

const stopped = { id: 'original', requestId: 'original-request', stage: 'github-implement', status: 'failed', failure: { category: 'other', dispatched: true, detail: 'codex exited 1: stream disconnected' } };
const followUpRun = (id: string, requestId: string) => ({ id, requestId, stage: 'conversation-readback', status: 'failed', ticket: '', failure: { category: 'other', dispatched: true, detail: 'codex exited 1: Invalid schema for response_format' } });

test('one stopped run opens one investigation; its failed follow-ups open none, however many times they fail', () => {
    const f = investigationFixture(); try {
        f.store.state.slackDeliveries = [];
        f.store.state.workLog = [{ ...f.worker, ...stopped } as any];
        syncInvestigations(f.store);
        const [entry] = f.store.state.it!.investigations!;
        expect(f.store.state.it!.investigations).toHaveLength(1);
        expect(entry.source).toMatchObject({ kind: 'worker', id: 'original' });
        for (let send = 1; send <= 5; send++) {
            f.store.state.workLog!.push({ ...f.worker, ...followUpRun(`follow-up-${send}`, `harper-followup:investigation:${entry.id}:send-${send}`) } as any);
            f.advance(60000); syncInvestigations(f.store);
        }
        expect(f.store.state.it!.investigations!.map(item => item.id)).toEqual([entry.id]);
        expect(investigationCandidates('brain', f.store.state).map(source => source.id)).toEqual(['original']);
        // The follow-up's own failure stays on its record.
        expect(f.store.state.workLog!.filter(work => work.stage === 'conversation-readback').every(work => work.status === 'failed')).toBe(true);
    } finally { f.close(); }
});

test('legacy digest ids and positively bound follow-ups about an investigation are excluded; other Harper follow-ups are not', () => {
    const f = investigationFixture(); try {
        f.store.state.slackDeliveries = [];
        f.store.state.knowledge = { followups: [{ id: 'investigation:inv', source: { kind: 'investigation', id: 'inv' }, handoffId: 'bound-current', handoffIds: ['bound-earlier'] }, { id: 'job:job-1', source: { kind: 'job', id: 'job-1' }, handoffId: 'bound-job' }] } as any;
        f.store.state.workLog = [
            followUpRun('legacy', 'harper-followup:investigation:investigation:brain:worker:x:other:566ec721'),
            followUpRun('current', 'bound-current'), followUpRun('earlier', 'bound-earlier'),
            followUpRun('job', 'bound-job'), followUpRun('job-prefixed', 'harper-followup:job:job-1:send-1'),
        ].map(work => ({ ...f.worker, ...work }) as any);
        expect(investigationCandidates('brain', f.store.state).map(source => source.id)).toEqual(['job', 'job-prefixed']);
        expect(investigationFollowUpRequest(f.store.state, '')).toBe(false);
        expect(investigationFollowUpRequest(f.store.state, undefined)).toBe(false);
    } finally { f.close(); }
});

test('the id Harper mints for a follow-up about an investigation is recognised, and one about a job is not', () => {
    const minted = (id: string) => nextHandoffId({ id, handoffIds: [] } as never, []);
    expect(investigationFollowUpRequest({}, minted('investigation:investigation:brain:worker:x:other'))).toBe(true);
    expect(investigationFollowUpRequest({}, minted('job:job-1'))).toBe(false);
});
