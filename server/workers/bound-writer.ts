import { quotaRoute } from './quota/routing';
import type { QuotaObservation } from './quota/refusal';
import type { QuotaRoute } from './quota/routes';
import { isDeepStrictEqual } from 'node:util';
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Role, TicketJob } from '../../src/shared';
import { requireDeliveryAuthority } from '../delivery/harness/delivery-authority';
import { verifyRepairCandidate } from '../delivery/repairs/delivery-repairs';
import { checkRefreshClaim } from '../delivery/recovery/stale-draft/claim';
import { currentDeliveryOwnership, refreshDeliveryOwnership } from '../delivery/recovery/implementation/delivery-ownership';
import { LOCAL_BINDINGS } from '../office/config';
import { checkDirectory } from './bound-checks';
import type { Store } from '../store/store';
import { currentAssignment } from './assignment-context';
import type { command } from './process';
import { permittedWriterRoute, type WriterRoute } from './writer-route-config';

interface Options {
    ticket?: string; requestId?: string; stage?: string; cwd?: string; readOnly?: boolean;
    featureContext?: unknown; crossProjectRead?: boolean; slackSend?: boolean; officeQA?: boolean;
    resumeSession?: string; originalWorkId?: string; artifactsRoot?: string;
}
export interface BoundWriter {
    route: WriterRoute | QuotaRoute; claim: string; head: string; branch: string; cwd: string;
    episode: string | null; target?: string; outputs: string; outputIdentity: string;
}

export function requireFreshTargetWriterRoute(store: Store, job: Pick<TicketJob, 'id' | 'key' | 'pr'>, published: string) {
    const route = LOCAL_BINDINGS.delivery?.writerRoutes?.find(r => r.job === job.id || r.project === store.project.id && r.ticket === job.key);
    if (!permittedWriterRoute(route) || route.project !== store.project.id || route.repository !== store.project.repository ||
        route.ticket !== job.key || route.job !== job.id || route.stage !== 'update-base' || route.pr !== job.pr || route.acceptedHead !== published)
        throw new Error('The fresh target requires its configured original writer route');
    return route;
}

