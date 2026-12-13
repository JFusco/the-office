import { resolve } from 'node:path';
import type { LearningSubject } from '../../../src/shared';
import type { DeclaredReviewInput, WriterHandoff } from '../../delivery/pipeline/technical-review/assignment';
import { pathWithin, verifyReviewBytes } from '../../delivery/pipeline/technical-review/artifacts';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { recordObservedAction, recordObservedActions, type CheckResult } from './observed';
import { checkUpstreamWindow } from './upstream-window';

import { handoff, range } from '../sharing/methods';

function checkInput(store: Store, writer: WriterHandoff, root: string, item: DeclaredReviewInput, index: number): Buffer | CheckResult {
    const incomplete: CheckResult = { result: 'unknown', reason: 'Complete owned comparison files could not be verified.' };
    const matching = writer.inputs.filter(entry => entry.id === `comparison-${index + 1}:${item.id}`);
    const [entry] = matching;
    if (matching.length !== 1 || entry.suppliedBy !== writer.attempt || entry.producer !== item.producer ||
        !entry.producer || entry.locator !== item.locator || item.coverage !== 'complete' || !item.path ||
        !entry.required || !item.expectedSha256 || item.expectedSha256 !== entry.expectedSha256) return incomplete;
    if (entry.gap === 'altered') return { result: 'contradicted', reason: 'The owned input bytes differed from the declared digest at handoff.' };
    if (entry.gap || !entry.artifact || !pathWithin(root, entry.artifact.path)) return incomplete;
    let bytes: Buffer;
    try { bytes = verifyReviewBytes(store.dataRoot, entry.artifact); }
    catch { return incomplete; }
    if (entry.artifact.sha256 !== item.expectedSha256)
        return { result: 'contradicted', reason: 'The retained comparison differed from the accepted digest.' };
    return bytes;
}

/** Writer adoption installs the handoff and accepts the result in one transaction. A later review
 * finding, ownership gap in a different input or merge says nothing about these comparison bytes. */
export function observeComparisonInputs(store: Store, subject: LearningSubject, eventId: string, value: unknown): void {
    if (!store.state.knowledge?.enabled || subject.kind !== 'job') return;
    const jobs = store.state.coordination?.jobs?.filter(item => item.id === subject.id);
    if (jobs?.length !== 1) return;
    const [job] = jobs, writer = job.technicalReviewWriter;
    if (!writer || !/^[A-Za-z0-9-]+$/.test(writer.attempt) || job.head !== writer.candidate.head) return;
    const step = job.steps[writer.step];
    if (step?.stage !== 'implement' || step.result.outcome !== 'passed' || step.result.commit !== job.head ||
        !step.result.expectedReviewInputs?.length || digest(step.result) !== writer.resultSha256 ||
        digest(value) !== writer.resultSha256 || writer.savedResult.sha256 !== writer.resultSha256) return;
    const assignmentId = writer.attempt;
    try { verifyReviewBytes(store.dataRoot, writer.savedResult); }
    catch { return; }
    const inputSha256 = digest([writer.candidate.head, writer.candidate.checkoutSha256, step.result.expectedReviewInputs]);
    const assignment = { subject, eventId, assignmentId, resultSha256: writer.resultSha256 };
    const source = 'writer-handoff:' + digest(writer);
    const root = resolve(store.dataRoot, 'sessions', writer.attempt);
    let availability: CheckResult = { result: 'confirmed', reason: 'Every declared comparison matched its independently rehashed handoff file.' };
    const windows: (CheckResult & { inputSha256: string; change: string })[] = [];
    for (const [index, item] of step.result.expectedReviewInputs.entries()) {
        const checked = checkInput(store, writer, root, item, index);
        if (!Buffer.isBuffer(checked)) {
            if (availability.result === 'confirmed' || (availability.result === 'unknown' && checked.result === 'contradicted'))
                availability = checked;
            continue;
        }
        const endpoints = /^https:\/\/(?:github\.com|api\.github\.com\/repos)\/[\w.-]+\/[\w.-]+\/compare\/([a-f0-9]{40})\.\.\.([a-f0-9]{40})$/.exec(item.locator);
        if (!endpoints) continue;
        let raw: unknown;
        try { raw = JSON.parse(checked.toString('utf8')); }
        catch { /* The retained comparison is unreadable as JSON. */ }
        windows.push({ change: digest([endpoints[1],endpoints[2]]), inputSha256: digest([inputSha256, item.locator, item.expectedSha256]),
            ...checkUpstreamWindow(endpoints[1], endpoints[2], raw) });
    }
    recordObservedAction(store, handoff, { ...assignment, inputSha256, source, delivery: { head:job.head, change:digest(step.result.expectedReviewInputs.map(i=>i.expectedSha256).sort()) }, ...availability });
    recordObservedActions(store, range, assignment, windows.map(({change,...window}) => ({ ...window, source, delivery:{head:job.head,change} })));
}
