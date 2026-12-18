import { vi } from 'vitest';
import { laterBoardPreflight, stopped } from './later-board-preflight';
import { BASE, HEAD } from './fake-github';
import { enqueueMissedBoard } from '../../../../server/scheduling/missed-board-request';
import { boardPreflightCandidate } from '../../../../server/delivery/recovery/board-preflight';

export async function missed() {
    const edit = '2026-12-01T15:00:02Z';
    const events = ['In review', 'Block'].map((status, i) => [{ id: 'move-' + i, createdAt: edit, status,
        __typename: 'ProjectV2ItemStatusChangedEvent', project: { id: 'project' }, actor: { login: 'JFusco' }, wasAutomated: false }]);
    const x = await laterBoardPreflight(subject => events[subject === 'issue' ? 0 : 1]);
    const { store, issue, pr } = x, job = x.job(), row = job.boardUpdates!.pop()!;
    const effect = store.getEffect(row.uncertainEffect!)!;
    vi.setSystemTime(Date.parse(stopped) + 3600000);
    issue.status = 'review';
    pr.status = 'block';
    issue.editedAt = pr.editedAt = edit;
    for (const card of [issue, pr]) {
        const key = 'park:prior:lane:' + card.id;
        store.putEffect({ ...effect, id: 'harness:' + job.id + ':' + key, status: 'verified', error: '',
            createdAt: '2026-12-01T15:00:00Z', dispatchedAt: '2026-12-01T15:00:01Z', verifiedAt: '2026-12-01T15:00:03Z',
            expectedState: { key }, target: 'project:' + card.id,
            payload: { item: card.id, option: card.status, field: 'status', project: 'project', head: HEAD },
            receipt: { item: card.id, option: card.status } });
        job.boardUpdates!.push({ ...row, status: 'verified', stage: 'lead-pr', at: '2026-12-01T15:00:00Z',
            uncertainEffect: undefined, target: card === issue ? 'In review' : 'Block', item: card.id, option: card.status });
    }
    job.boardUpdates!.push(row);
    job.stoppedCard = { id: 'episode', stage: job.stage, reason: job.detail, repository: store.project.repository,
        stop: JSON.stringify([job.stage, job.head, job.stop!.at]), phase: 'pending',
        route: { project: 'project', field: 'status', item: issue.id, source: 'review', block: 'block' } };
    store.save();
    const selection = { preflight: boardPreflightCandidate(store, job)!.id, effect: effect.id, target: BASE };
    const admit = () => enqueueMissedBoard(store, job.key, HEAD, selection);
    return { x, job, effect, row, admit, events, selection };
}
