import type { Coordinator } from '../scheduling/coordination';
import { jiraBinding } from '../office/project-bindings';
import { TriageChange, jiraTriageSource } from './settings';
import { triageAssignableUsers } from './assignable-users';

export async function configureTriage(coordinator: Pick<Coordinator, 'store' | 'state' | 'execute'>, input: unknown, check: () => void) {
    const { store, state, execute } = coordinator;
    const change = TriageChange.parse(input);
    const current = state.triage;
    if (!current) throw new Error('Automatic triage needs a configured board or Jira intake binding');
    let assignee = current.assignee;
    if (change.enabled) {
        if (store.project.provider === 'azure') {
            const { reason } = jiraTriageSource(jiraBinding(store.project));
            if (reason) throw new Error(reason);
        }
        const github = store.project.provider === 'github';
        const { users } = await triageAssignableUsers(store, execute, check, github ? undefined : change.assignee);
        const user = users.find(user => github ? user.value.toLowerCase() === change.assignee.toLowerCase() : user.value === change.assignee);
        if (!user) throw new Error('The selected human is unavailable for this project');
        assignee = user.value;
    }
    return store.transaction(() => {
        if (state.triage !== current) throw new Error('Project settings changed during validation');
        if (current.enabled === change.enabled && current.assignee === assignee) return current;
        const next = { enabled: change.enabled, assignee, generation: current.generation + 1,
            ...(current.github?.consumed && { github: { observed: {}, arrivals: {}, consumed: current.github.consumed } }) };
        state.triage = next;
        if (store.project.provider === 'github') state.humanDefaultAssignee = assignee;
        // Initialization establishes the background authorization before Settings can enable intake.
        if (next.enabled && !state.enabled) {
            state.enabled = true;
            state.activatedAt = store.clock.now().toISOString();
        }
        state.listener.nextCheckAt = '';
        store.emit('triage-configured', `Automatic triage ${next.enabled ? 'enabled' : 'disabled'}.`, 'pm');
        return next;
    });
}
