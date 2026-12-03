import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { afterEach, vi } from 'vitest';
import { HISTORICAL_ASSIGNEE } from '../../../../../server/github/identity/human-default-assignee';
import { Store } from '../../../../../server/store/store';
import { coordination } from '../../../../../server/scheduling/coordination';
import { digest, ownedPath, sha } from '../../../../../server/store/readback-evidence';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import type { OfficeProject, StageResult, TicketJob, WorkTime } from '../../../../../src/shared';
import { workKey } from '../../../../../src/shared';
import { subjectKey } from '../../../../../src/contracts/incidents';
import { retainedBytes } from '../../../../../server/delivery/recovery/superseded-base/retained-writer';

export const refs = {
    accepted: 'a'.repeat(40), checked: 'b'.repeat(40), merge: 'c'.repeat(40),
    current: 'd'.repeat(40), missing: 'e'.repeat(40), other: 'f'.repeat(40),
};
export const at = '2026-01-12T10:00:00.000Z';
const folders: string[] = [];
const stores: Store[] = [];
afterEach(() => {
    for (const store of stores.splice(0)) if (store.db.isOpen) store.close();
    for (const path of folders.splice(0)) rmSync(path, { recursive: true, force: true });
    vi.unstubAllEnvs();
});

export function temporary() {
    const path = mkdtempSync(join(realpathSync(tmpdir()), 'office-base-inspection-'));
    folders.push(path);
    return path;
}

interface Subject {
    project: string;
    repository: string;
    issue: number;
    pr: number;
    job: string;
    worker: string;
}

