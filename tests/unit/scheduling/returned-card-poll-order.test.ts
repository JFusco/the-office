import { afterEach, expect, test, vi } from 'vitest';
import { githubTriageFixture } from '../../fixtures/github-assignment-poll';
import { cleanupFakes } from '../delivery/support/fake-github';
import type { TicketJob } from '../../../src/shared';

const failing = vi.hoisted(() => ({ step: '' }));
const burst = (step: string) => { if (failing.step === step) throw new Error('HTTP 499: gh read timed out'); };
// Each of these steps makes its own provider calls. Triage is the first to follow the requeue; Backlog retirement was
// the last to run before it. Here the chosen one fails as a GitHub error burst would.
vi.mock('../../../server/triage/github-ready', async original => {
    const actual = await original<typeof import('../../../server/triage/github-ready')>();
    return { ...actual, triageGitHub: async (...args: Parameters<typeof actual.triageGitHub>) => { burst('triage'); return actual.triageGitHub(...args); } };
});
vi.mock('../../../server/delivery/parking/retire-backlogged', async original => {
    const actual = await original<typeof import('../../../server/delivery/parking/retire-backlogged')>();
    return { ...actual, retireBacklogged: async (...args: Parameters<typeof actual.retireBacklogged>) => { burst('Backlog retirement'); return actual.retireBacklogged(...args); } };
});

afterEach(() => { cleanupFakes(); failing.step = ''; });

const STOPPED_AT = '2026-10-31T12:05:00Z', RETURNED_AT = '2026-10-31T12:30:00Z';

/** A triage-admitted job whose candidate review stopped, and whose card a person then put back in In review. */
async function returnedReview() {
    const x = githubTriageFixture({ accessibility: true });
    const bridge = { refresh: async () => {}, forProject: () => ({ ownership: { status: 'clear' } }) } as unknown as typeof x.office.sessionBridge;
    x.office.sessionBridge = bridge;
    await x.office.poll();
    x.moveBacklog();
    x.readyDirect();
    await x.office.poll();
    x.reopen();
    x.office.sessionBridge = bridge;
    await x.office.poll();
    const [job] = x.office.state.jobs!;
    expect(job).toMatchObject({ key: 'GH-101', status: 'queued' });
    Object.assign(job, { stage: 'review', status: 'blocked', detail: 'Provider failed', stop: { kind: 'unclassified', at: STOPPED_AT },
        stoppedCard: { id: 'episode', phase: 'commented' } as TicketJob['stoppedCard'] });
    Object.assign(x.f.state.cards[0], { status: 'review', editedAt: RETURNED_AT });
    return { x, job };
}
const resumed = (x: ReturnType<typeof githubTriageFixture>) => x.office.store.state.events.filter(event => event.kind === 'delivery-resumed');

test.each(['triage', 'Backlog retirement'])('a returned card is requeued in the poll that read the board, even when %s then fails', async step => {
    const { x, job } = await returnedReview();
    const checkedAt = x.office.state.listener.lastCheckedAt;
    expect(checkedAt).toBeTruthy();
    failing.step = step;
    await x.office.poll();
    // The failing step still ends the poll with its error recorded, and the listener keeps its last successful check.
    expect(x.office.state.listener.error).toMatch(/HTTP 499: gh read timed out/);
    expect(x.office.state.listener.lastCheckedAt).toBe(checkedAt);
    expect(job).toMatchObject({ status: 'queued', stage: 'review', stoppedCard: { humanMoved: true } });
    expect(job.detail).toMatch(/^Card returned to In review; /);
    expect(resumed(x)).toHaveLength(1);
    // The next poll succeeds and does not requeue the same placement again.
    failing.step = '';
    job.status = 'blocked';
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(job.status).toBe('blocked');
    expect(resumed(x)).toHaveLength(1);
});

test('a failed board read requeues nothing', async () => {
    const { x, job } = await returnedReview();
    x.office.engine.github.board = (async () => ({ error: 'gh read timed out; saved observations retained' })) as unknown as typeof x.office.engine.github.board;
    await x.office.poll();
    expect(x.office.state.listener.error).toMatch(/gh read timed out/);
    expect(job.status).toBe('blocked');
    expect(job.stoppedCard).not.toHaveProperty('humanMoved');
    expect(resumed(x)).toHaveLength(0);
});
