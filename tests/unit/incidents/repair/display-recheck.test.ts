import { expect, test } from 'vitest';
import type { SubjectFix } from '../../../../src/contracts/incidents';
import { compareMemory, recordDeployedFixes } from '../../../../server/incidents/deployed-fixes';
import { displayBinding, displaySpec, DISPLAY_PROBE, DISPLAY_SUBJECT } from '../../../../server/incidents/display-check';
import { recordIncidentEvent } from '../../../../server/incidents/record-event';
import { displayRecheck, verifiedDisplayOutcome } from '../../../../server/incidents/repair/display-recheck';
import { dispatchResumes, type ResumeArrivalsInput } from '../../../../server/incidents/repair/resume-arrivals';
import { resumeIdentity } from '../../../../server/incidents/repair/resume-binding';
import { ResumeControl } from '../../../../server/incidents/repair/resume-control';
import { settleIncidents } from '../../../../server/incidents/repair/settle-incidents';
import { repairSubject } from '../../../../server/incidents/subject-digest';
import { recordWithdrawnFixes } from '../../../../server/incidents/withdrawn-fixes';
import { observeRecovery } from '../../../../server/overlord/observe-recovery';
import { check, displayOffice, merge, source } from '../display-fixture';
import { fakeGitHub, historyCall, REPO } from '../github-fake';
import { later, projectStore } from '../incident-fixture';

function reading(probe: string, commit = source, passed = false) {
    const spec = displaySpec(probe)!;
    return { ...check(commit, passed), probe, selector: passed ? spec.after : spec.before };
}

function started(failure = check()) {
    const { db, ledger, sync } = displayOffice(), control = new ResumeControl(db);
    const [observed] = sync(failure).incidents, { id } = observed;
    const current = () => ledger.get(id)!, events = () => ledger.events(id);
    const bound = repairSubject(observed.subjects[0]), binding = displayBinding(bound);
    recordIncidentEvent(ledger, id, 'display-start', observed.revision, {
        kind: 'repair-started', request: { kind: 'repair-started', issue: 7 },
        issue: { repository: REPO, number: 7, url: 'https://github.com/' + REPO + '/issues/7' },
    }, later(1));
    const bind = (bindings: SubjectFix[] = [binding], commit = merge) =>
        recordIncidentEvent(ledger, id, 'display-bound', current().revision, {
            kind: 'fix-bound', request: { kind: 'fix-bound', reference: commit, bindings },
            fix: { commit, onMain: true, pullRequest: null },
        }, later(2));
    return { id, control, db, ledger, sync, bound, binding, bind, current, events };
}

async function deployed(probe?: string) {
    const world = started(probe ? reading(probe) : check()), { bind, ledger, control, sync } = world;
    const good = probe ? reading(probe, merge, true) : check(merge, true), { release } = good;
    expect(sync(good, 2).incidents).toEqual([]);
    bind();
    expect(sync(good, 3).incidents).toEqual([]);
    const { execute } = fakeGitHub({ [historyCall(merge, merge)]: { status: 'identical' } });
    const arrival = await recordDeployedFixes({ ledger, identity: () => release, loadedHash: release.hash, execute, now: later(4), memory: compareMemory() });
    expect(arrival.deployed).toEqual([world.id]);
    expect(sync(good, 5).incidents).toEqual([]);
    control.enable(0, 'offline', later(5));
    const input: ResumeArrivalsInput = { ledger, control, entries: [], running: () => release, display: () => good,
        fenced: () => false, now: () => later(6), report: message => { throw Error(message); } };
    const run = (over: Partial<ResumeArrivalsInput> = {}) => dispatchResumes({ ...input, ...over });
    return { ...world, input, run, good, release };
}

