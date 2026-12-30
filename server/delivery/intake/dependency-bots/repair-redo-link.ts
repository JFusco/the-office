import { isDeepStrictEqual } from 'node:util';
import type { BotRedo, DependabotAdoption, TicketJob } from '../../../../src/shared';
import { savedAuthor } from '../../../github/identity/office-authors';
import { restLogin } from '../../../github/pr-observation-shape';
import type { Store } from '../../../store/store';
import { projectGraphql, type Execute } from '../../board/project-graphql';
import { lostLinkStop, uniqueLinkOwner, verifiedLinkRedo, waitForLink } from '../../repairs/bot-redo/link-wait';
import { matchesRedo, type RedoPayload } from '../../repairs/bot-redo/ledger';
import { checkboxArgs } from '../../repairs/bot-redo/pin-courier-rebase';
import { closesIssue } from '../dependabot/link-pr';
import { dependabotPR, readRepo } from '../dependabot/qualify';
import { findTrackingIssue } from '../dependabot/tracking-issue';
import type { PullInventory } from '../shared-pr-inventory';
import { majorIdentityRefusal } from './major-lane';
import { pinCourierCommitsMatchHead, pinCourierIdentityRefusal, pinCourierVerifiedCommit } from './pin-courier';
import { PIN_COURIER_PR_QUERY } from './pin-courier-read';
import { editorMatches, LinkIdentityConflict, LinkSnapshotChanged, outstandingBodyEdit, relinkPinCourier, savedLinkBodyEdit } from './relink-pin-courier';

class UnlinkedReplacementConflict extends LinkIdentityConflict {
    constructor(message: string, readonly pull: any) { super(message); }
}

function qualification(store: Store, pull: any, commits: any[]) {
    return pinCourierIdentityRefusal(store, pull) || majorIdentityRefusal(pull, commits) ||
        (!commits.length || !commits.every(pinCourierVerifiedCommit) ? 'commits are not exclusively pin-courier authored and GitHub verified' : '');
}

/** Never combine the inventory head with commits or a description from a newer revision. */
async function readReplacement(store: Store, execute: Execute, record: DependabotAdoption, job: TicketJob, redo: BotRedo) {
    const [owner, name] = store.project.repository.split('/');
    const pull = await readRepo(store, execute, `pulls/${record.pr}`);
    if (pull.state === 'closed') return { pull, linked: false };
    const commits = await readRepo(store, execute, `pulls/${record.pr}/commits?per_page=100`, true);
    const graph = (await projectGraphql(store, execute, PIN_COURIER_PR_QUERY, { owner, name, number: record.pr })).repository?.pullRequest;
    const tracker = await findTrackingIssue(store, execute, record.pr, record.issue, 'pin-courier');
    const links = graph?.closingIssuesReferences;
    if (!graph?.id || graph.headRefOid !== pull.head?.sha || graph.body !== pull.body || !pinCourierCommitsMatchHead(pull, commits))
        throw new LinkSnapshotChanged('PR, commits and description do not agree on a current revision');
    const missingExactLink = links?.pageInfo?.hasNextPage === false && Array.isArray(links.nodes) &&
        !links.nodes.some((issue: any) => issue?.number === record.issue && issue.url === redo.issueUrl);
    const conflict = (message: string) => missingExactLink ? new UnlinkedReplacementConflict(message, pull) : new LinkIdentityConflict(message);
    if (!tracker?.nodeId || tracker.url !== redo.issueUrl || !Array.isArray(links?.nodes) || links.pageInfo?.hasNextPage !== false ||
        links.nodes.length > 1 || links.nodes.some((issue: any) => issue.number !== record.issue || issue.url !== tracker.url))
        throw conflict('Original tracking issue or native link identity changed');
    const refused = qualification(store, pull, commits);
    if (refused) throw conflict(refused);
    if (pull.state !== 'open' || pull.merged || pull.merged_at || pull.number !== record.pr || pull.html_url !== record.url ||
        graph.url !== record.url || graph.state !== 'OPEN' || pull.base?.repo?.full_name !== store.project.repository ||
        pull.head.ref !== redo.branch || record.majorBranch && record.majorBranch !== redo.branch ||
        !/^[a-f0-9]{40}$/.test(pull.head.sha))
        throw conflict('The original PR, branch or replacement head changed');
    if (missingExactLink && (!editorMatches(graph.editor) || !Number.isFinite(Date.parse(graph.lastEditedAt)))) {
        // GitHub can report our edit while the native association is absent. Require the exact written body.
        const editor = graph.editor;
        if (['User', 'Bot'].includes(editor?.__typename) && typeof editor.login === 'string' && editor.login && typeof pull.body === 'string') {
            const login = restLogin(editor, 'description editor');
            const checkbox = redo.effectId && verifiedLinkRedo(store, record, job, redo) ? store.getEffect<RedoPayload>(redo.effectId) : undefined;
            if (savedLinkBodyEdit(store, record, pull.head.sha, pull.body, login) || checkbox && savedAuthor(checkbox) === login &&
                isDeepStrictEqual(checkbox.payload.args, checkboxArgs(store.project.repository, record.pr, pull.body)))
                return { pull, linked: false, officeEdit: true };
        }
        throw conflict('Preserve a human or unknown edit to the PR description');
    }
    return { pull, linked: !missingExactLink };
}

