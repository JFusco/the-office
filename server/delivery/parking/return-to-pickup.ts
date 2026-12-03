import { attemptedReturn, reconcileReturnComment, reconcileReturnLane, returnLaneTarget } from './read-return';
import { returnSelection } from './return-selection';
import { activeEffectId, harnessEffect } from '../harness/effect';
import { commentAuthor, readParkComment } from './park-comment';
import { openJobOwner } from '../intake/open-job-owner';
import { holdReason } from '../../office/project-holds';
import { resolveLane } from '../board/move-lane';
import { cardStatus, projectCards, setCardStatus, statusField, type Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';
import type { EffectIntent, TicketJob } from '../../../src/shared';

/** Why the harness is returning a parked card: `slug` names its marker and Effects, `label` its refusals. */
export interface PickupReturn { slug: string; label: string; body: (lane: string) => string }

/**
 * Moves a card the harness parked in Block back to the pickup lane, with one issue comment saying why;
 * `resumeParked` then resumes the job on a later poll. Both writes are Effects: one dispatch, settled by
 * read-back. Returns the board's name for the lane, or null when the card is no longer in Block, which
 * leaves a person's own move alone. A hold, a pause or a job that is no longer the published park stops it
 * before any write.
 */
export async function returnCardToPickup(store: Store, execute: Execute, job: TicketJob, lane: string, reason: PickupReturn): Promise<string | null> {
    const repository = store.project.repository, issueNumber = Number(job.key.slice(3)), attempt = job.steps.length;
    const selection = returnSelection(store,job);
    if (!selection.current()) throw new Error(`${reason.label} stopped: the parked job changed`);
    const technical = job.parked?.technicalReview;
    const authorizedLane = technical?.pickup ?? lane;
    const field = await statusField(store, execute), block = resolveLane(field, 'Block');
    const pickup = field.options.filter(option => option.name.trim().toLowerCase() === authorizedLane.trim().toLowerCase());
    if (pickup.length !== 1) throw new Error(`Project board needs exactly one "${lane}" Status option; found ${pickup.length}`);
    const card = (await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: issueNumber }]))[0];
    if (!card) throw new Error('Issue has no card on its configured board');
    const guard = async () => {
        selection.assertCurrent();
        if (technical && authorizedLane !== lane || store.state.paused || store.state.draining || holdReason(store.project, job.key) || job.status !== 'blocked' || !job.parked?.published)
            throw new Error(`${reason.label} stopped: the parked job changed`);
        if (!await openJobOwner(store, execute, job)) throw new Error(`${reason.label} stopped: the parked issue lost its admitted owners`);
        if (await cardStatus(store, execute, card.id, field.fieldId) !== block.id)
            throw new Error(`${reason.label} stopped: the card left Block`);
        selection.assertCurrent();
    };
    const marker = 'Office ' + reason.slug + ' ' + job.id + ':' + attempt;
    const key = reason.slug + '-comment:' + attempt;
    const commentId = () => activeEffectId(store, 'harness:' + job.id + ':' + key);
    const reconcileComment = async (effect: EffectIntent) => {
        if ((!attemptedReturn(effect) && effect.status !== 'verified') ||
            !await reconcileReturnComment(store, execute, job, reason.slug, effect))
            throw new Error('The original parked return comment is still unverified.');
    };
    const stored = store.getEffect<{ marker: string; body?: string; author?: string }>(commentId());

    const laneKey = reason.slug + '-lane:' + attempt;
    const matchesCurrentLane = (target: ReturnType<typeof returnLaneTarget>) =>
        target.project === field.projectId && target.item === card.id && target.field === field.fieldId && target.option === pickup[0].id;
    const savedLane = () => store.getEffect<Record<string, unknown>>(activeEffectId(store, 'harness:' + job.id + ':' + laneKey));
    const settleLane = async (effect: EffectIntent) => {
        const target = await reconcileReturnLane(store, execute, job, laneKey, effect);
        if (!target) throw new Error('The original parked return lane is still unverified.');
        selection.assertCurrent();
        return matchesCurrentLane(target) ? pickup[0].name : null;
    };
    const earlier = savedLane();
    if (attemptedReturn(earlier)) return settleLane(earlier);
    if (stored?.dispatchedAt) await reconcileComment(stored);
    // An owner returns a refused implementation to pickup. Prior return Effects above are read back only.
    if (job.parked?.refusalStep !== undefined) throw new Error('The refusal park requires owner pickup');
    if (await cardStatus(store, execute, card.id, field.fieldId) !== block.id) return null;

    const body = stored?.payload.body || marker + ': ' + reason.body(pickup[0].name);
    const author = stored?.payload.author || commentAuthor(store, commentId());
    const readComment = () => readParkComment(store, execute, { issue: issueNumber, marker, body, author }, store.getEffect(commentId())?.receipt);
    const comments = 'repos/' + repository + '/issues/' + issueNumber + '/comments';
    const findComment = async () => {
        if (technical || stored?.payload.body) return readComment();
        const pages = JSON.parse(await execute('gh', ['api', comments + '?per_page=100', '--paginate', '--slurp'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
        return pages.flat().find((item: any) => item.body?.includes(marker));
    };
    if (!stored?.dispatchedAt) {
        const existing = await findComment();
        const dispatched = store.getEffect(commentId());
        if (dispatched?.dispatchedAt) await reconcileComment(dispatched);
        else if (!existing)
            await harnessEffect(store, job, { key, operation: 'github-issue-comment', target: 'https://github.com/' + repository + '/issues/' + issueNumber,
                payload: stored?.payload ?? { marker, body, author }, guard, assertCurrent: selection.assertCurrent,
                dispatch: async () => {
                    await execute('gh', ['api', comments, '-f', 'body=' + body], { cwd: store.project.repo, timeout: 60000 });
                    return readComment();
                },
                readBack: readComment });
    }

    const readLane = async () => await cardStatus(store, execute, card.id, field.fieldId) === pickup[0].id ? { lane: pickup[0].name } : null;
    const current = savedLane();
    if (attemptedReturn(current)) return settleLane(current);
    if (current && !matchesCurrentLane(returnLaneTarget(store, job, laneKey, current)))
        throw new Error('The parked return differs from its original Status field evidence.');
    const payload = current?.payload ?? { project: field.projectId, item: card.id, field: field.fieldId, option: pickup[0].id, lane: pickup[0].name };
    await harnessEffect(store, job, { key: laneKey, operation: 'github-project-status', target: field.projectId + ':' + card.id, payload, guard, assertCurrent: selection.assertCurrent, board: field.projectId, field: field.fieldId,
        dispatch: async () => { await setCardStatus(store, execute, field.projectId, card.id, field.fieldId, pickup[0].id); return readLane(); },
        readBack: readLane });
    return pickup[0].name;
}
