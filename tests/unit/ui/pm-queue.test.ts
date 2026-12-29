import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { officeTime } from '../../../src/contracts/office-time';
import { PMQueue } from '../../../src/work/PMQueue';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { deliveryChanges, ticketUpdates } from '../../../src/work/TeamUpdates';
import { TicketTimeline } from '../../../src/work/timeline/TicketTimeline';
import { ticketProgress } from '../../../src/work/timeline/ticket-progress';
import type { OfficeSnapshot } from '../../../src/shared';
import { initialSnapshot } from '../../../server/store/store';
import { coordination } from '../../../server/scheduling/coordination';
import { projectOutbox } from '../../../server/conversations/outbox';
const review = (key: string, status: string, extra = {}) => ({ project: 'brain', projectName: 'Brain', review: { id: key, key, status, summary: `Title ${key}`, queuedAt: '2026-10-28T12:00Z', ...extra } });
const job = (key: string, status: string, extra = {}) => ({ project: 'brain', projectName: 'Brain', job: { id: key, key, status, stage: 'lead-pr', requestedAt: '2026-10-28T12:00Z', detail: 'Saved result', ...extra } });
const state = (pmQueue: any[], teamQueue: any[] = []) => ({ pmQueue, teamQueue, tickets: [], projects: [] } as any);
test('only current requested work appears; historical owned, held, ready and completed decisions are excluded', () => {
    const s = state(['owned', 'held', 'ready', 'cancelled'].map((v, i) => review(`GH-${i}`, v)).concat([review('GH-10', 'queued'), review('GH-11', 'queued', { workRequested: 'automatic' }), review('GH-12', 'working')]), [job('GH-13', 'completed'), job('GH-14', 'cancelled')]);
    expect(pmQueueItems(s).map(r => r.key)).toEqual(['GH-12', 'GH-11']);
});
test('delivery replaces intake across all states and identities include the project', () => {
    const s = state([review('GH-1', 'blocked', { workRequested: 'automatic' }), review('GH-2', 'queued', { workRequested: 'manual' }), { ...review('GH-1', 'queued', { workRequested: 'manual' }), project: 'cms-field-vocabulary' }], [job('GH-1', 'working'), job('GH-2', 'completed')]);
    const rows = pmQueueItems(s);
    expect(rows).toHaveLength(2);
    expect(rows.filter(r => r.project === 'brain')).toHaveLength(1);
    expect(rows[0]).toMatchObject({ key: 'GH-1', group: 'active', title: 'Title GH-1' });
});
test('blocked work is separate from the badge count; dependencies and scheduled retries remain visibly queued', () => {
    const rows = pmQueueItems(state([], [job('GH-1', 'blocked'), job('GH-2', 'queued', { dependsOnPR: 270 }), job('GH-3', 'blocked', { retry: { nextAt: '2026-10-28T13:00Z' } })]));
    expect(rows.filter(r => r.group !== 'stopped')).toHaveLength(2);
    expect(rows.find(r => r.key === 'GH-2')?.phase).toBe('Waiting for parent PR #270');
    expect(rows.find(r => r.key === 'GH-3')?.phase).toContain('Read retry scheduled');
    expect(rows.at(-1)?.key).toBe('GH-1');
});
test('requested work held on a prerequisite stays visible without counting as active or queued', () => {
    const s = state([review('GH-254', 'held', { workRequested: 'automatic', detail: 'Keep this held until GH-255 passes review and delivery.', prerequisites: [{ target: { projectId: 'brain', kind: 'issue', id: '255' }, condition: 'issue-closed', evidence: 'Synthetic record', observedAt: new Date().toISOString() }] }), review('GH-70', 'held', { detail: 'Keep future work in Backlog.' })]);
    const rows = pmQueueItems(s);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ key: 'GH-254', group: 'waiting', phase: 'Blocked by GH-255' });
    expect(rows.filter(r => ['active', 'queued'].includes(r.group))).toHaveLength(0);
});
test('reconciled maintenance keeps unfinished refresh visible with its source repair owner', () => {
    const s = state([]);
    s.project = { id: 'brain', name: 'Brain', repository: 'JFusco/brain' };
    s.maintenance = { runs: [{ id: 'run', status: 'reconciled', endedAt: '2026-10-29T01:00Z', steps: [{ result: { summary: 'Refresh remains incomplete', ledger: 'Keep refresh open', receipts: [{ verified: true, uncertain: false, target: 'https://github.com/JFusco/brain/issues/273#issuecomment-1' }] } }], blockerFollowup: { status: 'queued', detail: 'Morgan will route the source repair' } }] };
    expect(pmQueueItems(s)[0]).toMatchObject({ key: 'GH-273', phase: 'Source repair handoff queued', group: 'queued' });
    s.maintenance.runs[0].blockerFollowup = { status: 'completed', issue: 274, detail: 'Repair queued for ownership intake' };
    expect(pmQueueItems(s)[0]).toMatchObject({ key: 'GH-273', phase: 'Refresh waiting on GH-274', group: 'waiting', blockedBy: ['GH-274'] });
});
test('vendor review failures do not resurrect completed issues mentioned by an earlier maintenance stage', () => {
    const s = state([], [job('GH-126', 'cancelled')]);
    s.project = { id: 'brain', name: 'Brain', repository: 'JFusco/brain' };
    s.agents = [];
    s.maintenance = { runs: [{ id: 'run', status: 'blocked', stage: 'vendor-review', error: 'HTTP 403', steps: [
        { stage: 'follow-up', result: { summary: 'GH-126 is Done', receipts: [{ verified: true, uncertain: false, target: 'https://github.com/JFusco/brain/issues/126#issuecomment-1' }] } },
        { stage: 'vendor-review', result: { summary: 'Official sources returned HTTP 403', receipts: [] } },
    ] }] };
    expect(pmQueueItems(s)).toEqual([]);
    expect(ticketUpdates(s)).toEqual([]);
});
test('scheduler eligibility retains the full published board blocker, each sentence once, and names only its owner', () => {
    const reason = 'The stable SDK 3.1 prerequisite has not been verified. '.repeat(6) + 'Verify the official stable release before moving this card to Ready.';
    const s = state([], [job('GH-112', 'blocked', { detail: 'Decision needed: ' + reason, parked: { published: true, reason } })]);
    s.progression = [{ work: { projectId: 'brain', kind: 'delivery', id: 'GH-112' }, eligibility: { state: 'blocked', reason: 'Work is blocked', owner: 'Morgan' } }];
    const row = pmQueueItems(s)[0];
    expect(row.group).toBe('stopped');
    expect(row.detail).toBe('The stable SDK 3.1 prerequisite has not been verified. Verify the official stable release before moving this card to Ready.');
    expect(row.next).toBe('');
});
test('scheduler prerequisite waits preserve the intake explanation and use the exact project identity', () => {
    const s = state([review('GH-8', 'blocked', { workRequested: 'manual', detail: 'Waiting for the source repair to pass review.' })], [job('GH-8', 'blocked', { detail: 'Unrelated project blocker' , project: 'other' })]);
    s.teamQueue[0].project = 'other';
    s.progression = [{ work: { projectId: 'brain', kind: 'intake', id: 'GH-8' }, eligibility: { state: 'waiting', reason: 'Prerequisite unmet', owner: 'Sam' } }];
    const row = pmQueueItems(s).find(row => row.project === 'brain')!;
    expect(row.detail).toBe('Waiting for the source repair to pass review. Prerequisite unmet');
    expect(row.next).toBe('');
    expect(row.detail).not.toContain('Unrelated project blocker');
});
test('a structured upstream wait stays in PM and team updates with a dated blocker and Morgan ownership, without asking Joe', () => {
    const s = { ...initialSnapshot(), ...state([], [job('GH-112', 'blocked', {
        stage: 'implement', detail: 'Decision needed: Waiting for stable SDK',
        parked: { published: true, stage: 'implement', at: '2026-10-31T16:17:18Z', reason: 'Waiting for stable SDK' },
        steps: [{ stage: 'implement', result: { outcome: 'blocked', resolution: { kind: 'provider-wait' } } }],
    })]), coordination: coordination() };
    s.coordination.jobs = [s.teamQueue[0].job];
    const before = structuredClone(s.coordination.jobs);
    const row = pmQueueItems(s)[0];
    expect(row).toMatchObject({ key: 'GH-112', phase: 'Blocked on board · upstream wait', group: 'stopped' });
    expect(row.detail).toBe('Saved blocker (Oct 31, 2026 at 12:17:18 PM EDT): Waiting for stable SDK');
    expect(row.next).toMatch(/^Morgan rechecks current upstream evidence\..*no approval or reply is requested\.$/);
    expect(projectOutbox(s).filter(a => a.status === 'open')).toEqual([]);
    expect(ticketUpdates(s)[0].next).toContain('Morgan rechecks current upstream evidence');
    expect(s.coordination.jobs).toEqual(before);
    s.coordination.jobs[0].steps[0].result.resolution.kind = 'human-hold';
    expect(projectOutbox(s).filter(a => a.status === 'open')).toHaveLength(1);
});
test('an upstream wait names the effective pickup lane in PM, team updates and the timeline; a saved card move is Joe’s', () => {
    const snapshot = (instruction?: string, pickup?: { enabled: boolean; status: string }) => {
        const s = { ...initialSnapshot(), ...state([], [job('GH-113', 'blocked', { stage: 'implement', detail: 'Decision needed: Waiting for stable SDK',
            parked: { published: true, stage: 'implement', at: '2026-10-31T16:17:18Z', reason: 'Waiting for stable SDK', instruction },
            steps: [{ stage: 'implement', result: { outcome: 'blocked', resolution: { kind: 'provider-wait' } } }] })]),
            coordination: { ...coordination(), ...(pickup && { pickup }) } };
        s.project = { id: 'brain', provider: 'github' };
        s.coordination.jobs = [s.teamQueue[0].job];
        return s;
    };
    const lane = (name: string) => `The card stays in Block until deliberately moved to ${name};`;
    for (const [pickup, name] of [[undefined, 'Ready'], [{ enabled: true, status: 'In progress' }, 'In progress']] as const) {
        const s = snapshot(undefined, pickup);
        expect(pmQueueItems(s)[0].next).toContain(lane(name));
        expect(ticketUpdates(s)[0].next).toBe(`Next: Morgan rechecks current upstream evidence. ${lane(name)} no approval or reply is requested.`);
        expect(ticketProgress(s, 'brain', 'GH-113')).toMatchObject({ owner: 'Morgan', next: expect.stringContaining(lane(name)) });
    }
    const off = snapshot(undefined, { enabled: false, status: 'Ready' });
    expect(pmQueueItems(off)[0].next).toBe('Morgan rechecks current upstream evidence. The card stays in Block; no approval or reply is requested.');
    expect(ticketUpdates(off)[0].next).not.toMatch(/moved to/);
    const saved = 'Move the card back to Ready when the vendor approves.';
    expect(ticketUpdates(snapshot(saved))[0].next).toBe(`Next: Joe · ${saved}`);
    expect(ticketProgress(snapshot(saved), 'brain', 'GH-113')).toMatchObject({ owner: 'Joe', next: saved });
});
test('a stopped delivery shows its cause once, never in the Next slot, when the scheduler keeps a cut copy (GH-268)', () => {
    const detail = 'Error: A [skip release] commit could not be shown to leave the npm package unchanged: incomplete coverage: the remote boundary ' + 'b11350821899bbba8497ef76025fc834a3d8335f' + ' is not in this repository; nothing is fetched to decide. Nothing was pushed; a person decides.';
    const s = state([], [job('GH-268', 'blocked', { stage: 'draft', detail })]);
    s.project = { id: 'brain', provider: 'github' };
    s.progression = [{ work: { projectId: 'brain', kind: 'delivery', id: 'GH-268' }, eligibility: { state: 'blocked', reason: 'Blocked: ' + detail.slice(7, 247) + '…', owner: 'Morgan', cause: 'needs-decision' } }];
    const row = pmQueueItems(s)[0];
    const cause = 'A [skip release] commit could not be shown to leave the npm package unchanged: incomplete coverage: the remote boundary a commit is not in this repository; nothing is fetched to decide. Nothing was pushed; a person decides.';
    expect(row).toMatchObject({ group: 'stopped', detail: cause, next: '' });
    expect(ticketProgress(s, 'brain', 'GH-268', row)).toMatchObject({ owner: 'Morgan', next: '', cause });
});
const sha = 'b11350821899bbba8497ef76025fc834a3d8335f';
const github = (teamQueue: any[], extra: any = {}) => ({ ...state([], teamQueue), project: { id: 'brain', provider: 'github', repository: 'JFusco/brain' }, agents: [], workLog: [], events: [],
    coordination: { listener: { reviews: [] }, jobs: teamQueue.map(row => row.job) }, ...extra });