/** This is a recheck of a verified request. It never adopts a new PR, tracker or board card. */
export async function repairRedoLinks(store: Store, execute: Execute, records: DependabotAdoption[], jobs: TicketJob[],
    pulls: any[], inventory?: PullInventory, underWay?: (record: DependabotAdoption) => boolean) {
    const handled = new Set<number>();
    for (const record of records) {
        if (!['adopted', 'blocked'].includes(record.status)) continue;
        const row = pulls.find(p => p.number === record.pr);
        if (jobs.some(j => j.pr === record.pr && j.key === 'GH-' + record.issue && j.mergeCommit)) {
            if (row) handled.add(record.pr);
            continue;
        }
        const job = jobs.find(j => j.stage === 'merge' && j.pr === record.pr && j.key === 'GH-' + record.issue &&
            !['cancelled', 'completed'].includes(j.status));
        const redo = job && record.redos?.find(r => verifiedLinkRedo(store, record, job, r));
        if (!job || !redo) {
            for (const changed of record.redos ?? []) {
                const wait = changed.linkWait;
                if (!wait || changed.settled || changed.closed) continue;
                const effect = changed.effectId && store.getEffect<RedoPayload>(changed.effectId);
                if (effect && effect.status === 'verified' && effect.dispatchedAt && effect.operation === 'github-pr-body' &&
                    effect.target === record.url && effect.work.id === effect.attemptId && effect.work.id === wait.job &&
                    effect.payload?.target === store.project.target && matchesRedo(store, record, changed, effect) &&
                    !jobs.some(j => j.id === effect.work.id && !['cancelled', 'completed'].includes(j.status))) {
                    delete changed.linkWait;
                    continue;
                }
                // A changed binding on a live delivery must not fall through to unbound relinking.
                if (row) {
                    handled.add(record.pr);
                    wait.conflict = true;
                    if (record.status !== 'blocked') {
                        record.status = 'blocked';
                        record.detail = 'The original Pin Courier delivery or redo binding changed during link repair.';
                        record.at = store.clock.now().toISOString();
                        store.emit('pin-courier-blocked', record.detail, 'pm', 'GH-' + record.issue);
                    }
                }
            }
            continue;
        }
        const repairableStop = () => lostLinkStop(job) || job.stage === 'merge' && job.status === 'watching';
        if (!repairableStop() && !redo.linkWait) continue;
        handled.add(record.pr);
        if (underWay && record.status === 'blocked' && !underWay(record)) continue;
        const guard = () => {
            if (!uniqueLinkOwner(jobs, store.state.coordination?.adoptions ?? [], job, record) ||
                !repairableStop() ||
                !['adopted', 'blocked'].includes(record.status) || !verifiedLinkRedo(store, record, job, redo))
                throw new LinkIdentityConflict('The delivery or original Pin Courier request changed or has ambiguous ownership');
        };
        const read = () => readReplacement(store, execute, record, job, redo);
        const recordMissingLink = ({ pull, linked }: Awaited<ReturnType<typeof read>>) => {
            if (pull.state === 'open' && !linked && pull.head.sha !== redo.sha)
                waitForLink(store, job, record, redo, pull);
        };
        let requalifying = false;
        try {
            // A stopped job can still own the redo even when its current detail is about something else.
            if (!repairableStop()) {
                if (!row && (await readRepo(store, execute, `pulls/${record.pr}`)).state === 'closed') handled.delete(record.pr);
                continue;
            }
            guard();
            // The usual long wait at the original head needs only the ordinary commits read.
            if (record.status === 'adopted' && job.status === 'watching' && row?.head?.sha === redo.sha &&
                closesIssue(row.body ?? '', record.issue) && !outstandingBodyEdit(store, record)) {
                const commits = await readRepo(store, execute, `pulls/${record.pr}/commits?per_page=100`, true);
                if (commits.at(-1)?.sha === redo.sha && !qualification(store, row, commits)) {
                    delete record.relinkError;
                    continue;
                }
            }
            const replacement = await read().catch(error => {
                if (!(error instanceof LinkIdentityConflict || error instanceof LinkSnapshotChanged)) throw error;
                inventory?.invalidate();
                return read();
            });
            guard();
            const { pull, officeEdit } = replacement;
            if (pull.state === 'closed') {
                inventory?.invalidate();
                if (!row) handled.delete(record.pr);
                continue;
            }
            if (row?.head?.sha !== pull.head.sha || row?.body !== pull.body) inventory?.invalidate();
            recordMissingLink(replacement);
            if (officeEdit) {
                delete record.relinkError;
                continue;
            }
            requalifying = record.status === 'blocked';
            if (requalifying) record.status = 'adopted';
            const headGuard = async () => {
                guard();
                const fresh = await read().catch(error => {
                    if (error instanceof LinkIdentityConflict) throw new LinkSnapshotChanged(error.message);
                    throw error;
                });
                guard();
                recordMissingLink(fresh);
                if (fresh.pull.state !== 'open' || fresh.pull.head.sha !== pull.head.sha)
                    throw new LinkSnapshotChanged('Replacement changed before link repair');
            };
            try {
                await relinkPinCourier(store, execute, record, { ...dependabotPR(pull), bot: 'pin-courier', branch: redo.branch },
                    jobs, headGuard, inventory, undefined, false, guard);
            } catch (error) {
                if (error instanceof LinkSnapshotChanged) {
                    inventory?.invalidate();
                    const fresh = await read();
                    guard();
                    if (fresh.pull.state === 'closed' && !row) handled.delete(record.pr);
                    recordMissingLink(fresh);
                }
                throw error;
            }
            delete record.relinkError;
            const wait = redo.linkWait;
            if (wait && (wait.conflict || !wait.restored)) {
                // Keep the same deadline in case the link drops before strict observation settles the redo.
                delete wait.conflict;
                wait.restored = true;
                store.save();
            }
            if (requalifying) {
                record.detail = `Pin Courier PR #${record.pr} qualified again for its original tracker #${record.issue}.`;
                record.at = store.clock.now().toISOString();
                store.emit('pin-courier-adopted', record.detail, 'pm', job.key);
            }
        }
        catch (error) {
            if (requalifying && record.status === 'adopted') record.status = 'blocked';
            const detail = `Pin Courier PR #${record.pr} could not be re-linked to #${record.issue}: ${String(error)}`;
            if (error instanceof LinkSnapshotChanged) inventory?.invalidate();
            if (error instanceof LinkIdentityConflict) {
                inventory?.invalidate();
                record.status = 'blocked';
                record.detail = detail;
                if (!redo.linkWait && error instanceof UnlinkedReplacementConflict && error.pull.head?.sha !== redo.sha &&
                    repairableStop() && verifiedLinkRedo(store, record, job, redo))
                    waitForLink(store, job, record, redo, error.pull, true);
                if (redo.linkWait) redo.linkWait.conflict = true;
            }
            if (record.relinkError !== detail) {
                record.relinkError = detail;
                store.emit('pin-courier-blocked', detail, 'pm', job.key);
            }
        }
    }
    return handled;
}
