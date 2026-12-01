import { admittedCandidateBase } from '../acceptance/candidate-base';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { checksPolicy, isolatedEditorPolicy, offlineEditorPolicy, readerPolicy, type MaintenanceCandidateBinding, type MaintenanceLaunchPolicy } from '../../workers/maintenance-launch';
import { maintenanceEnrollment, maintenanceVersionMatches } from '../../workers/maintenance-version';
import { LaunchQualificationRefusal } from '../../workers/launch-qualification';
import { v2ChainRefusal } from '../acceptance/policy';
import { currentEditorAttempt } from '../acceptance/attempt';
import type { MaintenanceRun, Role } from '../../../src/shared';
import type { Store } from '../../store/store';

export interface VersionedLaunch { policy: MaintenanceLaunchPolicy; scratch?: string; readOnly: boolean; assertCurrent?: () => void }

/** Preserve v1 launch policies and stamp v2 stages from the persisted CMS enrollment. */
export function withVersionedPolicy(store: Store, run: MaintenanceRun, stage: string, role: Role, launch: VersionedLaunch, editorAttemptId?: string): VersionedLaunch {
    if (run.publicationVersion === undefined || run.publicationVersion === 1) return launch;
    const enrollment = maintenanceEnrollment(store.project.id, run);
    if (!enrollment) throw new LaunchQualificationRefusal(stage, 'maintenance-v2-route', 'the CMS run has no bound v2 enrollment');
    const policy = launch.policy.kind === 'editor' ? offlineEditorPolicy(launch.policy, enrollment, editorAttemptId ?? '') : { ...launch.policy, version: 2 as const, enrollment };
    if (!maintenanceVersionMatches(store.project.id, run, stage, role, policy))
        throw new LaunchQualificationRefusal(stage, 'maintenance-v2-route', 'the stage, role and policy do not match the selected v2 route');
    const assertCurrent = () => {
        const owner = store.state.maintenance?.runs.filter(entry => entry.id === run.id);
        const refusal = store.state.paused || run.status !== 'working' || owner?.length !== 1 || owner[0] !== run
            ? 'the enrolled run is no longer working' : v2ChainRefusal(store, run);
        if (refusal) throw new LaunchQualificationRefusal(stage, 'maintenance-v2-acceptance', refusal);
        if (policy.kind === 'editor') {
            const matches = run.publication?.candidates.filter(candidate => candidate.editor?.worktree === policy.cwd &&
                candidate.acceptance?.currentAttempt === policy.attemptId) ?? [];
            if (matches.length !== 1 || matches[0].candidate?.base !== admittedCandidateBase(store, run) || currentEditorAttempt(store, run, matches[0], run.steps.length).workerId)
                throw new LaunchQualificationRefusal(stage, 'maintenance-v2-route', 'the exact v2 editor attempt no longer admits a fresh launch');
        }
    };
    assertCurrent();
    return { ...launch, policy, assertCurrent };
}

/** A fresh private scratch for one editor or checks assignment, outside Office data and every checkout. */
export function allocateScratch(root = resolve(tmpdir(), 'office-maintenance')): string {
    mkdirSync(root, { recursive: true, mode: 0o700 });
    return mkdtempSync(resolve(root, 'assignment-'));
}

/**
 * The explicit launch policy each weekly CMS stage and Brain's diagnosis runs with under the #612 contract. Content
 * and review stages read; the proposal editor edits and commits only in its private clone (`binding`), handing back to
 * the real candidate `source` (`editor-clone.ts`); independent QA runs checks against the bound candidate. New content
 * calls pass `readOnly: true`, so the historical profile mapping stays.
 */
export function stageLaunch(stage: string, repo: string, binding?: MaintenanceCandidateBinding, browser = false, scratchRoot?: string,
    source?: { gitCommonDir: string; worktree: string }): VersionedLaunch {
    const scratch = () => { if (!binding) throw new Error(`${stage} needs its owned candidate`); return allocateScratch(scratchRoot); };
    switch (stage) {
        case 'vendor-review': case 'proposal-issue': case 'maintenance-blocker':
            return { policy: readerPolicy(repo), readOnly: true };
        case 'proposal-plan': case 'proposal-plan-review':
            return { policy: readerPolicy(binding?.worktree ?? repo), readOnly: true };
        case 'proposal-review': case 'draft-pr':
            if (!binding) throw new Error(`${stage} needs its owned candidate`);
            return { policy: readerPolicy(binding.worktree), readOnly: true };
        case 'proposal': {
            // The shared-Git editor is never launched: only its private clone, bound to the real candidate it hands back to.
            if (!source) throw new Error('The editor launches only in its private clone');
            const owned = scratch();
            return { policy: isolatedEditorPolicy(binding!, source), scratch: owned, readOnly: false };
        }
        case 'package-verification': case 'browser-verification': {
            const owned = scratch();
            return { policy: checksPolicy(binding!, browser), scratch: owned, readOnly: false };
        }
        default:
            throw new Error(`No #612 launch policy is defined for ${stage}`);
    }
}
