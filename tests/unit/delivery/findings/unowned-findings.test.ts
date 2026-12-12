import { describe, expect, test } from 'vitest';
import { unownedFinding } from '../../../../server/delivery/findings/unowned-findings';
import type { Finding, StageResult, TicketJob } from '../../../../src/shared';

const head = 'a'.repeat(40), earlier = 'c'.repeat(40);
/** A synthetic GitHub project with no policy, so not hands-off; `brain` is hands-off by policy. */
const office = { project: { id: 'unowned-fixture', provider: 'github' } } as any;
const handsOffProject = { project: { id: 'brain', provider: 'github' } } as any;
const finding = (id: string, advisory?: boolean, status: Finding['status'] = 'open'): Finding => ({ id, summary: id, expected: '', actual: '', status, attempts: 0, ...(advisory === undefined ? {} : { advisory }) });
const result = (findings: Finding[], over: Partial<StageResult> = {}): StageResult => ({ outcome: 'passed', summary: 'Synthetic', commit: head, evidence: [], findings, receipts: [], previewUrl: '', worktree: '/w', branch: 'b', prId: 700, qaRunDir: '', paidRuns: 0, blocker: '', ...over });
type Job = Pick<TicketJob, 'stage' | 'head' | 'steps' | 'repairCycle' | 'repairReason'>;
const job = (stage: TicketJob['stage'], steps: TicketJob['steps'] = [], over: Partial<Job> = {}): Job => ({ stage, head, steps, ...over });

describe('draft', () => {
    test('a note the draft worker marked advisory is not the draft\'s to settle', () => {
        const note = finding('wiki-graph-main-conflict', true);
        expect(unownedFinding(office, job('draft'), result([note]), note)).toBe(true);
    });
    test.each([['advisory=false', false], ['no advisory flag', undefined]])('an open finding with %s stays the draft\'s own', (_name, advisory) => {
        const own = finding('source-defect', advisory);
        expect(unownedFinding(office, job('draft'), result([own]), own)).toBe(false);
    });
    test('a settled finding is never in question', () => {
        const settled = finding('note', true, 'verified');
        expect(unownedFinding(office, job('draft'), result([settled]), settled)).toBe(false);
    });
    test('a result classified as an integration conflict keeps the published-draft conflict route', () => {
        const note = finding('merge-conflicts', true);
        // A reserved legacy conflict ID with no resolution classifies as conflict-only.
        expect(unownedFinding(office, job('draft'), result([note]), note)).toBe(false);
        const explicit = finding('generated-graph-conflict', true);
        const classified = result([explicit], { resolution: { kind: 'conflict-repair', findingIds: [explicit.id], evidenceIds: ['e'], release: null },
            evidence: [{ id: 'e', kind: 'provider', summary: 'Conflict', path: '/saved/conflict.json', commit: head, environment: 'test', url: '', observedAt: '' }] });
        expect(unownedFinding(office, job('draft'), classified, explicit)).toBe(false);
    });
    test('a hands-off project keeps its own draft rule', () => {
        const note = finding('note', true);
        expect(unownedFinding(handsOffProject, job('draft'), result([note]), note)).toBe(false);
    });
});

describe('prepare-pr', () => {
    const note = finding('wiki-graph-main-conflict', true);
    const draft = { stage: 'draft', result: result([finding('reviewed', false, 'verified'), note]) };
    test('a draft note carried still open and advisory on the published head is not preparation\'s', () => {
        expect(unownedFinding(office, job('prepare-pr', [draft]), result([note]), note)).toBe(true);
    });
    test('a note preparation raises itself stays its own', () => {
        const own = finding('hosted-check-timeout', true);
        expect(unownedFinding(office, job('prepare-pr', [draft]), result([note, own]), own)).toBe(false);
    });
    test('a carried note preparation marks blocking stays its own', () => {
        const escalated = finding(note.id, false);
        expect(unownedFinding(office, job('prepare-pr', [draft]), result([escalated]), escalated)).toBe(false);
    });
    test('a draft on another head, or one that did not pass, does not lend its notes', () => {
        expect(unownedFinding(office, job('prepare-pr', [{ stage: 'draft', result: result([note], { commit: earlier }) }]), result([note]), note)).toBe(false);
        expect(unownedFinding(office, job('prepare-pr', [{ stage: 'draft', result: result([note], { outcome: 'blocked' }) }]), result([note]), note)).toBe(false);
        // Only the last draft counts: a later draft without the note withdraws it.
        expect(unownedFinding(office, job('prepare-pr', [draft, { stage: 'draft', result: result([]) }]), result([note]), note)).toBe(false);
    });
    test('the reserved checks finding stays with the provider read that decides it', () => {
        const checks = finding('checks', true);
        expect(unownedFinding(office, job('prepare-pr', [{ stage: 'draft', result: result([checks]) }]), result([checks]), checks)).toBe(false);
    });
    test('an existing PR routed straight to preparation has no draft notes', () => {
        expect(unownedFinding(office, job('prepare-pr'), result([note]), note)).toBe(false);
    });
    test('a hands-off project keeps its own preparation rule', () => {
        expect(unownedFinding(handsOffProject, job('prepare-pr', [draft]), result([note]), note)).toBe(false);
    });
});