export function fixture(shape: 'sealed' | 'legacy' = 'sealed', subject?: Subject) {
    const root = temporary(), repo = join(root, 'project'), worktree = join(root, 'candidate');
    const data = join(root, 'store'), config = join(root, 'gh');
    for (const directory of [repo, worktree, data, config]) mkdirSync(directory);
    writeFileSync(join(config, 'config.yml'), 'version: 1\n');
    vi.stubEnv('GH_CONFIG_DIR', config);
    const project: OfficeProject = { id: subject?.project ?? 'inspection-fixture', name: 'Fixture', provider: 'github', repository: subject?.repository ?? 'Example/Fixture', repo, target: 'main' };
    const open = () => {
        const store = new Store(join(data, 'office.sqlite'), project, data);
        store.state.coordination ??= coordination();
        stores.push(store);
        return store;
    };
    const store = open();
    const key = 'GH-' + (subject?.issue ?? 123), pr = subject?.pr ?? 321;
    const id = subject?.job ?? crypto.randomUUID(), workerId = subject?.worker ?? crypto.randomUUID(), claimId = crypto.randomUUID();
    const branch = 'codex/fixture/Change', prUrl = 'https://github.com/' + project.repository + '/pull/' + pr;
    const work = { projectId: project.id, kind: 'delivery' as const, id };
    const legacy = shape === 'legacy';
    const base: StageResult = {
        outcome: 'passed', prerequisites: null, approach: null, summary: 'Synthetic historical report', commit: refs.merge,
        evidence: [], findings: [], receipts: [], previewUrl: '', worktree, branch, prId: pr,
        qaRunDir: '', paidRuns: 0, blocker: '',
    };
    const job: TicketJob = {
        id, key, stage: 'update-base', status: 'blocked', requestedAt: at,
        head: refs.accepted, branch, worktree, pr, prUrl, existingPR: true,
        ...(legacy ? {} : { admittedAssignees: ['owner'] }),
        prerequisites: [], timing: [],
        admission: { kind: 'linked-pr', reference: prUrl, projectId: project.id, key, jobId: id, at },
        stop: { kind: legacy ? 'uncertain-effect' : 'unclassified', at },
        detail: legacy ? 'Error: git exited 128: fatal: Not a valid commit name ' + refs.missing
            : 'Error: Native provider evidence disagrees with the approved writer model or effort',
        steps: [{
            stage: 'draft', result: { ...base, commit: refs.accepted,
                evidence: [{ id: 'draft', kind: 'pr', summary: '', path: '', commit: refs.accepted, environment: 'Office harness', url: prUrl, observedAt: at }],
                receipts: [{ id: 'draft-pr', action: 'github-pr-publish', target: prUrl, verified: true, uncertain: false, detail: 'PR #' + pr + ' head ' + refs.accepted + ' read back' }],
            },
        }],
    };
    const workBefore = crypto.randomUUID();
    if (!legacy) {
        job.writerRestarts = [{ workId: workBefore, stage: 'update-base', at, accepted: refs.accepted, abandoned: refs.accepted, ref: '' }];
        job.repairRelease = { id: 'release', subject: subjectKey(work), incident: 'previous', fix: 'verified',
            commit: refs.other, workId: workBefore, stage: 'update-base', accepted: refs.accepted, grantedAt: at, consumedAt: at };
    }
    const worker: WorkTime = {
        id: workerId, stage: 'github-update-base', status: 'completed', role: 'developer', claimId,
        startedAt: at, endedAt: at, lastHeartbeatAt: at, reportedAt: at, task: 'fixture', ticket: key,
        requestId: id, sessionId: crypto.randomUUID(), provider: legacy ? 'claude' : 'codex',
        model: 'fixture', effort: 'medium', lane: 'delivery', executionStatus: 'completed', elapsedMs: 1,
        queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false,
    };
    const session = resolve(data, 'sessions', workerId);
    const outputRoot = resolve(data, 'ticket-work', job.id, legacy ? 'checks' : 'writer-checks-' + worker.id);
    mkdirSync(session, { recursive: true });
    mkdirSync(outputRoot, { recursive: true });
    const checkPath = join(outputRoot, 'verify.log');
    writeFileSync(checkPath, 'historical work only\n');
    base.evidence.push({ id: 'required-check', kind: 'checks', summary: 'Original report', path: checkPath, commit: refs.merge, environment: 'fixture', url: '', observedAt: at });
    const writerBinding = legacy ? undefined : { head: refs.accepted, branch, cwd: worktree, claim: claimId,
        outputs: outputRoot, outputIdentity: digest(ownedPath(store, outputRoot)) };
    if (writerBinding) worker.writerRouteSha256 = digest(writerBinding);
    const result = JSON.stringify({
        session: worker.sessionId, provider: worker.provider, result: base, writerRouteSha256: worker.writerRouteSha256,
        checks: legacy ? undefined : [{ kind: 'checks', head: refs.merge, file: retainedBytes(data, checkPath).file }],
    });
    if (legacy) job.steps.push(
        { stage: 'update-base', result: { ...base, commit: refs.other } },
        { stage: 'update-base', result: { ...base, commit: refs.accepted } },
        { stage: 'update-base', result: base },
    );
    writeFileSync(join(session, 'result.json'), result);
    const save = (name: string, value: unknown) => writeFileSync(join(session, name), JSON.stringify(value));
    save('execution-completion.json', { workerId, session: worker.sessionId, provider: worker.provider, resultSha256: sha(result) });
    save('provider.json', { project: project.id, repository: project.repository, role: 'developer', readOnly: false,
        provider: worker.provider, session: legacy ? worker.sessionId : null, writerRouteSha256: worker.writerRouteSha256 });
    save('assignment.json', { id: workerId, claimId, role: 'developer', stage: worker.stage, lane: 'delivery', work,
        scope: { repository: project.repository, worktree, artifacts: session }, writerBinding,
        candidate: legacy ? { head: refs.accepted, branch, worktree } : undefined });
    save('assignment-identity.json', { attemptId: workerId, requestId: id, threadId: worker.sessionId,
        projectId: project.id, repository: project.repository, role: 'developer' });
    store.db.prepare('INSERT INTO work_claims (id,work_key,status,body) VALUES (?,?,?,?)').run(claimId, workKey(work), 'completed',
        JSON.stringify({ id: claimId, stage: 'update-base', lane: 'delivery', work, status: 'completed', endedAt: at }));
    store.state.coordination!.jobs = [job];
    store.state.coordination!.requests = [{
        id: crypto.randomUUID(), action: 'review-pr', key, head: refs.accepted, requestedAt: at,
        status: 'completed', detail: '', lane: 'delivery',
    }];
    store.putEffect({
        id: crypto.randomUUID(), work, attemptId: workerId, operation: 'git-push', target: project.repository + ':' + branch,
        authorization: 'fixture-existing-effect', payload: { head: refs.accepted }, expectedState: {},
        status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, receipt: { head: refs.accepted },
        error: '', elapsedMs: 1,
    });
    store.state.workLog = [worker];
    store.save();
    return { store, open, root, project, job, worker, checkPath, session, packet: { job: id, worker: workerId }, legacy };
}
export type Fixture = ReturnType<typeof fixture>;

