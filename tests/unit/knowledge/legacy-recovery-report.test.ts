import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { learningDigest } from '../../../server/knowledge/digest';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import type { RetrospectivePacket } from '../../../server/knowledge/retrospective-facts';
import { previewReviews } from '../../../server/knowledge/review-eligibility';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { maintenanceRun } from './knowledge-fixture';
import { longDetail, recoveryFixture } from './legacy-recovery-fixture';

type Fixture = Awaited<ReturnType<typeof recoveryFixture>>;
type Variation = [string, (fixture: Fixture) => void, string?];

function editFacts({ store, direct }: Fixture, change: (packet: RetrospectivePacket) => void) {
    const file = resolve(store.dataRoot, 'retrospectives', learningDigest(direct.id), 'facts.json');
    const packet = JSON.parse(readFileSync(file, 'utf8')) as RetrospectivePacket;
    change(packet);
    writeFileSync(file, JSON.stringify(packet));
}

const ownerFacts: Variation[] = [
    ['a conflicting saved decision', fixture => editFacts(fixture, packet => {
        packet.decisions.push({ role: 'pm', stage: packet.job.stage, at: fixture.direct.createdAt,
            plan: 'brief', review: 'focused', validation: 'developer-checks', reason: 'Try a separate route' });
    })],
    ['omitted decisions', fixture => editFacts(fixture, packet => { packet.omitted.decisions = 1; })],
    ['a different detail suffix', fixture => editFacts(fixture, packet => {
        expect(packet.job.detail).toBe(longDetail);
        packet.job.detail = longDetail.slice(0, 500) + 'b';
    }), longDetail],
];

const reports: Variation[] = [
    ['baseline alone', ({ k }) => { k.retrospectives = []; }],
    ['ambiguous report', ({ k }) => { k.retrospectives.push(structuredClone(k.retrospectives[0])); }],
    ['another direct report for the same subject', ({ k }) => {
        k.retrospectives.push({ ...k.retrospectives[0], id: 'another-report' });
    }],
    ['wrong subject kind', ({ k }) => { k.retrospectives[0].subject = 'ticket'; }],
    ['another run', ({ k }) => { k.retrospectives[0].jobId = 'another'; }],
    ['earlier acceptance', ({ k, recovery }) => { k.retrospectives[0].at = recovery.createdAt; }],
    ['worker already started', ({ store, recovery }) => { store.state.workLog![0].startedAt = recovery.createdAt; }],
    ['unmatched claim', ({ k }) => { k.retrospectives[0].attemptId = 'different'; }],
    ['failed worker', ({ store }) => { store.state.workLog![0].status = 'failed'; }],
    ['ambiguous claim', ({ store }) => { store.state.workLog!.push(structuredClone(store.state.workLog![0])); }],
    ['missing owner receipt', ({ item }) => { item.steps[0].result.receipts = []; }],
    ['another delivery event', ({ k }) => { k.deliveryEvents![0].eventAt = k.retrospectives[0].at; }],
    ['new head', ({ item }) => { item.head = 'd'.repeat(40); }],
    ['new pull request', ({ item }) => { item.pr = 42; }],
    ['incomplete facts', ({ store, direct }) => {
        writeFileSync(resolve(store.dataRoot, 'retrospectives', learningDigest(direct.id), 'facts.json'), '{');
    }],
    ['packet from another subject', fixture => editFacts(fixture, packet => { packet.job.kind = 'maintenance'; })],
];

const maintenance: Variation[] = [
    ['new decision', ({ store, run }) => { store.state.maintenance!.runs.push(maintenanceRun({ supersedes: [run.id] })); }],
    ['changed cause', ({ run }) => { run.error = 'Different failure'; }],
    ['different last read', ({ run }) => { run.steps.at(-1)!.result.blocker = 'Changed'; }],
    ['intervening progress', ({ run }) => { run.steps[1].result.outcome = 'passed'; }],
    ['later read', ({ run, k }) => { run.steps.at(-1)!.at = k.retrospectives[0].at; }],
    ['new episode', ({ store, k, run }) => {
        k.reviewEpisodes = { [learningDigest([store.project.id, 'maintenance', run.id])]: { number: 1, stopped: true } };
    }],
    ['progress in the initial episode', ({ store, k, run }) => {
        k.reviewEpisodes = { [learningDigest([store.project.id, 'maintenance', run.id])]:
            { number: 0, stopped: false, progress: learningDigest('passed') } };
    }],
    ['ambiguous owner', ({ store, run }) => { store.state.maintenance!.runs.push(structuredClone(run)); }],
    ['different fingerprint', ({ k }) => { k.followups![0].history.at(-1)!.fingerprint = 'changed'; }],
    ['conflicting owner', ({ k }) => { k.followups!.push({ ...k.followups![0], id: 'conflict' }); }],
];

for (const [kind, cases] of [['job', reports], ['maintenance', maintenance]] as const) {
    test.each([...cases, ...ownerFacts])('retains ' + kind + ' recovery when there is %s', async (_, change, detail) => {
        const fixture = await recoveryFixture(kind, detail);
        const { k, advance, store, fake, runner } = fixture;
        change(fixture);
        advance(15 * 3600000);
        const before = structuredClone(k);
        maintainLearning(store);
        expect(k).toEqual(before);
        expect(previewReviews(store)[0].wait).toBeUndefined();
        const [ready] = scheduledRetrospectives(store, fake);
        expect(ready.claimEligible?.()).toBe(true);
        await ready.execute();
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.learningAttempts).toEqual({ '2026-11-06': 8, '2026-11-07': 1 });
    });
}

test.each(['summary', 'opportunities', 'history', 'observation', 'eventIds'])('malformed historical %s keeps its place without breaking maintenance', async field => {
    const { store, k, recovery, fake } = await recoveryFixture('maintenance');
    if (field === 'summary') Object.assign(recovery.opportunities![0], { summary: {} });
    if (field === 'opportunities') Object.assign(recovery, { opportunities: { length: 1 } });
    if (field === 'history') Object.assign(k.followups![0], { history: {} });
    if (field === 'observation') Object.assign(recovery, { opportunities: [null] });
    if (field === 'eventIds') Object.assign(recovery, { eventIds: { length: 1 } });
    const before = structuredClone(k);
    maintainLearning(store);
    expect(scheduledRetrospectives(store, fake)).toHaveLength(1);
    expect(k).toEqual(before);
});