const count = (text: string, part: string) => text.split(part).length - 1;
function progressMarkup(snapshot: OfficeSnapshot, key: string) {
    return [
        renderToStaticMarkup(createElement(PMQueue, { snapshot, onOpen: () => {} })),
        renderToStaticMarkup(createElement(TicketTimeline, { snapshot, ticket: { key }, reduced: true })),
    ];
}
test.each(['blocked', 'interrupted'])('a %s base repair offers only the next owner, while a saved source read-back survives', status => {
    const s = github([job('GH-16', status, { stage: 'update-base', detail: 'Repair stopped.',
        repairCycle: { phase: 'repair', pendingFindingIds: ['F1'] } })]);
    const row = pmQueueItems(s)[0];
    expect(row.next).toBe('');
    expect(ticketProgress(s, 'brain', row.key, row).next).toBe('');
    expect(ticketUpdates(s)[0].next).toBe('Next owner: Morgan');

    s.coordination.jobs[0].implementationContinuation = { phase: 'repair', sourceConfig: { reservation: { claimId: 'saved-claim' } } };
    expect(pmQueueItems(s)[0].next).toContain('Original offline worker/reservation requires provider and effect readback');
});
test('a published park folds the wrapped scheduler cause and names Joe, not the scheduler owner, on a card-move Next', () => {
    const reason = 'Vendor approval is missing.';
    const instruction = 'Move the card back to Ready when the vendor approves.';
    const s = github([job('GH-12', 'blocked', { detail: 'Decision needed: ' + reason, parked: { published: true, reason, instruction } })]);
    s.progression = [{ work: { projectId: 'brain', kind: 'delivery', id: 'GH-12' },
        eligibility: { state: 'blocked', reason: 'Blocked: Decision needed: ' + reason, owner: 'Morgan' } }];
    for (const markup of progressMarkup(s, 'GH-12')) {
        expect(count(markup, reason)).toBe(1);
        expect(count(markup, instruction)).toBe(1);
        expect(markup).toContain('Next: Joe · ' + instruction);
        expect(markup).not.toContain('Morgan · ' + instruction);
        expect(markup).not.toContain('Decision needed:');
    }
    const row = pmQueueItems(s)[0];
    expect(ticketProgress(s, 'brain', 'GH-12', row)).toMatchObject({ owner: 'Joe', next: instruction });
});
test('a writer recovery cause is scrubbed and labels removed in the row and the timeline', () => {
    const writer = { phase: 'Stopped · ordinary restart window expired', detail: `Original stop. Error: Push refused at ${sha}.`, next: 'Morgan reads back the original job.', owner: 'Morgan' };
    const s = github([{ ...job('GH-69', 'blocked', { stage: 'implement' }), writerRecovery: writer }]);
    const row = pmQueueItems(s)[0], cause = ticketProgress(s, 'brain', 'GH-69', row).cause!;
    for (const text of [row.detail, cause]) {
        expect(text).toContain('Push refused');
        expect(text).not.toContain('Error:');
        expect(text).not.toContain(sha);
    }
});
test('only a published park offers its instruction; a published provider wait shows its saved instruction once', () => {
    const unpublished = github([job('GH-5', 'blocked', { stage: 'implement', detail: 'Write unconfirmed.', parked: { published: false, stage: 'implement', at: '2026-10-31T16:17:18Z', reason: 'Write unconfirmed.', instruction: 'Move the card to Ready.' } })]);
    expect(pmQueueItems(unpublished)[0].next).toBe('');
    expect(ticketProgress(unpublished, 'brain', 'GH-5', pmQueueItems(unpublished)[0]).next).toBe('');
    expect(ticketProgress(unpublished, 'brain', 'GH-5').next).toBe('');
    const instruction = 'Morgan rechecks the release, then moves the card to Selected for development.';
    const s = github([job('GH-6', 'blocked', { stage: 'implement', detail: 'Decision needed: Waiting for stable SDK',
        parked: { published: true, stage: 'implement', at: '2026-10-31T16:17:18Z', reason: 'Waiting for stable SDK. ' + instruction, instruction },
        steps: [{ stage: 'implement', result: { outcome: 'blocked', resolution: { kind: 'provider-wait' } } }] })]);
    const row = pmQueueItems(s)[0], count = (text: string) => text.split('Selected for development').length - 1;
    expect(row.next).toBe(instruction);
    expect(count(row.detail)).toBe(0);
    expect(ticketProgress(s, 'brain', 'GH-6', row).next).toBe(instruction);
    const update = ticketUpdates(s)[0];
    expect(count(update.summary + update.next)).toBe(1);
});
test('a stopped intake compares saved originals before the display limit, so no cut fragment survives', () => {
    const long = 'The source catalog read did not finish because ' + 'the upstream registry kept answering with a partial page '.repeat(10).trim() + '.';
    const detail = 'Read failed. ' + long;
    const s = state([review('GH-8', 'blocked', { workRequested: 'manual', detail })]);
    s.progression = [{ work: { projectId: 'brain', kind: 'intake', id: 'GH-8' }, eligibility: { state: 'blocked', reason: 'Blocked: ' + detail.slice(0, 240) + '…', owner: 'Morgan' } }];
    const row = pmQueueItems(s)[0];
    expect(row.detail).toContain('Read failed.');
    expect(row.detail).not.toMatch(/…/);
});
test('a scheduled retry is the next action once, for intake rows, local reviews and delivery publication', () => {
    const nextAt = '2026-11-27T12:30:00.000Z';
    const retry = { attempts: 1, nextAt, history: [], exhausted: false };
    const deadline = officeTime(nextAt, 'second');
    const intake = review('GH-9', 'blocked', { workRequested: 'manual', detail: 'Error: gh: HTTP 503.', retry });
    const s = github([], { pmQueue: [intake] });
    const draft = github([job('GH-10', 'blocked', { stage: 'draft', detail: 'Error: gh exited 1.',
        retry: { ...retry, limit: 6, stage: 'draft', binding: { mode: 'draft' } } })]);
    for (const { snapshot, key, kind, cause, action } of [
        { snapshot: s, key: 'GH-9', kind: 'intake', cause: 'gh: HTTP 503.', action: `Next: Morgan will retry this read at ${deadline} (attempt 2/3).` },
        { snapshot: draft, key: 'GH-10', kind: 'delivery', cause: 'gh exited 1.', action: `Next: Morgan · Safe publication retry at ${deadline} (attempt 2/6).` },
    ]) {
        for (const progression of [[], [{ work: { projectId: 'brain', kind, id: key },
            eligibility: { state: 'blocked', reason: 'Blocked: ' + cause, owner: 'Morgan' } }]]) {
            snapshot.progression = progression;
            for (const markup of progressMarkup(snapshot, key)) {
                expect(count(markup, cause)).toBe(1);
                expect(count(markup, deadline)).toBe(1);
                expect(markup).toContain(action);
            }
        }
    }
    s.pmQueue = [];
    s.coordination.listener.reviews = [intake.review];
    expect(ticketProgress(s, 'brain', 'GH-9')).toMatchObject({ cause: 'gh: HTTP 503.', next: expect.stringContaining('(attempt 2/3)') });
    expect(ticketProgress(draft, 'brain', 'GH-10')).toMatchObject({ cause: 'gh exited 1.', next: expect.stringContaining('(attempt 2/6)') });
});
test('stopped maintenance offers only a recorded read-back retry, and a stopped follow-up keeps its whole sentence', () => {
    const s = state([]);
    s.project = { id: 'brain', name: 'Brain', repository: 'JFusco/brain' };
    const receipt = { verified: true, uncertain: false, target: 'https://github.com/JFusco/brain/issues/273#issuecomment-1' };
    const run: any = { id: 'run', status: 'blocked', stage: 'brain-maintenance', endedAt: '2026-10-29T01:00Z', error: '', steps: [{ stage: 'brain-maintenance', result: { summary: 'Hosted checks failed.', receipts: [receipt] } }] };
    s.maintenance = { runs: [run] };
    expect(pmQueueItems(s)[0]).toMatchObject({ key: 'GH-273', next: '' });
    run.readbackRetry = { attempts: 0, nextAt: '2026-10-29T02:00:00.000Z', history: [], exhausted: false };
    expect(pmQueueItems(s)[0].next).toBe('The Office checks the original run on its next pass (attempt 1/3). No approval needed.');
    const nextAt = '2099-01-01T00:00:00.000Z';
    run.readbackRetry = { ...run.readbackRetry, attempts: 2, nextAt };
    const readback = { stage: 'maintenance-readback', requestId: run.id, status: 'completed' };
    s.workLog = [readback, { ...readback, requestId: 'other-run', status: 'running' },
        { ...readback, stage: 'brain-maintenance', status: 'running' }];
    const action = `The Office checks the original run at ${officeTime(nextAt, 'second')} (attempt 3/3). No approval needed.`;
    run.steps[0].result.summary += '\nNext: ' + action;
    expect(pmQueueItems(s)[0]).toMatchObject({ detail: 'Hosted checks failed.', next: action });
    run.steps[0].result.summary = 'Hosted checks failed.';
    readback.status = 'running';
    expect(pmQueueItems(s)[0].next).toBe('The Office is checking the original maintenance run.');
    run.readbackRetry.attempts = 3;
    readback.status = 'stopping';
    expect(pmQueueItems(s)[0].next).toBe('The Office is checking the original maintenance run.');
    readback.status = 'interrupted';
    expect(pmQueueItems(s)[0].next).toBe(`The Office checks the original run at ${officeTime(nextAt, 'second')}. No approval needed.`);
    run.readbackRetry.exhausted = true;
    expect(pmQueueItems(s)[0].next).toBe('');
    const long = 'The source repair handoff could not be confirmed because ' + 'the board read returned an incomplete page '.repeat(8).trim() + '.';
    s.maintenance = { runs: [{ ...run, readbackRetry: undefined, blockerFollowup: { status: 'blocked', detail: long } }] };
    expect(pmQueueItems(s)[0].detail).toBe(long);
});
test('Team updates and the toast show a writer action, a park instruction, a readiness step or the next owner once', () => {
    const writer = { phase: 'Stopped · ordinary restart window expired', detail: 'Original stop.', next: 'Morgan reads back the original job.', owner: 'Morgan' as const };
    const working = job('GH-69', 'working', { stage: 'implement' });
    const before = github([working]);
    const stopped = github([{ ...job('GH-69', 'blocked', { stage: 'implement', detail: 'Original stop.' }), writerRecovery: writer }]);
    expect(ticketUpdates(stopped)[0].next.split('Morgan checks the original job.').length - 1).toBe(1);
    expect(deliveryChanges(before, stopped)[0].split('Morgan checks the original job.').length - 1).toBe(1);
    const parked = github([job('GH-69', 'blocked', { stage: 'implement', detail: 'Decision needed.', parked: { published: true, stage: 'implement', at: '', reason: 'Decision needed.', instruction: 'Move the card to Ready to resume.' } })]);
    expect(deliveryChanges(before, parked)[0]).toContain('Move the card to Ready to resume.');
    const readiness = github([job('GH-69', 'watching', { stage: 'lead-pr', steps: [{ stage: 'lead-pr', result: { outcome: 'blocked', summary: 'Review finished', blocker: 'PR #272 has conflicts.', findings: [{ id: 'merge-conflicts', status: 'open' }] } }] })]);
    expect(deliveryChanges(before, readiness)[0]).toContain('Alex resolves the branch conflicts');
    const plain = github([job('GH-69', 'blocked', { stage: 'implement', detail: 'Error: Push refused.' })]);
    expect(deliveryChanges(before, plain)[0]).toMatch(/Stopped: Push refused\. Next owner: Morgan$/);
});
