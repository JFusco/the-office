import { assertTargetBase } from '../acceptance/candidate-base';
import { HOST_ENVIRONMENT, LaunchQualificationRefusal, type QualificationEnvironment } from '../../workers/launch-qualification';
import { chainNeeds } from '../../workers/maintenance-launch';
import { chainQualified } from '../../workers/qualification/chain-qualification';
import { v2ChainRefusal } from '../acceptance/policy';
import { acceptedCandidateExpiry } from '../acceptance/handback';
import type { Agents } from '../../workers/agents';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { MaintenanceRun, WorkApproach } from '../../../src/shared';
import type { MaintenanceOwner } from './maintenance-effect';
import { UNREVIEWED_LINT_ISOLATION, type LintIsolation } from './lint-isolation';

/** What a weekly CMS run's #612 publication reads from its pump: the run, its directory and its replay position. */
export interface WeeklyContext {
    store: Store;
    agents: Pick<Agents, 'run'>;
    execute: typeof command;
    run: MaintenanceRun;
    root: string;
    /** The pump's cursor: the position the next step takes. */
    at: () => number;
    qualification: QualificationEnvironment;
    /** Whether candidate-defined draft lint may run; production refuses until its isolation is reviewed (`lint-isolation.ts`). */
    lintIsolation: LintIsolation;
}

export function weeklyContext(maintenance: { store: Store; agents: Pick<Agents, 'run'> & { qualification?: QualificationEnvironment }; execute: typeof command; lintIsolation?: LintIsolation }, run: MaintenanceRun, root: string, at: () => number): WeeklyContext {
    return { store: maintenance.store, agents: maintenance.agents, execute: maintenance.execute, run, root, at, qualification: maintenance.agents.qualification ?? HOST_ENVIRONMENT,
        lintIsolation: maintenance.lintIsolation ?? UNREVIEWED_LINT_ISOLATION };
}

/** A weekly run's writes belong to its maintenance claim; only a pause stops them beyond the shared ownership checks. */
export function cmsOwner(ctx: WeeklyContext, subject: string, issue?: number, selection?: { approach: WorkApproach; requireAcceptance?: boolean }): MaintenanceOwner {
    return { run: ctx.run, claim: 'maintenance', subject, issue, current: () => ctx.store.state.paused ? 'Project paused before a maintenance write' : undefined,
        ...(ctx.run.publicationVersion !== undefined && ctx.run.publicationVersion !== 1 ? { ...(!selection?.requireAcceptance ? { beforeFresh: () => assertTargetBase(ctx.store, ctx.run, ctx.execute) } : {}), qualification: () => {
            if (!selection) return new LaunchQualificationRefusal('publication', 'maintenance-v2-route', 'the fresh write has no selected approach');
            return weeklyChainRefusal(ctx, selection.approach,
                selection.requireAcceptance ? { subject, issue } : undefined) ?? ctx.lintIsolation();
        } } : {}) };
}

/** Every selected worker stage and the independent v2 capabilities, plus acceptance when the write acts on the proposal. */
export function weeklyChainRefusal(ctx: Pick<WeeklyContext, 'store' | 'run' | 'qualification'>, approach: WorkApproach, candidate?: { subject: string; issue?: number }): LaunchQualificationRefusal | undefined {
    const { store, run, qualification } = ctx;
    const version = run.publicationVersion ?? 1;
    if (version !== 1 && version !== 2)
        return new LaunchQualificationRefusal('publication', 'maintenance-v2-route', 'the selected publication version is unsupported');
    const blocked = chainQualified(store.dataRoot, chainNeeds(approach, version), qualification);
    if (blocked || version === 1) return blocked;
    const capability = v2ChainRefusal(store, run, qualification, candidate ? () => acceptedCandidateExpiry(store, run, candidate.subject, candidate.issue) : undefined);
    return capability ? new LaunchQualificationRefusal('publication', 'maintenance-v2-acceptance', capability) : undefined;
}

/** Whether the step saved at this position ran under the #612 contract. */
export const versionedAt = (ctx: Pick<WeeklyContext, 'run'>, position: number) =>
    [1, 2].includes(ctx.run.steps[position]?.publicationVersion ?? 0);