test('a display fix can only bind the original check with a declared boundary', () => {
    const { bind, bound, binding } = started();
    expect(() => bind([binding], source)).toThrow(/display/);
    expect(() => bind([{ ...bound, disposition: 'no-route', reason: 'skip' }])).toThrow(/display/);
    expect(() => bind([{ ...binding, boundary: { kind: 'stage-left', stage: 'delivery' } }])).toThrow(/display/);
    expect(() => bind([{ ...binding, digest: '0'.repeat(64) }])).toThrow(/display/);
    expect(bind().incident.state).toBe('shipped');
});

test('even a verified descendant cannot take the exact display release mark', async () => {
    const { bind, ledger, id, current } = started();
    bind();
    const { release } = check('c'.repeat(40), true);
    const github = fakeGitHub({ [historyCall(merge, release.commit)]: { status: 'ahead' } });
    const result = await recordDeployedFixes({ ledger, identity: () => release, loadedHash: release.hash, execute: github.execute,
        now: later(4), memory: compareMemory() });
    expect(result.waiting).toEqual([id]);
    expect(github.calls).toEqual([]);
    expect(current().state).toBe('shipped');
});

test('one successful check verifies and clears atomically. Rolling back immediately reopens the same cause', async () => {
    const { ledger, input, id, bound, run, sync, good, current, events, control } = await deployed();
    expect(run()).toEqual({ admitted: [DISPLAY_SUBJECT], refused: [], held: [] });
    const verified = current(), saved = events();
    expect(verified.state).toBe('verified');
    expect(verifiedDisplayOutcome(verified, saved)).toBe(true);
    expect(observeRecovery(verified, merge, control.read(), saved).state).toBe('verified');
    const relabelled = { ...verified, cause: { ...verified.cause, source: 'stopped-work' as const } };
    expect(observeRecovery(relabelled, merge, control.read(), []).state).toBe('stalled');
    expect(ledger.current()).toEqual([]);
    expect(repairSubject(verified.subjects[0])).toEqual(bound);
    expect(verified.fixes?.[0].outcomes?.[0].outcome).toBe('advanced');
    expect(run().admitted).toEqual([]);
    expect(sync(good, 7).incidents).toEqual([]);
    expect(events()).toEqual(saved);
    for (const kind of ['subject-observed', 'repair-started', 'fix-bound', 'fix-deployed', 'resume-admitted', 'resume-outcome', 'incident-verified', 'subject-cleared'])
        expect(verifiedDisplayOutcome(verified, saved.filter(e => e.kind !== kind)), kind).toBe(false);
    const receipt = saved.find(e => e.kind === 'resume-outcome')!;
    expect(receipt.body).toMatchObject({ probe: DISPLAY_PROBE, subject: DISPLAY_SUBJECT,
        detail: 'The deployed selector now puts history last.', observed: '2 stopped: 1 with no recorded cause · 1 failed (history)' });
    expect(verifiedDisplayOutcome(verified, [...saved, receipt])).toBe(false);
    expect(verifiedDisplayOutcome(verified, saved.map(e => e === receipt ? { ...e, body: { ...e.body, digest: 'f'.repeat(64) } } : e))).toBe(false);
    const alteredRelease = { ...verified.fixes![0].deployed!.release, manifestDigest: 'f'.repeat(64) };
    expect(verifiedDisplayOutcome(verified, saved.map(e => e === receipt
        ? { ...e, body: { ...e.body, release: alteredRelease } } : e))).toBe(false);
    const contradicted = structuredClone(verified);
    contradicted.fixes![0].deployed!.release = alteredRelease;
    expect(verifiedDisplayOutcome(contradicted, saved)).toBe(false);
    sync(check(), 8);
    expect(verifiedDisplayOutcome(current(), events())).toBe(false);
    expect(settleIncidents({ ...input, now: () => later(9) }).recurred).toEqual([id]);
    expect(current().subjects[0].episodeCount).toBe(2);
    expect(current().fixes?.[0].bindings[0].digest).toBe(bound.digest);
});