/** Caller-supplied labels can trigger a refusal. Only the current persisted scheduler claim grants the binding. */
export function boundWriter(store: Store, role: Role, opts: Options, profile: string, workerId: string, opening: boolean, quota?: QuotaObservation): BoundWriter | undefined {
    const assignment = currentAssignment(), claim = assignment?.claim;
    const freshJob = store.state.coordination?.jobs?.find(j => j.id === opts.requestId);
    const fresh = freshJob?.freshTarget;
    const freshWriter = fresh?.phase === 'writer' && role === 'developer' && opts.stage === 'github-update-base';
    if (freshWriter && (!claim || fresh.writerClaim !== claim.id || fresh.currentClaim !== claim.id))
        throw new Error('The fresh target writer requires its own new claim');
    const original = freshWriter ? requireFreshTargetWriterRoute(store, freshJob!, fresh.input.published) :
        LOCAL_BINDINGS.delivery?.writerRoutes?.find(r => r.job === claim?.work.id ||
            r.job === opts.requestId || r.project === store.project.id && r.ticket === opts.ticket);
    const route = original ?? (quota && quotaRoute(store,claim?.work.id,quota));
    if (!route) return;
    if (role !== 'developer' && claim?.stage !== route.stage && opts.stage !== 'github-' + route.stage) return;
    if (route.stage === 'implement' && role === 'developer' && opts.readOnly)
        throw new Error('A read-only release-marker correction requires its own provider disposition');
    const jobs = store.state.coordination?.jobs || [], job = jobs.find(j => j.id === route.job);
    if ((original && !permittedWriterRoute(original)) || !job || role !== 'developer' || !claim ||
        assignment?.lane !== 'delivery' || claim.lane !== 'delivery' || claim.work.kind !== 'delivery' ||
        claim.work.id !== route.job || claim.work.projectId !== route.project || claim.stage !== route.stage ||
        store.project.provider !== 'github' || store.project.id !== route.project || store.project.repository !== route.repository ||
        job.stage !== route.stage || opts.stage !== 'github-' + route.stage || opts.requestId !== job.id ||
        job.key !== route.ticket || opts.ticket !== job.key || profile !== 'github-native' || opts.readOnly ||
        opts.featureContext || opts.crossProjectRead || opts.slackSend || opts.officeQA || opts.resumeSession || opts.originalWorkId ||
        !job.worktree || opts.cwd !== job.worktree || !job.branch || !/^[0-9a-f]{40}$/.test(job.head || job.candidateBase || '') ||
        realpathSync(job.worktree) !== job.worktree || realpathSync(store.project.repo) === job.worktree ||
        opts.artifactsRoot !== resolve(store.dataRoot, 'ticket-work', job.id))
        throw new Error('The approved original writer route does not match the current assignment');
    requireDeliveryAuthority(store,job);
    const spent = store.state.workLog?.filter(w => w.claimId === claim.id && w.stage === opts.stage) || [];
    if (!opening ? spent.length !== 1 || spent[0].id !== workerId || spent[0].status !== 'running' : spent.length)
        throw new Error('This bound writer claim already has an execution');
    let episode: string | null = null;
    if (route.pr !== undefined) {
        if (job.pr !== route.pr || job.head !== route.acceptedHead || job.staleDraftRefresh || job.publishedTargets?.length || job.stoppedBaseUpdate)
            throw new Error('The approved ordinary PR and its original accepted head are required');
    } else if (route.stage === 'implement') {
        if (job.pr) throw new Error('This bound implementation must precede publication');
    } else {
        const grant = job.publishedTargets?.at(-1), refresh = job.staleDraftRefresh;
        if (!grant || !/^[a-f0-9]{64}$/.test(grant.id) || grant.supersededAt || grant.input.job !== job.id ||
            !refresh || refresh.writerClaim !== claim.id || refresh.completedAt || refresh.failure ||
            refresh.input.target !== grant.input.target || refresh.input.head !== grant.input.baseline)
            throw new Error('The original pending CMS integration and its writer claim are required');
        checkRefreshClaim({store,jobs},job);
        episode = grant.id;
    }
    const {outputs,outputIdentity} = checkDirectory(store,job.id,workerId,episode,opening);
    if (freshWriter) return {route:structuredClone(route),claim:claim.id,head:fresh.input.retained,target:fresh.input.target,
        branch:job.branch,cwd:job.worktree,episode:fresh.id,outputs,outputIdentity};
    return { route:structuredClone(route), claim:claim.id, head:(job.head || job.candidateBase)!, branch:job.branch, cwd:job.worktree, episode, outputs, outputIdentity };
}

export async function checkBoundWriter(store: Store, role: Role, opts: Options, profile: string, saved: BoundWriter, workerId: string, execute: typeof command, quota?: QuotaObservation) {
    await verifyRepairCandidate(store.project,{head:saved.head,branch:saved.branch,worktree:saved.cwd},execute);
    const options = {cwd:saved.cwd,readOnly:true,timeout:10000};
    if ((await execute('git',['rev-parse','--show-toplevel'],options)).trim() !== saved.cwd)
        throw new Error('The bound writer checkout root changed');
    const requireClearOwnership = (view: ReturnType<typeof currentDeliveryOwnership>) => {
        if (view.project !== store.project.id || view.key !== opts.ticket || !view.complete || !view.fresh || view.ownership?.status !== 'clear')
            throw new Error('Current complete session inventory must confirm clear ownership before the fresh writer launches');
    };
    if (saved.target !== undefined) requireClearOwnership(await refreshDeliveryOwnership());
    // One final Git snapshot covers HEAD, branch and dirtiness after the earlier asynchronous identity reads.
    const state = (await execute('git',['status','--porcelain=v2','--branch','--untracked-files=all'],options)).trimEnd().split('\n');
    if (!state.includes('# branch.oid ' + saved.head) || !state.includes('# branch.head ' + saved.branch) ||
        state.some(line => !line.startsWith('# '))) throw new Error('The bound delivery writer changed before dispatch');
    if (saved.target !== undefined) requireClearOwnership(currentDeliveryOwnership());
    if (!isDeepStrictEqual(saved,boundWriter(store,role,opts,profile,workerId,false,quota)))
        throw new Error('The bound delivery writer changed before dispatch');
}
