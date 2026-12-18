import { lstatSync, mkdirSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import type { StageResult, TicketJob } from '../../../../src/shared';
import { digest, ownedPath, rootArtifact, sha } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { requireDeliveryAuthority } from '../../harness/delivery-authority';

const ticketRoot = (store: Store, job: TicketJob) => resolve(store.dataRoot,'ticket-work',job.id);

/** The original checked step stays immediately before the resumed result, which acceptance appends before validation. */
export function originalWikiChecks(store: Store, job: TicketJob, local: string, appended?: StageResult) {
    const step = job.steps.at(appended && job.steps.at(-1)?.result === appended ? -2 : -1);
    if (!step || step.stage !== 'update-base' || step.result.outcome !== 'passed' || step.result.commit !== local ||
        step.result.worktree !== job.worktree || step.result.branch !== job.branch || step.result.prId !== job.pr)
        throw Error('The original checked wiki step changed');
    const root = ticketRoot(store,job);
    ownedPath(store,root);
    const files = step.result.evidence.filter(e => e.kind === 'checks' && e.commit === local && e.path)
        .map(e => rootArtifact(root,e.path));
    if (!files.length || files.some(f => f.sha256 === sha(''))) throw Error('The original wiki checks must be nonempty');
    return digest([step,files]);
}

function writerScope(store: Store, job: TicketJob) {
    const {claim} = requireDeliveryAuthority(store,job);
    if (claim?.work.kind !== 'delivery' || claim.stage !== 'update-base' || !job.baseRefreshResume?.wikiBase)
        throw Error('The active wiki writer claim is required');
    const root = ticketRoot(store,job);
    ownedPath(store,root);
    return {dir:resolve(root,'wiki-checks-'+claim.id),start:Date.parse(claim.claimedAt)};
}

/** Never reuse a directory from another claim or a previous dispatch. */
export function createWikiChecks(store: Store, job: TicketJob) {
    const {dir} = writerScope(store,job);
    mkdirSync(dir,{mode:0o700});
    return dir;
}

export function verifyWriterChecks(store: Store, job: TicketJob, result: StageResult) {
    const {dir,start} = writerScope(store,job);
    ownedPath(store,dir);
    const created = lstatSync(dir).birthtimeMs;
    const files = result.evidence.filter(e => e.kind === 'checks' && e.commit === result.commit && e.path);
    const invalid = () => Error('The new head requires fresh nonempty developer checks from this writer claim');
    if (result.outcome !== 'passed' || !files.length) throw invalid();
    return digest(files.map(e => {
        if (!e.path.startsWith(dir+sep) || !(Date.parse(e.observedAt) >= start)) throw invalid();
        const file = rootArtifact(dir,e.path), stat = lstatSync(file.path);
        if (file.sha256 === sha('') || stat.nlink !== 1 || stat.birthtimeMs < created) throw invalid();
        return [e,file];
    }));
}
