const evidence = ['issue', 'pr', 'runs', 'checks', 'releases', 'history', 'changes'] as const;
type Source = typeof evidence[number];
export type Tool = 'read' | 'command' | `read:${Source}`;
type Operation = { tool: Tool; arg: string };
export const turnsPerWake = 6;
const isSource = (value: unknown): value is Source => evidence.some(name => name === value);

/** One read per original turn, now spendable together. A page or command can depend on earlier results. */
export function readPlan({ read, command }: { read: string; command: string }, remaining: number) {
    const operations: Operation[] = [];
    const names = read ? read.split(',').map(name => name.trim()) : [];
    if (names.length > remaining) throw Error('Investigation read allowance exhausted');
    if (names.length > 1) {
        if (command || !names.every(isSource) || new Set(names).size !== names.length)
            throw Error('Expected distinct independent evidence reads');
        for (const arg of names) operations.push({ tool: `read:${arg}`, arg });
        return { operations, count: names.length, group: { readGroup: names } };
    }
    if (read) operations.push({ tool: 'read', arg: read });
    if (command) operations.push({ tool: 'command', arg: command });
    return { operations, count: names.length, group: {} };
}

/** Historical read strings were a single request, even if they contained a comma. */
export function requestedTools(note: Record<string, unknown>): Tool[] {
    if (Array.isArray(note.readGroup) && note.readGroup.length && note.readGroup.every(isSource))
        return note.readGroup.map(name => `read:${name}` as const);
    return (['read', 'command'] as const).filter(tool => note[tool]);
}

export function investigationBudget(turn: number, remaining: number, limits: { timeout: number; inactivityTimeout: number }) {
    return `Including this turn, ${turnsPerWake - turn} model turns and ${remaining} reads remain this wake. ` +
        `Per turn: ${limits.timeout / 1000}s total, ${limits.inactivityTimeout / 1000}s without stdout, 0 retries after launch. ` +
        'Stop with a partial finding and next action at the limit. The Office schedules any continuation from saved evidence.';
}
