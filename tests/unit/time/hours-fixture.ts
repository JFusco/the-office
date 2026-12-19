import { canonicalDigest } from '../../../server/github/identity/route-entry';
import { changeDigest } from '../../../server/github/identity/write-boundary';
import { hoursHistory, hoursCorrectionId } from '../../../server/time/hours-history';
import type { EffectIntent } from '../../../src/contracts/work';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { timeLedger } from '../../../server/time/time-accounting';
import type { WorkTime } from '../../../src/shared';
import type { TimePublication } from '../../../src/contracts/timing';
import type { command } from '../../../server/workers/process';

/** One day advanced between the first miss and the retry. The reader cannot write. */
export function hoursFixture() {
    const project = {
        id: 'library', name: 'Library', provider: 'github' as const, repo: '/repo', repository: 'example/library', target: 'main',
        githubProject: { owner: 'example', number: 3, url: 'https://github.com/users/example/projects/3' },
    };
    const store = new Store(':memory:', project, '.', { now: () => new Date('2026-12-01T16:00:00Z'), monotonic: () => 0 });
    store.state.coordination = coordination();
    const ledger = timeLedger(store);
    const key = 'GH-123', date = '2026-12-01', entryId = `${key}:${date}`;
    ledger.activatedAt = '2026-11-20T00:00:00Z';
    function addWork(id = 'later', seconds = 900, startedAt = '2026-12-01T14:40:00Z') {
        const endedAt = new Date(Date.parse(startedAt) + seconds * 1000).toISOString();
        const work: WorkTime = {
            id, ticket: key, role: 'lead', task: '', stage: 'implement', requestId: '', sessionId: '', provider: 'codex', model: '',
            effort: '', status: 'completed', startedAt, endedAt, lastHeartbeatAt: endedAt, elapsedMs: seconds * 1000,
            queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '',
        };
        (store.state.workLog ??= []).push(work);
        return work;
    }
    addWork('original', 1800, '2026-12-01T13:55:00Z');
    ledger.entries = [{ key, id: entryId, date, seconds: 1800, revision: 3, status: 'uncertain', sourceIds: ['original'], url: '', detail: '' }];
    ledger.baselines = { [key]: { baseline: 0, lastWritten: 0.25, itemId: 'ITEM' } };
    const publication = (id: string, status: TimePublication['status'], at: string, revision: number, hours: number): TimePublication => ({
        id, projectId: project.id, key, provider: 'github', status, itemId: 'ITEM', fieldId: 'FIELD', worklogId: '', baseline: 0,
        previousValue: revision === 1 ? null : 0.25, intendedValue: hours, covered: [{ id: entryId, revision, seconds: hours * 3600 }],
        payload: { project: 'BOARD', item: 'ITEM', field: 'FIELD', hours }, createdAt: `${date}T${at}:00.000Z`, detail: '',
    });
    const previous = publication('previous', 'verified', '14:00', 1, 0.25);
    const first = { ...publication('first', 'not-landed', '14:10', 2, 0.375), notLanded: { by: 'office', at: '2026-12-01T14:20:00.000Z' } };
    const retry = {
        ...publication('retry', 'uncertain', '14:30', 3, 0.5), readbackAt: '2026-12-01T14:40:00.000Z',
        readbackNote: `A second hours write in a row for ${key} never landed (board still 0.25h); the Office resends only once. Reconcile by hand.`,
    };
    ledger.publications = [previous, first, retry];
    store.save();

    const board = { value: 0.25, updatedAt: '2026-12-01T14:00:03Z', canUpdate: true };
    const page = <T>(value: T) => ({ nodes: [value], pageInfo: { hasNextPage: false } });
    const response = () => ({
        viewer: { login: OPERATOR_LOGIN }, user: { projectV2: { id: 'BOARD', closed: false, viewerCanUpdate: board.canUpdate,
            fields: page({ id: 'FIELD', name: 'Time Spent (Hours)', dataType: 'NUMBER' }) } },
        node: { id: 'ITEM', isArchived: false, project: { id: 'BOARD' },
            content: { number: 123, repository: { nameWithOwner: 'example/library' } },
            fieldValues: page({ field: { id: 'FIELD' }, number: board.value, updatedAt: board.updatedAt }) },
    });
    const execute: typeof command = async (program, args, options) => {
        const { query, variables } = JSON.parse(options!.input!);
        if (program !== 'gh' || args.join(' ') !== 'api graphql --input -' || !options?.readOnly || !query.startsWith('query')
            || !query.includes('viewerCanUpdate') || !query.includes('updatedAt') || !query.includes('isArchived')
            || variables.item !== 'ITEM' || variables.owner !== 'example' || variables.number !== 3) throw new Error('Unexpected provider call');
        return JSON.stringify({ data: response() });
    };
    return { store, ledger, entryId, addWork, previous, first, retry, board, response, execute };
}

/** Reconstruct an earlier, already dispatched correction. These fixtures never send a write. */
export function savedProof({ store, entryId, board }: ReturnType<typeof hoursFixture>) {
    const { target, digest } = hoursHistory(store, entryId)!;
    return { ...target, fieldUpdatedAt: board.updatedAt, fingerprint: canonicalDigest([digest, board.updatedAt]) };
}

export function restoreCorrection(store: Store, payload: ReturnType<typeof savedProof>) {
    const { projectId, publicationId, key, boardId, fieldId, repository } = payload;
    const id = hoursCorrectionId(store, publicationId), operation = 'github-hours-correction';
    const at = store.clock.now().toISOString();
    const effect: EffectIntent = {
        id, operation, target: key, attemptId: publicationId,
        work: { projectId, kind: 'reconciliation', id: 'time:' + key },
        authorization: 'approved-hours:' + payload.fingerprint, payload,
        expectedState: { value: payload.previousValue, updatedAt: payload.fieldUpdatedAt },
        createdAt: at, dispatchedAt: at, verifiedAt: '', status: 'uncertain', receipt: null, error: '', elapsedMs: 0,
    };
    effect.writer = {
        login: OPERATOR_LOGIN, principal: 'operator', operation: 'board-field', projectId, repository, grant: { kind: 'operator' },
        binding: { adapter: operation, target: key, board: boardId, field: fieldId, expectedDigest: changeDigest(effect) },
    };
    store.putEffect(effect);
}
