import { publicationClosingQuery, publishedClosingIssues } from '../intake/closing-issues';
import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { runtimeRevision } from '../../office/revision';
import { ghTransientStatus } from '../../scheduling/temporary-read';
import { currentAssignment } from '../../workers/assignment-context';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

export class FreshTargetPRPending extends Error {}

const executingRevision = runtimeRevision().hash;
export const publicationRuntimeHash = () => executingRevision;
/** `viewer` is the operator's start-of-draft read and stays valid in historical evidence; `repository` is the read an installation token can answer. */
type Read = 'pull-request' | 'issue-links' | 'issue-links-pages' | 'issue-comments' | 'viewer' | 'repository';
/** Reads that name no pull request or issue. */
export const accountRead = (read: string) => read === 'viewer' || read === 'repository';

/** The same fixed constructor is used to validate original command provenance during recovery. */
export function publicationReadArgs(repository: string, read: Read, number?: number): string[] {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repository) || !['pull-request', 'issue-links', 'issue-links-pages', 'issue-comments', 'viewer', 'repository'].includes(read) ||
        !accountRead(read) && (!Number.isSafeInteger(number) || number! <= 0))
        throw new Error('Exact publication read identity is required');
    if (read === 'issue-links-pages') {
        const [owner, name] = repository.split('/');
        return ['api', 'graphql', '--paginate', '--slurp', '-f', 'query=' + publicationClosingQuery,
            '-f', 'owner=' + owner, '-f', 'name=' + name, '-F', 'pr=' + number];
    }
    return read === 'issue-links' ? ['pr', 'view', String(number), '--repo', repository, '--json', 'closingIssuesReferences'] :
        ['api', read === 'viewer' ? 'user' : read === 'repository' ? `repos/${repository}` : `repos/${repository}/${read === 'pull-request' ? `pulls/${number}` : `issues/${number}/comments?per_page=100`}`,
            '--method', 'GET', ...(read === 'issue-comments' ? ['--paginate', '--slurp'] : [])];
}

/** Verify the native binding with the same command ledger at every draft handoff. */
export async function publicationHasNativeLink(store: Store, execute: typeof command, job: TicketJob, root: string,
    pr: number, issueUrl: string, guard?: () => void): Promise<boolean> {
    const first = await readPublication(store, execute, job, root, 'issue-links', pr);
    guard?.();
    if (first?.closingIssuesReferences?.some((issue: { url?: string }) => issue?.url === issueUrl)) return true;
    if (!job.admittedAssignees) return false;
    const pages = await readPublication(store, execute, job, root, 'issue-links-pages', pr);
    guard?.();
    return publishedClosingIssues(pages, store.project.repository, pr).has(issueUrl);
}

/** Fixed GETs only. A transport error never turns a caller-supplied command into a retryable read. */
export async function readPublication(store: Store, execute: typeof command, job: TicketJob, root: string, read: Read, number = job.pr): Promise<any> {
    const repository = store.project.repository, args = publicationReadArgs(repository, read, number);
    const id = `publication-read-${randomUUID()}`, path = resolve(root, `${id}.json`);
    const assignment = currentAssignment(), claim = structuredClone(assignment?.claim || null);
    const original = claim && store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status='running'").get(claim.id) as { body: string } | undefined;
    const assignedDraft = job.stage === 'draft' && assignment?.lane === 'delivery' && claim?.lane === 'delivery' && claim.stage === 'draft' &&
        claim.work.projectId === store.project.id && claim.work.kind === 'delivery' && claim.work.id === job.id && original && isDeepStrictEqual(JSON.parse(original.body), claim);
    const proof = { protocol: 'draft-publication-read-v1', revision: executingRevision, repository, issue: Number(job.key.slice(3)),
        jobId: job.id, head: job.head, pr: job.pr, key: job.key, claim, lane: assignment?.lane || null,
        read, program: 'gh', args, readOnly: true, attempts: [] as { at: string; outcome: string }[] };
    const save = () => {
        const body = JSON.stringify(proof, null, 2);
        writeFileSync(path, body, { mode: 0o600 });
        // Original execution ledger, not a later scan of arbitrary files. Only a live stored
        // draft assignment can bind this record to a claim; terminated claims cannot be backfilled.
        store.db.prepare('INSERT INTO attempts(id,ticket,stage,status,session,body) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,body=excluded.body')
            .run(id, job.key, 'publication-read', proof.attempts.at(-1)!.outcome, assignedDraft ? claim!.id : '', body);
    };
    for (let attempt = 0; attempt < 2; attempt++) {
        proof.attempts.push({ at: store.clock.now().toISOString(), outcome: 'started' }); save();
        let raw: string;
        try {
            raw = await execute('gh', args, { cwd: store.project.repo, timeout: 60000, readOnly: true });
        } catch (error) {
            // Deliberately excludes auth, validation, arbitrary timeouts and unknown command failures.
            const diagnostic = error instanceof Error ? error.message : String(error);
            const match = diagnostic.match(/(?:\bgh: HTTP (408|429|499|502|503|504)\b|\bgh: [^\n]*\(HTTP (408|429|499|502|503|504)\)|(?:^|\bgh exited \d+: |\n)HTTP (408|429|499|502|503|504): )/m);
            const fresh = job.freshTarget;
            const observingFreshPush = read === 'pull-request' && number === job.pr && fresh?.phase === 'publish' &&
                fresh.push && store.getEffect(fresh.push.id)?.status === 'verified';
            const transient = observingFreshPush ? ghTransientStatus.exec(diagnostic) : null;
            const status = match?.slice(1).find(Boolean) ?? (transient && /\bHTTP 500\b/.test(transient[0]) ? '500' : undefined);
            proof.attempts.at(-1)!.outcome = status ? `http-${status}` : 'unclassified-error'; save();
            if (attempt === 0 && status) continue;
            if (status && observingFreshPush)
                throw new FreshTargetPRPending(diagnostic, { cause: error });
            throw error;
        }
        try {
            const value = JSON.parse(raw);
            proof.attempts.at(-1)!.outcome = 'completed'; save();
            return value;
        } catch (error) {
            proof.attempts.at(-1)!.outcome = 'invalid-json'; save(); throw error;
        }
    }
}
