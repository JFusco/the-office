import { expect, test } from 'vitest';
import { ticketHistory } from '../../../../server/jira-azure/prompts/ticket-history';
import { sourceHistory } from '../../../../server/overlord/investigation/source-history';
import { prepareJiraQA } from '../../../../server/qa/prepare-assignment';
import type { Receipt, WorkTime } from '../../../../src/shared';
import { decision, jiraStore, ticket } from '../parking/fixtures';

test('settled transitions shrink while old findings, receipts and approval identities stay exact', () => {
    const { store } = jiraStore(), t = ticket();
    const write = { id: 'transition', action: 'jira-transition', target: t.key, verified: true, uncertain: false, detail: 'read back' };
    const passed = decision('', { outcome: 'passed', blocker: '', summary: 'redundant transition transcript', paidRuns: 0, receipts: [write] });
    t.progressUpdates = [{ stage: 'qa', at: '', target: 'QA', result: passed },
        { stage: 'retest', at: '', target: 'QA', result: decision('', { receipts: [{ ...write, id: 'missing', verified: false }] }) }];
    t.featureBinding = { featureId: 'feature', itemId: 'part', approvalId: 'approval', approvalDigest: 'original-digest' };
    t.qaHistory = [{ stage: 'qa', result: passed },
        { stage: 'qa', result: decision('', { paidRuns: 0, receipts: [{ ...write, id: 'old-unknown', uncertain: true }],
            findings: [{ id: 'F1', summary: 'unresolved', status: 'fixed', attempts: 1, expected: 'visible', actual: 'hidden' }] }) }];
    const before = structuredClone(t), context = ticketHistory(store, t, 'code-review');
    expect(context).toMatchObject({ commit: t.commit, featureBinding: t.featureBinding,
        progressUpdates: [{ result: { receiptIds: [write.id] } }, t.progressUpdates[1]],
        qaHistory: [{ result: { receipts: [{ id: 'old-unknown' }], findings: [{ id: 'F1', status: 'fixed' }] } }] });
    expect(JSON.stringify(context)).not.toContain(passed.summary);
    expect(t).toEqual(before);
});

test('the archive cannot resurrect superseded implementation receipts or hide an unrelated unsettled write', () => {
    const { store } = jiraStore(), t = ticket();
    const old = { id: 'replaced', action: 'implement', target: t.key, verified: false, uncertain: true, detail: 'old request' };
    const pending = { ...old, id: 'other' };
    t.implementationContinuation = { originalResult: decision('', { receipts: [old] }) } as NonNullable<typeof t.implementationContinuation>;
    t.qaHistory = [{ stage: 'qa', result: decision('', { receipts: [old, pending] }) }];
    t.results.implement = decision('');
    expect(ticketHistory(store, t).qaHistory?.[0].result.receipts).toEqual([old, pending]);
    t.results.implement.outcome = 'passed';
    expect(ticketHistory(store, t).qaHistory?.[0].result.receipts).toEqual([pending]);
    expect(t.qaHistory[0].result.receipts).toEqual([old, pending]);
});

test.each(['qa', 'retest'] as const)('a replaced %s capacity interruption stays historical in both projections', stage => {
    const { store, clock } = jiraStore(), t = ticket();
    t.stage = stage;
    const interrupted = (detail: string) => {
        const id = store.begin(t, stage);
        clock.advance(1000);
        const work = { id: 'worker-' + id, ticket: t.key, stage, status: 'failed', startedAt: clock.now().toISOString(),
            failure: { category: 'uncertain-effect', dispatched: true, detail } };
        clock.advance(1000);
        (store.state.workLog ??= []).push({ ...work, endedAt: clock.now().toISOString() } as WorkTime);
        const receipt: Receipt = { id, action: stage, target: t.key, verified: false, uncertain: true,
            detail: 'Worker did not return a verified final result' };
        const result = decision('', { summary: detail, resolution: null, receipts: [receipt] });
        t.results[stage] = result;
        store.finish(id, result);
        prepareJiraQA(store, t, stage, store.dataRoot);
        clock.advance(1000);
        return receipt;
    };
    const crash = interrupted('Worker connection lost after dispatch');
    const limited = interrupted('codex exited 1: You’ve hit your usage limit.');
    const unrelated = { ...crash, id: 'comment', action: 'jira-comment', detail: 'Unknown comment write' };
    t.qaHistory!.push({ stage, result: decision('', { receipts: [unrelated] }) });
    expect(sourceHistory(store, undefined, undefined, t).receipts).toContainEqual({ stage, receipt: limited });
    const retry = store.begin(t, stage);
    clock.advance(1000);
    const startedAt = clock.now().toISOString();
    clock.advance(1000);
    store.state.workLog!.push({ id: 'retry', ticket: t.key, stage, status: 'completed', executionStatus: 'completed',
        startedAt, endedAt: clock.now().toISOString() } as WorkTime);
    const passed = decision('', { outcome: 'passed', paidRuns: 0, resolution: null });
    store.finish(retry, passed);
    t.results[stage] = passed;
    t.stage = 'publish';
    const before = structuredClone(t);
    const context = ticketHistory(store, t, 'publish');
    const history = sourceHistory(store, undefined, undefined, t);
    const historical = [{ stage, commit: t.commit, attemptId: limited.id, disposition: 'replaced-after-capacity-interruption' }];
    expect(context.historicalQAInterruptions).toEqual(historical);
    expect(history.historicalQAInterruptions).toEqual(historical);
    expect(context.qaHistory?.flatMap(entry => entry.result.receipts)).toEqual([crash, unrelated]);
    expect(history.receipts).toEqual([{ stage, receipt: crash }, { stage, receipt: unrelated }]);
    expect(t).toEqual(before);
});