describe('update-base', () => {
    const quality = finding('required-quality-pending', false), approval = finding('exact-head-merge-approval', false);
    const lead = { stage: 'lead-pr', result: result([finding('reviewed', false, 'verified'), quality, approval], { outcome: 'blocked', commit: earlier }) };
    const ci = (steps: TicketJob['steps'] = [lead], over: Partial<Job> = {}) => job('update-base', steps, { head: earlier, repairReason: 'ci', ...over });
    test('findings the last readiness review left open on the starting head are not the base update\'s', () => {
        expect(unownedFinding(office, ci(), result([quality, approval]), quality)).toBe(true);
        expect(unownedFinding(office, ci(), result([quality, approval]), approval)).toBe(true);
    });
    test('a finding the base update raises itself stays its own', () => {
        const own = finding('forward-merge-check', false);
        expect(unownedFinding(office, ci(), result([quality, own]), own)).toBe(false);
    });
    test('a finding the readiness review had settled stays the base update\'s once reopened', () => {
        const reopened = finding('reviewed', false);
        expect(unownedFinding(office, ci(), result([reopened]), reopened)).toBe(false);
    });
    test('a readiness review of another head, or an earlier review, lends nothing', () => {
        expect(unownedFinding(office, ci([lead], { head: head }), result([quality]), quality)).toBe(false);
        const later = { stage: 'lead-pr', result: result([approval], { outcome: 'blocked', commit: earlier }) };
        expect(unownedFinding(office, ci([lead, later]), result([quality]), quality)).toBe(false);
        expect(unownedFinding(office, ci([]), result([quality]), quality)).toBe(false);
    });
    test('while a repair has findings pending, and in a conflict repair, every finding stays the base update\'s own', () => {
        const repair = { owner: 'developer', findingAttempts: { [quality.id]: 1 }, attempts: 1, pendingFindingIds: [quality.id], sourceStage: 'lead-pr', sourceHead: earlier, phase: 'repair' } as TicketJob['repairCycle'];
        expect(unownedFinding(office, ci([lead], { repairCycle: repair }), result([quality, approval]), quality)).toBe(false);
        // A result that leaves out the pending finding cannot pass on a carried one either.
        expect(unownedFinding(office, ci([lead], { repairCycle: repair }), result([approval]), approval)).toBe(false);
        // A finished repair with nothing pending is only a record.
        expect(unownedFinding(office, ci([lead], { repairCycle: { ...repair!, pendingFindingIds: [], phase: 'verify' } }), result([approval]), approval)).toBe(true);
        expect(unownedFinding(office, ci([lead], { repairReason: 'conflicts' }), result([quality]), quality)).toBe(false);
    });
    test('only a readiness review saved before the judged result lends its findings', () => {
        const saved = result([quality]);
        // An earlier base update re-read after a later review of the same head: that review came after it.
        expect(unownedFinding(office, ci([{ stage: 'update-base', result: saved }, lead]), saved, quality)).toBe(false);
        expect(unownedFinding(office, ci([lead, { stage: 'update-base', result: saved }]), saved, quality)).toBe(true);
    });
    test('a hands-off project keeps its own base-update rules', () => {
        expect(unownedFinding(handsOffProject, ci(), result([quality]), quality)).toBe(false);
    });
});

test('no other stage has findings it does not own here; the implement rule is separate', () => {
    const note = finding('note', true);
    for (const stage of ['implement', 'scope-repair', 'review', 'validate', 'lead-pr', 'merge', 'closeout'] as TicketJob['stage'][])
        expect(unownedFinding(office, job(stage, [{ stage: 'lead-pr', result: result([note]) }, { stage: 'draft', result: result([note]) }]), result([note]), note), stage).toBe(false);
});
