import type { TicketJob, WorkTime } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { subjectKey } from '../../../../src/contracts/incidents';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import { ordinaryWriterRestart, releaseFunds } from '../../attempts/restart-writer';
import { original } from '../attributed-writer/original';
import { attributionRefusal } from '../attributed-writer/subject';

const stopKinds = new Set([
    'provider-checks', 'pr-not-ready', 'source-closed', 'uncertain-effect', 'transient',
    'paused', 'hold', 'authority', 'release-marker', 'unclassified',
]);

export function savedStop(job: TicketJob) {
    const object = /^(?:Error: )?git exited 128: fatal: Not a valid commit name ([a-f0-9]{40})\s*$/.exec(job.detail)?.[1] ?? null;
    return {
        kind: job.stop && stopKinds.has(job.stop.kind) ? job.stop.kind : null,
        at: job.stop && Number.isFinite(Date.parse(job.stop.at)) ? new Date(job.stop.at).toISOString() : null,
        attributionRefused: job.detail === attributionRefusal,
        object,
    };
}

type EpisodeKey = 'project' | 'repository' | 'job' | 'key' | 'pr' | 'worker' | 'claim' | 'session' | 'oldHead' | 'head' | 'targetHead' | 'routeSha256';
type AttributionEpisode = { [Key in EpisodeKey]: Key extends 'pr' ? number : string };
export function adoptionTarget(
    store: Pick<Store, 'project'>, job: TicketJob, worker: WorkTime, retainedHead: string | undefined,
    episode: AttributionEpisode = original,
) {
    if (job.detail !== attributionRefusal || store.project.id !== episode.project || store.project.repository !== episode.repository ||
        job.id !== episode.job || job.key !== episode.key || job.pr !== episode.pr || job.head !== episode.oldHead ||
        retainedHead !== episode.head || worker.id !== episode.worker || worker.claimId !== episode.claim ||
        worker.sessionId !== episode.session || worker.writerRouteSha256 !== episode.routeSha256) return null;
    return episode.targetHead;
}

export function allowances(store: Store, job: TicketJob, worker: WorkTime) {
    const charged = conflictRefreshesUsed(job);
    const ordinary = ordinaryWriterRestart(job, worker, job.head);
    const grant = job.repairRelease;
    const spent = !!grant?.consumedAt && grant.subject === subjectKey({ projectId: store.project.id, kind: 'delivery', id: job.id }) &&
        grant.stage === job.stage && grant.accepted === job.head && job.writerRestarts?.some(restart =>
            restart.workId === grant.workId && restart.stage === grant.stage && restart.accepted === grant.accepted && restart.at === grant.consumedAt);
    return {
        freshTarget: 'requires-existing-authority',
        conflictRefresh: { charged, limit: MAX_BASE_UPDATES, exhausted: charged >= MAX_BASE_UPDATES, applicable: false },
        writerRestart: {
            recorded: ordinary?.attempts ?? null, ordinaryLimit: ordinary?.limit ?? null, applicable: false,
            release: spent ? 'consumed' : releaseFunds(store, job, worker.id, job.head) ? 'bound-to-this-worker' : grant ? 'unavailable' : 'absent',
        },
    } as const;
}
