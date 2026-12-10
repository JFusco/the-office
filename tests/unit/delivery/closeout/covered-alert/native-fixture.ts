import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fakeGitHub, HEAD } from '../../support/fake-github';
import { assessmentDomain, assessmentSubject } from '../../../../../server/delivery/closeout/covered-alert/assessment';
import { originalWriter } from '../../../../../server/delivery/closeout/covered-alert/original-writer';
import { boundCheckFiles } from '../../../../../server/workers/bound-checks';
import { artifact, digest, ownedPath, sha } from '../../../../../server/store/readback-evidence';
import type { DependabotAlertIssue, WorkClaim, WorkTime } from '../../../../../src/shared';

export interface DispatchedAlertFixture {
    fake: ReturnType<typeof fakeGitHub>;
    claim: WorkClaim;
    record: DependabotAlertIssue;
}
export function nativeFixture(
    issue = 115,
    historical?: { run: string; session: string; job: string; alert: string },
    accepted: boolean | 'pr-read' = false,
    active = false,
    evidence: { path?: string; proposalOnly?: boolean; pull?: Record<string, unknown>; format?: 'json' | 'tsv'; candidateHead?: string; pullHead?: string } = {},
    dispatched?: DispatchedAlertFixture
) {
    const f = dispatched?.fake ?? fakeGitHub(issue, { onDisk: true }),
        { store } = f;
    const at = dispatched ? store.clock.now().toISOString() : '2026-10-31T12:00:00.000Z';
    // The current worker seals a canonical directory even when the OS temporary path is a symlink.
    if (accepted === 'pr-read') store.dataRoot = realpathSync(store.dataRoot);
    const candidateHead = evidence.candidateHead ?? HEAD;
    const job = f.candidate({
        stage: 'implement',
        status: 'blocked',
        head: '',
        candidateBase: candidateHead,
        stop: { kind: 'human-decision', at, reason: 'Read original', next: 'Read original' } as any
    });
    if (historical) {
        job.id = historical.job;
        job.admission!.jobId = job.id;
    }
    const alert = historical ? Number(historical.alert.slice('dependabot-alert-'.length)) : accepted ? 67 : 65;
    const worker = historical?.run ?? randomUUID(),
        session = historical?.session ?? randomUUID();
    const claim = dispatched?.claim ?? store.claimWork(
        { projectId: store.project.id, kind: 'delivery', id: job.id },
        'fixture',
        'implement',
        'delivery'
    )!;
    if (!active && !dispatched) store.finishClaim(claim.id, 'completed');
    const roots = { claude: resolve(f.root, 'claude'), codex: resolve(f.root, 'codex') };
    const dir = resolve(store.dataRoot, 'sessions', worker),
        outputs = resolve(store.dataRoot, 'ticket-work', job.id, 'writer-checks-' + worker);
    const proofPath = resolve(outputs, evidence.proposalOnly ? 'pr.json' : evidence.path ?? 'existing-pr.json'),
        prefix = 'https://github.com/' + store.project.repository;
    mkdirSync(dir, { recursive: true });
    mkdirSync(dirname(proofPath), { recursive: true });
    const binding = {
        claim: claim.id,
        route: { ticket: job.key, job: job.id, repository: store.project.repository, project: store.project.id, stage: 'implement' },
        cwd: job.worktree,
        head: candidateHead,
        branch: job.branch,
        outputs,
        outputIdentity: digest(ownedPath(store, outputs))
    };
    const work = {
        id: worker,
        requestId: job.id,
        ticket: job.key,
        role: 'developer',
        lane: 'delivery',
        stage: 'github-implement',
        provider: 'codex',
        claimId: claim.id,
        sessionId: session,
        startedAt: at,
        endedAt: at,
        processId: 2_000_000_000,
        writerRouteSha256: digest(binding),
        status: accepted ? 'blocked' : 'failed',
        ...(accepted ? { executionStatus: 'completed' } : {})
    } as WorkTime;
    store.state.workLog!.push(work);
    const pr = accepted ? 109 : 110,
        url = prefix + '/pull/' + pr;
    const put = (name: string, value: unknown) => writeFileSync(resolve(dir, name), JSON.stringify(value));
    put('assignment.json', {
        id: worker,
        claimId: claim.id,
        work: claim.work,
        stage: work.stage,
        scope: { worktree: job.worktree, repository: store.project.repository },
        writerBinding: binding
    });
    put('assignment-identity.json', {
        attemptId: worker,
        threadId: session,
        requestId: job.id,
        projectId: store.project.id,
        repository: store.project.repository,
        role: work.role
    });
    const pull = { number: pr, url, state: 'OPEN', baseRefName: 'main', headRefOid: candidateHead, mergeCommit: '', ...evidence.pull };
    const bytes = evidence.proposalOnly ? JSON.stringify({ title: 'fix: Update dependency', body: 'Closes #114' }) :
        evidence.format === 'tsv' ? [pull.number, pull.url, pull.state, pull.mergeCommit].join('\t') :
        evidence.format === 'json' ? JSON.stringify(pull) : JSON.stringify({ exit: 0, stdout: JSON.stringify(pull) });
    writeFileSync(proofPath, bytes);
    const checkPath = resolve(outputs, 'check.json');
    if (accepted) writeFileSync(checkPath, JSON.stringify({ exit: 0, stdout: 'Passed' }));
    // A PR read cited at the pull request's own head, beside a check the worker kept from that head.
    const pullCheck = resolve(outputs, 'pull-checks.json');
    if (evidence.pullHead) writeFileSync(pullCheck, JSON.stringify({ exit: 0, stdout: 'Passed at the pull head' }));
    const result = {
        outcome: 'blocked',
        summary: 'Existing PR carries the fix',
        prId: 0,
        commit: candidateHead,
        worktree: job.worktree,
        branch: job.branch,
        qaRunDir: '',
        receipts: [],
        evidence: [
            { kind: accepted === 'pr-read' && !evidence.proposalOnly ? 'pr-read' : accepted === true ? 'provider' : 'pr', url, path: proofPath, commit: evidence.pullHead ?? candidateHead },
            ...(accepted ? [{ kind: 'checks', path: checkPath, commit: candidateHead }] : []),
            ...(evidence.pullHead ? [{ kind: 'checks', path: pullCheck, commit: evidence.pullHead }] : [])
        ]
    };
    const seal = (mutate: (envelope: Record<string, any>) => void = () => {}) => {
        const envelope = {
            session, provider: work.provider, model: null, writerRouteSha256: work.writerRouteSha256,
            checks: accepted === 'pr-read'
                ? boundCheckFiles(store, binding as Parameters<typeof boundCheckFiles>[1], result as unknown as Parameters<typeof boundCheckFiles>[2])
                : [{ kind: 'checks', head: candidateHead, file: artifact(store, checkPath) }],
            result: structuredClone(result)
        };
        mutate(envelope);
        const contents = JSON.stringify(envelope, null, 2);
        writeFileSync(resolve(dir, 'result.json'), contents, { mode: 0o600 });
        put('execution-completion.json', { workerId: worker, session, provider: work.provider, resultSha256: sha(contents) });
    };
    if (accepted) {
        seal();
        job.steps.push({
            stage: 'implement',
            workerId: worker,
            boundWriterSha256: work.writerRouteSha256,
            nativeResultSha256: digest(result),
            result
        } as any);
    } else put('error.json', { provider: 'codex', session, error: 'Error: The original worker PR proposal filename is required' });
    const raw = JSON.stringify(result, null, 2);
    const records = [
        { type: 'session_meta', payload: { id: session, cwd: job.worktree } },
        {
            type: 'response_item',
            payload: { type: 'message', role: 'user', content: [{ text: [worker, job.id, job.key, job.worktree, candidateHead].join(' ') }] }
        },
        { type: 'response_item', payload: { type: 'custom_tool_call', name: 'exec', call_id: 'call1', input: 'git status' } },
        {
            type: 'event_msg',
            payload: {
                type: 'item_completed',
                item: {
                    type: 'CommandExecution',
                    id: 'cmd1',
                    cwd: job.worktree,
                    command: 'git status',
                    status: 'completed',
                    exit_code: 0,
                    aggregated_output: 'clean'
                }
            }
        },
        {
            type: 'response_item',
            payload: { type: 'custom_tool_call_output', call_id: 'call1', output: [{ type: 'input_text', text: 'clean' }] }
        },
        { type: 'response_item', payload: { type: 'message', role: 'assistant', phase: 'final_answer', content: [{ text: raw }] } },
        { type: 'event_msg', payload: { type: 'task_complete', last_agent_message: raw } }
    ];
    const native = resolve(roots.codex, at.slice(0, 10).replaceAll('-', '/'), 'rollout-' + session + '.jsonl');
    mkdirSync(dirname(native), { recursive: true });
    writeFileSync(native, records.map((r) => JSON.stringify(r)).join('\n') + '\n');
    const record: DependabotAlertIssue = dispatched?.record ?? {
        id: 'dependabot-alert-' + alert,
        issue,
        alert,
        package: 'pkg',
        status: 'tracked',
        at,
        detail: ''
    };
    store.state.coordination!.alertIssues = [record];
    const { publicKey, privateKey } = generateKeyPairSync('ed25519');
    const authority = {
        project: store.project.id,
        repository: store.project.repository,
        assessor: 'reconciliation',
        publicKey: publicKey.export({ type: 'spki', format: 'pem' }).toString()
    };
    const source = () => originalWriter(store, job, roots);
    const assessmentPath = resolve(store.dataRoot, 'reconciliation/covered-alerts', job.id, worker + '.json');
    function assess(mutate: (p: any) => void = () => {}) {
        const original = source();
        const payload = {
            version: 1,
            assessor: authority.assessor,
            assessedAt: at,
            subject: assessmentSubject(store, job, record, original),
            actions: original.actions.map((a) => ({
                ...a,
                action: 'Read checkout status',
                outcome: 'Git reported a clean checkout',
                disposition: 'read',
                evidence: [a.output]
            })),
            obligations: []
        };
        mutate(payload);
        const value = JSON.stringify(payload),
            signature = sign(null, Buffer.from(assessmentDomain + value), privateKey).toString('base64');
        mkdirSync(dirname(assessmentPath), { recursive: true });
        writeFileSync(assessmentPath, JSON.stringify({ payload: value, signature }), { mode: 0o600 });
        return original;
    }
    store.save();
    return { ...f, job, record, work, claim, pr, outputs, proofPath, checkPath, seal, roots, source, native, records, raw, assess, assessmentPath, authority };
}
