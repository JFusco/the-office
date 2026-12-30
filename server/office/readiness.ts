import type { OfficeEntry } from '../scheduling/scheduled-work';
import { azureInventoryMatchesProject, githubInventoryMatchesProject, type ProgressionItem, type ProjectReadiness } from '../../src/shared';
import { repairWaitFor } from '../incidents/repair/repair-wait';
import { blockedCauses } from './blocked-causes';
export function projectReadiness(entry: OfficeEntry, progression: ProgressionItem[], now = Date.now(), ownership?: {
    observedAt: string;
    fresh: boolean;
    complete: boolean;
}): ProjectReadiness {
    const { store } = entry, { project, state } = store;
    const matches = project.provider === 'github'
        ? githubInventoryMatchesProject({ project, github: state.github })
        : azureInventoryMatchesProject({ project, azure: state.azure });
    const provider = matches ? state[project.provider] : undefined;
    return { projectId: store.project.id, persistence: 'ready', ownershipObservedAt: ownership?.observedAt || '', ownershipFresh: !!ownership?.fresh && ownership.complete, providerAgeMs: provider?.observedAt ? Math.max(0, now - Date.parse(provider.observedAt)) : null,
        runnable: progression.filter(item => item.eligibility.state === 'runnable').length, blocked: progression.filter(item => item.eligibility.state === 'blocked').length, blockedCauses: blockedCauses(progression, item => item.work.projectId === store.project.id && !!repairWaitFor(store.state, item.work, item.stage, new Date(now))),
        waiting: progression.filter(item => item.eligibility.state === 'waiting').length, running: progression.filter(item => item.eligibility.state === 'running').length,
        stall: [store.state.scheduler, ...Object.values(store.state.schedulerLanes || {})].some(lane => (lane?.undispatchedCycles || 0) >= 2), publishingBacklog: store.state.coordination?.time?.entries.filter(entry => ['pending', 'posting', 'uncertain'].includes(entry.status)).length || 0,
        stopping: store.state.workLog?.filter(work => work.status === 'stopping').map(work => work.id) || [], scheduler: store.state.scheduler, schedulerLanes: store.state.schedulerLanes };
}