test('the same failure on the bound release recurs without a worker, request or retry', async () => {
    const { run, current, events } = await deployed();
    expect(run({ display: () => check(merge) }).admitted).toEqual([DISPLAY_SUBJECT]);
    expect(current().state).toBe('recurred');
    expect(current().fixes?.[0].outcomes?.[0].outcome).toBe('recurred');
    expect(verifiedDisplayOutcome(current(), events())).toBe(false);
    expect(run().admitted).toEqual([]);
    expect(events().filter(e => e.kind === 'resume-admitted')).toHaveLength(1);
});

test('unknown, paused, fenced, stale or changed evidence never consumes the original', async () => {
    const { run, good, release, control, current, events } = await deployed();
    const saved = events(), original = current();
    let fenced = false;
    expect(run({ display: () => { fenced = true; return good; }, fenced: () => fenced }).admitted).toEqual([]);
    expect(events()).toEqual(saved);
    for (const over of [
        { running: () => check('c'.repeat(40), true).release }, { running: () => null },
        { running: () => check().release }, { display: () => null },
        { display: () => check('c'.repeat(40), true) },
        { display: () => ({ ...good, release: { ...release, operation: 'another' } }) },
        { display: () => ({ ...good, release: { ...release, hash: 'f'.repeat(64) } }) },
        { display: () => ({ ...good, release: { ...release, manifestDigest: 'f'.repeat(64) } }) },
        { display: () => ({ ...good, selector: check().selector }) },
    ]) expect(run(over).held).toEqual([DISPLAY_SUBJECT]);
    const refusals = () => events().slice(saved.length).map(({ kind, body }) => ({ kind, subject: body.subject, code: body.code }));
    const refused = (code: string) => ({ kind: 'resume-refused', subject: DISPLAY_SUBJECT, code });
    expect(refusals()).toEqual([refused('release-unconfirmed')]);
    expect(run({ display: () => { control.pause('hold', later(6)); return good; } }).held).toEqual([DISPLAY_SUBJECT]);
    expect(run().held).toEqual([DISPLAY_SUBJECT]);
    expect(current()).toEqual(original);
    expect(refusals()).toEqual([refused('release-unconfirmed'), refused('resumes-paused')]);
    original.subjects[0].episodeCount++;
    expect(displayRecheck(original, saved, good, later(7))).toBeNull();
    control.enable(control.read().revision, 'resume', later(7));
    expect(run().admitted).toEqual([DISPLAY_SUBJECT]);
    expect(verifiedDisplayOutcome(current(), events())).toBe(true);
});

test('a withdrawn deployment cannot be verified by an older read', async () => {
    const { ledger, run, current, sync, good, events, id } = await deployed();
    const stale = current(), candidate = displayRecheck(stale, events(), good, later(6))!;
    const mark = events().find(e => e.kind === 'fix-deployed')!;
    expect(displayRecheck(stale, [...events(), { ...mark, id: 'superseding-deploy' }], good, later(6))).toBeNull();
    await recordWithdrawnFixes({ ledger, identity: () => check().release, memory: compareMemory(), now: later(6), limit: 1,
        execute: fakeGitHub({ [historyCall(merge, source)]: { status: 'behind' } }).execute });
    expect(sync(good, 6).incidents).toEqual([]);
    expect(run().admitted).toEqual([]);
    expect(current().state).toBe('shipped');
    expect(displayRecheck(stale, events(), good, later(7))).toBeNull();
    expect(verifiedDisplayOutcome(candidate.incidents[0], [...events(), ...candidate.events])).toBe(false);

    const release = { ...good.release, operation: 'redeployed', activatedAt: later(7).toISOString() };
    const arrival = await recordDeployedFixes({ ledger, identity: () => release, loadedHash: release.hash,
        execute: fakeGitHub({ [historyCall(merge, merge)]: { status: 'identical' } }).execute, now: later(7), memory: compareMemory() });
    expect(arrival.deployed).toEqual([id]);
    expect(current().fixes![0].deployed?.event).not.toBe(mark.id);
    expect(run({ running: () => release, display: () => ({ ...good, release }), now: () => later(8) }).admitted).toEqual([DISPLAY_SUBJECT]);
    expect(verifiedDisplayOutcome(current(), events())).toBe(true);
});

