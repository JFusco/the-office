import type { command } from '../workers/process';

/** The repository the Office itself is built from: the only one a repair issue or a fix may belong to. */
export const OFFICE_REPOSITORY = 'JFusco/the-office';

/** Only the Office's own checkout may treat its harness recommendations as project issues. */
export function officeImprovement(destination: string, projectId: string, repository: string) {
    return destination === 'office-harness' || repository === OFFICE_REPOSITORY && destination === projectId;
}

export const OFFICE_REPAIR_ROUTE = `Office repair intake owns this recommendation in ${OFFICE_REPOSITORY}. Match it to the repair incident before filing. Do not file in the source project.`;

/** A read-only GitHub CLI call, bounded; the answer is parsed JSON. */
export async function readGitHub<T>(execute: typeof command, args: string[]): Promise<T> {
    return JSON.parse(await execute('gh', args, { readOnly: true, timeout: 30_000 })) as T;
}
