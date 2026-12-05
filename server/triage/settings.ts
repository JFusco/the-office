import { z } from 'zod';
import type { OfficeProject, Coordination } from '../../src/shared';
import { projectListScope } from '../jira-azure/intake-scope';
import { jiraBinding } from '../office/project-bindings';
import { HISTORICAL_ASSIGNEE } from '../github/identity/human-default-assignee';

export const TriageChange = z.discriminatedUnion('enabled', [
    z.object({ enabled: z.literal(false) }).strict(),
    z.object({ enabled: z.literal(true), assignee: z.string().trim().min(1).max(200) }).strict(),
]);

export function jiraTriageSource(binding: ReturnType<typeof jiraBinding>) {
    const [status, ...duplicates] = binding.statuses.intake.filter(row => row.name === 'To Do');
    if (!binding.account || !status?.id || duplicates.length)
        return { reason: 'Automatic triage requires one exact Jira To Do status binding.' };
    if (!binding.intakeListUrl)
        return { reason: 'Automatic triage requires verified Jira intake membership for this binding. This board has no authorized proof.' };
    try {
        projectListScope(binding);
        return { status };
    } catch (error) {
        return { reason: String(error) };
    }
}

export function initializeTriage(project: OfficeProject, state: Coordination) {
    if (state.backgroundActivatedAt === undefined)
        state.backgroundActivatedAt = state.enabled ? state.activatedAt : null;
    if (project.provider === 'azure') {
        const { reason } = jiraTriageSource(jiraBinding(project));
        if (reason) state.triageUnavailable = reason;
        else delete state.triageUnavailable;
    }
    if (state.triage) return;
    if (project.provider === 'github') {
        if (!project.githubProject) return;
        state.triage = { enabled: true, generation: 1, assignee: state.humanDefaultAssignee ?? HISTORICAL_ASSIGNEE };
    } else {
        const jira = jiraBinding(project);
        if (!jira.account) return;
        state.triage = { enabled: true, generation: 1, assignee: jira.account };
    }
}

export function hasBackgroundAuthority(state: Coordination) {
    return state.triage && state.backgroundActivatedAt !== undefined ? state.backgroundActivatedAt !== null : state.enabled;
}
