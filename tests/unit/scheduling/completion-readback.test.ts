import { afterEach, test, expect } from 'vitest';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../delivery/support/fake-github';
import type { StageResult } from '../../../src/shared';

afterEach(cleanupFakes);

test.each(['native', 'external'])('%s closeout is terminal only for the same issue, pull, receipt and merge', kind => {
    const f = fakeGitHub(), { store } = f, pr = 31, pull = 'https://github.com/' + REPOSITORY + '/pull/' + pr;
    const job = f.candidate({ key: 'GH-5', status: 'completed', stage: 'closeout', mergeCommit: BASE, pr, prUrl: pull, head: HEAD });
    const native = kind === 'native', stage = kind + '-delivery-readback';
    const detail = native ? { native: { id: 'run' }, publication: { number: pr, headSha: HEAD, mergeCommit: BASE },
        issue: { url: f.issueUrl, state: 'closed', stateReason: 'completed' },
        board: { url: store.project.githubProject?.url, item: 'card', status: 'Done' } } :
        { closure: { id: 5, pr, head: HEAD, issue: f.issueUrl, pull, merge: BASE, closed: 'completed', states: [{ item: 'card', lane: 'Done' }] } };
    const receipt = { id: kind + '-delivery:' + job.id + (native ? ':run' : ''), action: stage,
        target: native ? pull : f.issueUrl, verified: true, uncertain: false, detail: JSON.stringify(detail) };
    job.steps.push({ stage, result: { outcome: 'passed', prId: pr, commit: native ? BASE : HEAD, receipts: [receipt] } as StageResult });
    const rows = () => deliveryTeamQueue(store, []);
    expect(pmQueueItems({ ...store.state, teamQueue: rows() })).toEqual([]);
    expect(writerOutbox(store, store.state, rows()).filter(a => a.status !== 'resolved')).toEqual([]);
    for (const change of [{ uncertain: true }, { verified: false }, { id: 'other' }, { target: 'other' },
        { detail: '{' }, { detail: receipt.detail.replace(BASE, HEAD) }]) {
        const saved = { ...receipt };
        Object.assign(receipt, change);
        expect(rows()[0].progress?.state).toBe('blocked');
        Object.assign(receipt, saved);
    }
    expect(f.state.calls).toEqual([]);
});
