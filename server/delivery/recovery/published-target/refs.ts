import { originalGit, type Execute } from '../../publication/original-git';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { remoteRefs } from '../../publication/marker-publication';
import { publishedOwnership } from './ownership';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';

export class PublishedTargetMoved extends Error {}

export async function descendantTarget(store: Store, base: string, target: string, execute: Execute) {
    if (base === target) return;
    const pair = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/compare/${base}...${target}`, '--jq',
        '{base:.base_commit.sha,common:.merge_base_commit.sha,status}'], {cwd:store.project.repo,readOnly:true,timeout:60000}));
    if (pair.base !== base || pair.common !== base || pair.status !== 'ahead') throw new Error('The target advance is unverified');
}

/** Check original Git parents locally, and both live provider branches independently of GitHub's cached PR base. */
export async function episodeRefs(store: Store, job: TicketJob, execute: Execute, integrated?: string) {
    const episode = job.publishedTargets!.at(-1)!, input = episode.input;
    const {pr, fingerprint} = await publishedOwnership(store, job, execute, input.owner);
    if (episode.ownership !== fingerprint || pr.head.sha !== input.published)
        throw new Error('The admitted issue or published PR changed');
    const head = integrated || input.baseline, git = originalGit(execute, job.worktree);
    await verifyRepairCandidate(store.project, {...job,head}, execute);
    await git(['merge-base','--is-ancestor',input.published,head]);
    if (integrated && (await git(['show','-s','--format=%P',integrated,'--'])).trim() !== input.baseline + ' ' + input.target)
        throw new Error('The reviewed merge has different parents');
    const refs = await remoteRefs(execute,job,store.project.target);
    if (refs.candidate !== input.published) throw new Error('The published branch changed');
    if (refs.target !== input.target) {
        await descendantTarget(store,input.target,refs.target,execute);
        throw new PublishedTargetMoved('The authorized target advanced again');
    }
    if (![input.snapshot,input.target].includes(pr.base?.sha)) throw new Error('The provider PR base snapshot changed');
}