export function reads(f: Fixture) {
    const calls: Parameters<Execute>[] = [];
    const repo = f.project.repository.toLowerCase(), issue = Number(f.job.key.slice(3)), pr = f.job.pr;
    const prUrl = 'https://github.com/' + repo.toUpperCase() + '/pull/' + pr;
    const issueUrl = 'https://github.com/' + repo.toUpperCase() + '/issues/' + issue;
    const state = {
        origin: 'git@github.com:' + repo + '.git', tip: refs.current, checkout: refs.merge,
        source: refs.accepted, prBase: refs.checked, prTarget: 'main', prSource: refs.accepted,
        acceptedParent: refs.accepted, checkedObjectUnavailable: false, stopObjectPresent: !f.legacy,
        linkPrNumber: pr, linkPrUrl: prUrl,
        prSourceRef: f.job.branch, prSourceRepo: repo as string | null,
        owner: f.legacy ? HISTORICAL_ASSIGNEE : 'owner', fallback: false, incompleteLink: false,
        stopProvider: false, version: '2.100.0', refuseLink: false, badTargetRepo: false, mergeable: false as boolean | null,
        issueUpdatedAt: at, issueState: 'open', assignees: 'valid' as 'valid' | 'missing' | 'malformed',
        compareStatus: 'ahead', incompleteCompare: false, compareCounts: { ahead: 1, total: 1, returned: 1 },
        compareTip: undefined as string | undefined, onRead: (_argv: string[]) => {},
    };
    const json = JSON.stringify;
    const execute: Execute = async (program, args, options) => {
        calls.push([program, args, options]);
        state.onRead(args);
        if (program === 'git') {
            if (args[0] === 'rev-parse') return args[1] === '--show-toplevel' ? f.job.worktree : state.checkout;
            if (args[0] === 'symbolic-ref') return 'refs/heads/' + f.job.branch;
            if (args[0] === 'remote') return state.origin;
            if (args[0] === 'cat-file' && args[1].startsWith('--batch-check')) {
                const object = options?.input?.trim();
                if (object === refs.checked && state.checkedObjectUnavailable) throw new Error('Object read unavailable');
                const missing = object === refs.missing && !state.stopObjectPresent || f.legacy && object === refs.current;
                return object + (missing ? ' missing' : ' commit');
            }
            if (args[0] === 'cat-file' && args[1] === 'commit') return 'tree ' + refs.other + '\nparent ' + state.acceptedParent + '\nparent ' + refs.checked + '\n\nfixture';
            throw new Error('Unexpected Git command');
        }
        if (program !== 'gh') throw new Error('Unexpected command');
        if (args[0] === '--version') return 'gh version ' + state.version + ' (fixture)';
        if (state.stopProvider) throw new Error('gh: You have exceeded a secondary rate limit. (HTTP 403). private /fixture/sensitive');
        if (state.refuseLink && (args[0] === 'pr' || args.includes('graphql'))) throw new Error('Link read refused');
        if (args[0] === 'pr') return json({ number: state.linkPrNumber, url: state.linkPrUrl, closingIssuesReferences: state.fallback ? [] : [{ url: issueUrl }] });
        if (args.includes('graphql')) return json([{ data: {
            rateLimit: { remaining: 1, limit: 5000, cost: 1, resetAt: '2099-01-01T00:00:00.000Z' },
            repository: { nameWithOwner: repo, pullRequest: {
                number: pr, url: prUrl,
                closingIssuesReferences: { nodes: [{ number: issue, url: issueUrl }],
                    pageInfo: { hasNextPage: state.incompleteLink, endCursor: state.incompleteLink ? 'end' : null } },
            } },
        } }]);
        const path = args.find(arg => arg.startsWith('repos/'));
        if (!path) throw new Error('Unexpected provider path');
        if (path.includes('/git/ref/heads/')) {
            const branch = decodeURIComponent(path.split('/git/ref/heads/')[1]);
            const isSource = branch === f.job.branch;
            const refRepo = !isSource && state.badTargetRepo ? 'Different/Fixture' : repo;
            return json({ ref: 'refs/heads/' + branch, url: 'https://api.github.com/repos/' + refRepo + '/git/refs/heads/' + branch,
                object: { type: 'commit', sha: isSource ? state.source : state.tip } });
        }
        if (path.endsWith('/pulls/' + pr)) return json({
            number: pr, html_url: prUrl, state: 'open', draft: false, merged_at: null,
            mergeable: state.mergeable, updated_at: at,
            head: { sha: state.prSource, ref: state.prSourceRef, repo: state.prSourceRepo === null ? null : { full_name: state.prSourceRepo } },
            base: { sha: state.prBase, ref: state.prTarget, repo: { full_name: repo } },
        });
        if (path.endsWith('/issues/' + issue)) return json({
            number: issue, html_url: issueUrl, state: state.issueState, updated_at: state.issueUpdatedAt,
            assignees: state.assignees === 'valid' ? [{ login: state.owner, type: 'User' }]
                : state.assignees === 'malformed' ? [{ type: 'User' }] : undefined,
        });
        if (path.includes('/compare/')) {
            const [base, tip] = path.split('/compare/')[1].split('...');
            const diverged = state.compareStatus === 'diverged';
            return json({ url: 'https://api.github.com/' + path, base, tip: state.incompleteCompare ? null : state.compareTip ?? tip,
                mergeBase: diverged ? refs.other : base, status: state.compareStatus, ...state.compareCounts,
                behind: diverged ? 1 : 0, returned: state.incompleteCompare ? 0 : state.compareCounts.returned });
        }
        throw new Error('Unexpected provider read');
    };
    return { calls, state, execute };
}
