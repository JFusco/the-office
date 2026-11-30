/** Undefined means the provider did not give complete assignment evidence. Bots cannot establish human ownership. */
export function issueAssignees(rows: unknown): string[] | undefined {
    if (!Array.isArray(rows) || rows.some(person => typeof person?.login !== 'string' || !person.login.trim())) return;
    return [...new Set<string>(rows.filter(person => person.type !== 'Bot' && !person.login.endsWith('[bot]')).map(person => person.login))];
}