test('an interrupted transaction leaves no partial receipt and can be rechecked once', async () => {
    const { db, current, events, run } = await deployed(), before = events();
    db.exec("CREATE TEMP TRIGGER interrupt BEFORE INSERT ON incident_events WHEN json_extract(new.body,'$.kind')='resume-outcome' BEGIN SELECT RAISE(ABORT,'interrupted'); END;");
    expect(() => run()).toThrow(/interrupted/);
    expect(events()).toEqual(before);
    expect(current().state).toBe('deployed');
    db.exec('DROP TRIGGER interrupt');
    expect(run().admitted).toEqual([DISPLAY_SUBJECT]);
    expect(verifiedDisplayOutcome(current(), events())).toBe(true);
});

const slack = 'slack-activity-expiry-v1', build = 'build-observation-skew-v1';

test.each([[slack, build], [build, slack]])('only the original %s result can settle the deployed repair', async (probe, other) => {
    const { run, current, events, sync, control } = await deployed(probe), original = current(), spec = displaySpec(probe)!;
    for (const wrong of [check(merge, true), reading(other, merge, true), reading(other, merge)]) {
        expect(sync(wrong, 5).events).toEqual([]);
        expect(run({ display: () => wrong }).held).toEqual([spec.subject]);
        expect(current()).toEqual(original);
    }
    expect(run()).toEqual({ admitted: [spec.subject], refused: [], held: [] });
    const saved = events(), verified = current();
    expect(verifiedDisplayOutcome(verified, saved)).toBe(true);
    expect(observeRecovery(verified, merge, control.read(), saved).state).toBe('verified');
    expect(saved.find(e => e.kind === 'resume-admitted')?.body).toMatchObject({
        probe, subject: spec.subject, action: 'recheck-display', payload: { key: probe },
    });
    expect(saved.find(e => e.kind === 'resume-outcome')?.body).toMatchObject({
        probe, subject: spec.subject, selector: spec.after, observed: spec.expected, outcome: 'advanced',
    });
    for (const forged of [{ probe: other }, { observed: spec.observed }, { selector: displaySpec(other)!.after }])
        expect(verifiedDisplayOutcome(verified, saved.map(e =>
            e.kind === 'resume-outcome' ? { ...e, body: { ...e.body, ...forged } } : e))).toBe(false);
    expect(run().admitted).toEqual([]);
});

test('a project receipt cannot reserve the display check or change it into a job', async () => {
    const { id, run, current, events, release, bound } = await deployed(slack);
    const store = projectStore(), fix = current().fixes!.at(-1)!.event, at = later(5).toISOString();
    const identity = resumeIdentity(id, bound.subject, fix);
    try {
        for (const subject of [bound.subject, store.project.id + '/delivery/job']) {
            store.state.coordination!.requests = [{
                id: 'fake-job', action: 'reconcile-review', key: 'GH-1', head: '', detail: '', lane: 'delivery', status: 'completed', requestedAt: at,
                repairResume: { ...bound, subject, incident: id, id: identity, fix, commit: merge, release,
                    action: 'reconcile-review', payload: 'f'.repeat(64), admittedAt: at },
            }];
            expect(run({ entries: [{ store }], display: () => null }).held).toEqual([bound.subject]);
            expect(events().some(e => e.kind === 'resume-admitted')).toBe(false);
        }
        expect(run({ entries: [{ store }], display: () => reading(slack, merge) }).admitted).toEqual([bound.subject]);
        const spec = displaySpec(slack)!;
        expect(current().state).toBe('recurred');
        expect(events().find(e => e.kind === 'resume-outcome')?.body).toMatchObject({
            probe: slack, subject: spec.subject, selector: spec.before, observed: spec.observed, outcome: 'recurred',
        });
    } finally { store.close(); }
});
