import historicalProject from '../../src/contracts/historical-project.json' with { type: 'json' };
import type { BindingBlocks } from './project-binding-blocks';

type Entry = { id: string; provider: string; bindingBlocks?: BindingBlocks };

/** Each configured Jira project owns its ticket keys: each key comes from the historical or per-project binding. */
export function assertUniqueProjectKeys(projects: readonly Entry[]): void {
    const owners = new Map<string, string>();
    // Reserve the original project key first, so a clash is reported on the project that wrote the key.
    for (const project of [...projects].sort((a, b) => Number(b.id === historicalProject.id) - Number(a.id === historicalProject.id))) {
        if (project.provider !== 'azure') continue;
        const key = project.id === historicalProject.id ? historicalProject.key : project.bindingBlocks?.jira.projectKey;
        if (key === undefined) continue;
        const owner = owners.get(key);
        if (owner !== undefined) throw new Error(`Project "${project.id}": jira.projectKey is already used by project "${owner}"`);
        owners.set(key, project.id);
    }
}
