import { expect, test } from 'vitest';
import type { DeliveryRepairCycle, Finding } from '../../../../src/shared';
import { evaluatePRMetadata } from '../../../../server/delivery/publication/metadata-admission';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { CommandFailure } from '../../../../server/workers/process';
import { metadataFixture } from '../../../fixtures/pr-metadata';
import { result } from '../../knowledge/knowledge-fixture';

const oldHead = '1'.repeat(40);
const note: Finding = { id: 'ADV-189-01', status: 'open', summary: 'Review note', expected: '', actual: '', attempts: 0 };
const repair = (): DeliveryRepairCycle => ({
    attempts: 1, owner: 'developer', phase: 'repair', pendingFindingIds: [note.id], findingAttempts: { [note.id]: 1 },
    sourceStage: 'validate', sourceHead: oldHead,
});

function movedHead() {
    const f = metadataFixture(false);
    delete f.job.prMetadataRepair;
    f.store.finishClaim(f.claim.id, 'completed');
    f.job.stage = 'lead-pr';
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, 'lead-fixture', 'lead-pr')!;
    const priorReview = result('review', { commit: oldHead, findings: [note] });
    const companion = { ...note, advisory: true };
    const metadata = { ...note, id: 'pr-metadata', advisory: false };
    const lead = result('lead-pr', { outcome: 'blocked', commit: f.job.head, prId: f.job.pr, findings: [metadata, companion] });
    f.job.steps = [
        { stage: 'review', result: priorReview },
        { stage: 'validate', result: structuredClone(priorReview) },
        { stage: 'update-base', result: result('update-base', { commit: f.job.head }) },
        { stage: 'lead-pr', result: lead },
    ];
    let lints = 0;
    const original = f.delivery.execute;
    const evaluate = (reject = true, duringLint?: () => void) => {
        f.delivery.execute = async (program, args, options) => {
            if (program === 'pnpm' && args.at(-1) === 'lint:pr') {
                lints++;
                duringLint?.();
                if (reject) throw new CommandFailure('pnpm exited 1: Pull request body does not match the repository contract:\n- Missing Summary', 'other', true);
            }
            return original(program, args, options);
        };
        return withAssignment(claim, 'delivery', () => evaluatePRMetadata(f.delivery, f.job, lead, deliveryInputSha256(f.store, f.job.key), structuredClone(f.pr)));
    };
    return { ...f, lead, metadata, companion, evaluate, lints: () => lints };
}

test('repository lint rejection admits only the reserved ID after a head change and preserves the saved review', async () => {
    const f = movedHead();
    const saved = structuredClone(f.lead);
    expect(f.job.head).not.toBe(oldHead);
    expect(await f.evaluate()).toEqual({ route: 'takeover' });
    expect(f.job.prMetadataRepair?.binding.findingIds).toEqual(['pr-metadata']);
    expect(f.job.prMetadataRepair?.binding.head).toBe(f.job.head);
    expect(f.job.stage).toBe('prepare-pr');
    expect(f.job.steps.at(-1)?.result).toStrictEqual(saved);
    expect(f.lints()).toBe(1);
    expect(f.writes.patches).toBe(0);
});

test.each<[string, (f: ReturnType<typeof movedHead>) => void]>([
    ['untyped', f => { delete f.lead.findings[1].advisory; }],
    ['explicit false', f => { f.companion.advisory = false; }],
    ['blank ID', f => { f.companion.id = ' '; }],
    ['review closed then open', f => { f.job.steps[0].result.findings.unshift({ ...note, status: 'verified' }); }],
    ['review open then closed', f => { f.job.steps[0].result.findings.push({ ...note, status: 'verified' }); }],
    ['duplicate open QA entries', f => { f.job.steps[1].result.findings.push({ ...note }); }],
    ['QA raised it first', f => { f.job.steps.unshift(structuredClone(f.job.steps[1])); }],
    ['refused QA', f => { f.job.steps[1].stage = 'refused-qa-result'; }],
    ['QA gate refused the original validation', f => {
        f.job.qaGateRefusal = { step: 1, inputSha256: deliveryInputSha256(f.store, f.job.key), at: f.store.clock.now().toISOString() };
        f.job.steps.splice(2, 0, structuredClone(f.job.steps[1]));
    }],
    ['QA on another head', f => { f.job.steps[1].result.commit = f.job.head; }],
    ['failed validation', f => { f.job.steps[1].result.outcome = 'failed'; }],
    ['closed before QA', f => { f.job.steps.splice(1, 0, { stage: 'update-base', result: result('update-base', { findings: [{ ...note, status: 'fixed' }] }) }); }],
    ['pending repair', f => { f.job.repairCycle = repair(); }],
])('the %s companion stays on the human decision after the head moved', async (_name, change) => {
    const f = movedHead();
    change(f);
    expect(await f.evaluate()).toMatchObject({ route: 'human-edit', why: 'other-findings', others: [f.companion] });
    expect(f.lints()).toBe(0);
    expect(f.job.prMetadataRepair).toBeUndefined();
});

test('duplicate entries for an unrelated ID leave the review note eligible', async () => {
    const f = movedHead();
    for (const step of f.job.steps.slice(0, 2))
        step.result.findings.push({ ...note, id: 'other', status: 'verified' }, { ...note, id: 'other' });
    expect(await f.evaluate()).toEqual({ route: 'takeover' });
    expect(f.lints()).toBe(1);
});

test('a typed companion grants neither stale-description proof nor authority from Office issue-link checks', async () => {
    for (const body of ['Closes #5', 'Closes #5 and closes #7']) {
        const f = movedHead();
        f.pr.body = body;
        expect(await f.evaluate(false)).toMatchObject({ route: 'human-edit', why: 'other-findings', others: [f.companion] });
        expect(f.lints()).toBe(body === 'Closes #5' ? 1 : 0);
        expect(f.job.prMetadataRepair).toBeUndefined();
    }
});

test('a reserved ID marked advisory is still required, and duplicates invalidate the full result', async () => {
    const f = movedHead();
    f.metadata.advisory = true;
    expect(await f.evaluate()).toEqual({ route: 'takeover' });
    expect(f.job.prMetadataRepair?.binding.findingIds).toEqual(['pr-metadata']);
    const missing = movedHead();
    missing.lead.findings = [missing.companion];
    expect(await missing.evaluate()).toEqual({ route: 'ineligible', reason: 'no open pr-metadata finding' });
    const duplicate = movedHead();
    duplicate.lead.findings.push({ ...duplicate.companion });
    expect(await duplicate.evaluate()).toEqual({ route: 'ineligible', reason: 'duplicate finding ids' });
});

test('a repair claiming a typed companion while lint runs prevents takeover', async () => {
    const f = movedHead();
    expect(await f.evaluate(true, () => { f.job.repairCycle = repair(); })).toMatchObject({ route: 'ineligible' });
    expect(f.lints()).toBe(1);
    expect(f.job.prMetadataRepair).toBeUndefined();
});
