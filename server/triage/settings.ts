import { z } from 'zod';
import type { OfficeProject, Coordination } from '../../src/shared';
import { jiraBinding } from '../office/project-bindings';
import { HISTORICAL_ASSIGNEE } from '../github/identity/human-default-assignee';

export const TriageChange = z.discriminatedUnion('enabled', [
    z.object({ enabled: z.literal(false) }).strict(),
    z.object({ enabled: z.literal(true), assignee: z.string().trim().min(1).max(200) }).strict(),
]);

export function initializeTriage(project: OfficeProject, state: Coordination) {
    if (state.backgroundActivatedAt === undefined)
        state.backgroundActivatedAt = state.enabled ? state.activatedAt : null;
    if (state.triage) return;
    if (project.provider === 'github') {
        if (!project.githubProject) return;
        state.triage = { enabled: true, generation: 1, assignee: state.humanDefaultAssignee ?? HISTORICAL_ASSIGNEE };
    } else {
        const jira = jiraBinding(project);
        if (!jira.account || jira.statuses.intake.filter(status => status.name === 'To Do').length !== 1) return;
        state.triage = { enabled: true, generation: 1, assignee: jira.account };
    }
}

export function hasBackgroundAuthority(state: Coordination) {
    return state.triage && state.backgroundActivatedAt !== undefined ? state.backgroundActivatedAt !== null : state.enabled;
}
