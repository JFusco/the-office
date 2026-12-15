import type { DirectoryReads } from './directory-connection';
import { normalize, readProfile, searchIds, workspaceId } from './directory-evidence';

export interface RecipientInput {
    identity: string;
    email: string;
    mappings: string;
    workspace: string;
    bindings: readonly { targetId: string; workspaceId: string; confirmedAt: string }[];
}

const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function mappingFor({ identity, mappings }: RecipientInput) {
    const rows = mappings.split('\n').map(line => line.split('=').map(part => part.trim())).filter(parts => parts[0] === identity);
    if (rows.length > 1 || rows.some(parts => parts.length !== 2 || !parts[1]))
        throw new Error('Correct the duplicate or incomplete Slack People mapping.');
    return rows[0]?.[1] || '';
}

/** Search narrows the candidates. Only current profiles can establish a person match. */
export async function resolveRecipient(input: RecipientInput, directory: DirectoryReads) {
    const mapping = mappingFor(input);
    const email = mail.test(input.email.trim()) ? normalize(input.email) : '';
    if (!mapping && !email) throw new Error('Add a Slack People mapping or supply a provider email.');
    const expected = workspaceId(await directory.workspaces(), input.workspace);
    const ids = new Set<string>();
    for (const query of new Set([mapping, email].filter(Boolean))) {
        for (const id of searchIds(await directory.search(query))) ids.add(id);
    }
    const profiles = [];
    for (const id of ids) profiles.push(readProfile(await directory.profile(id), id));
    const mapped = normalize(mapping);
    const candidates = profiles.filter(p => !mapping || mail.test(mapped)
        ? p.email === (mapped || email)
        : p.names.some(name => normalize(name) === mapped));
    if (candidates.length !== 1) throw new Error('Slack recipient missing or ambiguous. Check the People mapping.');
    const person = candidates[0];
    if (email && profiles.some(p => p.id !== person.id && p.email === email))
        throw new Error('Provider email conflicts with the Slack People mapping.');
    if (!person.eligible || !person.emailVerified || person.organization !== normalize(input.workspace))
        throw new Error('Slack profile is ineligible or outside the configured organization.');
    const needsBinding = !person.workspace;
    if (!needsBinding && person.workspace !== expected) throw new Error('Slack profile belongs to another workspace.');
    if (needsBinding && (!email || person.email !== email)) throw new Error('Missing current provider email for Slack workspace confirmation.');
    checkWorkspaceBindings(input.bindings, person.id, expected, needsBinding);
    return { targetId: person.id, targetName: person.names[0], workspaceId: expected, ...(needsBinding && { needsBinding }) };
}

export function checkWorkspaceBindings(bindings: RecipientInput['bindings'], id: string, workspace: string, needsBinding: boolean) {
    const history = bindings.filter(b => b.targetId === id && Number.isFinite(Date.parse(b.confirmedAt)));
    if ((needsBinding && !history.length) || history.some(b => b.workspaceId !== workspace))
        throw new Error('Missing or conflicting same-user workspace confirmation.');
}
