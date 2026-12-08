import { CommandFailure } from '../../../../../server/workers/process';
import { freshStageResult } from '../../support/fresh-stage-result';
import { tmpdir } from 'node:os';
import { Agents } from '../../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { cms } from '../../../workers/bound-writer/fixtures';
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { publishedFixture } from '../published-target/fixture';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { digest } from '../../../../../server/store/readback-evidence';
import { commandRoute } from '../../../../../server/office/http/commands';
import type { Store } from '../../../../../server/store/store';
import type { TicketJob, WorkClaim, WorkTime } from '../../../../../src/shared';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

export function failedWriter(store: Store, job: TicketJob, claim: WorkClaim, failure: string) {
    const id = randomUUID(), session = randomUUID(), dir = resolve(store.dataRoot, 'sessions', id);
    const episode = job.publishedTargets?.at(-1);
    const outputs = resolve(store.dataRoot, 'ticket-work', job.id, episode ? 'published-target-' + episode.id : 'writer-checks-' + id);
    const route = { project: store.project.id, repository: store.project.repository, ticket: job.key, job: job.id,
        stage: claim.stage, provider: 'codex', model: 'gpt-6-astra', effort: 'high' };
    const binding = { route, claim: claim.id, episode: episode?.id ?? null, cwd: job.worktree, branch: job.branch,
        head: episode?.input.baseline ?? job.candidateBase, outputs };
    mkdirSync(dir, {recursive: true});
    mkdirSync(outputs, {recursive: true});
    const files = {
        'assignment.json': {id, work: claim.work, claimId: claim.id, role: 'developer', stage: 'github-' + claim.stage, lane: 'delivery',
            scope: {worktree: job.worktree, repository: route.repository, artifacts: dir}, writerBinding: binding},
        'assignment-identity.json': {attemptId: id, requestId: job.id, projectId: route.project, repository: route.repository,
            threadId: session, role: 'developer'},
        'provider.json': {provider: 'codex', model: route.model, effort: route.effort, project: route.project, repository: route.repository,
            role: 'developer', readOnly: false, writerRouteSha256: digest(binding)},
        'error.json': {session, provider: 'codex', error: failure},
    };
    for (const [name, body] of Object.entries(files)) writeFileSync(resolve(dir, name), JSON.stringify(body));
    store.state.workLog!.push({id, requestId: job.id, role: 'developer', stage: 'github-' + claim.stage, ticket: job.key,
        sessionId: session, provider: 'codex', requestedModel: route.model, requestedEffort: route.effort, writerRouteSha256: digest(binding),
        status: 'failed', lane: 'delivery', claimId: claim.id, processId: 2147483646, endedAt: store.clock.now().toISOString()} as WorkTime);
    return {id, outputs, dir};
}

type PublishedFixture = Awaited<ReturnType<typeof publishedFixture>>;
export interface InterruptedProducer {
    failure?: string;
    unbound?: boolean;
    postponeAccounting?: boolean;
    nativeOutcome?: 'missing-check' | 'invalid-result' | 'unterminated' | 'generic-error' | 'timeout' | 'surviving-subprocesses';
    checkout?: (f: PublishedFixture) => void;
    duringRead?: (f: PublishedFixture, args: string[], count: number) => void;
}

export async function interrupted(review = false, producer?: InterruptedProducer) {
    if (producer) vi.stubEnv('TMPDIR', realpathSync(tmpdir()));
    const f = await publishedFixture({issue: 189, job: producer ? cms.job : randomUUID()});
    f.job.prUrl = f.state.prs[0].html_url;
    let now = f.store.clock.now().getTime() + 1000;
    if (producer) f.store.clock = { ...f.store.clock, now: () => new Date(now) };
    f.advance('new-target.md'); await f.admit();
    if (producer) {
        now += 1000;
        vi.stubEnv('CODEX_HOME', resolve(f.store.dataRoot, 'synthetic-codex'));
        const original = LOCAL_BINDINGS.delivery;
        LOCAL_BINDINGS.delivery = { writerRoutes: producer.unbound ? [] : [cms] };
        const checks: {args: string[]; optionalLocks?: string}[] = [];
        const postRejectionGit: string[][] = [];
        let rejected = false;
        const execute: Execute = async (program, args, options) => {
            if (rejected && program === 'git') postRejectionGit.push([...args]);
            if (rejected && program === 'git' && args[0] === 'status' && args.includes('-z')) {
                checks.push({args, optionalLocks: options?.env?.GIT_OPTIONAL_LOCKS});
                producer.duringRead?.(f, args, checks.length);
            }
            return f.execute(program, args, options);
        };
        const accounting = producer.postponeAccounting && vi.spyOn(f.store, 'recordRunEvidence').mockImplementation(() => 'missing');
        f.engine.agents = new Agents(f.store, async (program, args, options) => {
            if (!['codex','claude'].includes(program)) return execute(program, args, options);
            if (args[0] === 'mcp') return '[]';
            options?.onSpawn?.(2147483646);
            const transcript: string[] = [];
            const event = (value: unknown) => {
                const line = JSON.stringify(value);
                options?.onOutput?.('stdout', line + '\n');
                options?.onLine?.(line);
                transcript.push(line);
            };
            event({type: 'thread.started', thread_id: randomUUID()});
            event({type: 'turn.started'});
            if (producer.checkout) producer.checkout(f);
            else f.git(['merge','--no-ff','-q','-m','original retained merge',f.state.targetTip]);
            if (producer.nativeOutcome === 'missing-check' || producer.nativeOutcome === 'invalid-result') {
                const head = f.git(['rev-parse', 'HEAD']).trim();
                const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
                const result = producer.nativeOutcome === 'invalid-result' ? {} : {
                    ...freshStageResult(f.job, head, '', false), evidence: [], prerequisites: [], resolution: null,
                    ...(schema.properties.knowledgeCitations ? {knowledgeCitations: []} : {}),
                };
                event({type:'item.completed', item:{type:'agent_message', text: JSON.stringify(result)}});
                event({type:'turn.completed', usage:{input_tokens:12, output_tokens:5}});
                return transcript.join('\n') + '\n';
            }
            const failure = producer.failure ?? 'The original writer stopped after merging.';
            if (producer.nativeOutcome !== 'unterminated') event({type:'turn.failed', error:{message:failure}});
            rejected = true;
            if (producer.unbound || producer.nativeOutcome === 'generic-error') throw new Error(failure);
            const error = new CommandFailure(failure, 'uncertain-effect', true,
                producer.nativeOutcome === 'surviving-subprocesses' ? 'surviving-subprocesses' : undefined);
            if (producer.nativeOutcome !== 'timeout' && !error.code) error.nativeExitCode = 1;
            throw error;
        });
        try { await f.run(execute); } finally {
            if (accounting) accounting.mockRestore();
            if (original) LOCAL_BINDINGS.delivery = original;
            else delete LOCAL_BINDINGS.delivery;
        }
        return { ...f, head: f.git(['rev-parse','HEAD']).trim(), captureChecks: checks, postRejectionGit };
    }
    if (review) await f.model();
    const failure = 'The bound Codex writer has no single completed native turn';
    const stub = vi.spyOn(f.engine.agents, 'run').mockImplementation(async () => {
        if (!review) {
            const {outputs} = failedWriter(f.store, f.job, currentAssignment()!.claim, 'Error: ' + failure);
            f.git(['merge','--no-ff','-q','-m','original retained merge',f.state.targetTip]);
            for (const name of ['result.json','retained-review.json'])
                writeFileSync(resolve(outputs, name), JSON.stringify({ outcome: 'passed', commit: f.git(['rev-parse','HEAD']).trim() }));
        }
        throw new Error(failure);
    });
    try { await f.run(); } finally { stub.mockRestore(); }
    const head = f.git(['rev-parse','HEAD']).trim();
    f.store.save();
    return {...f, head, captureChecks: [], postRejectionGit: []};
}

export async function assess(store: Store, job: TicketJob, head: string, execute: Execute) {
    const url = new URL('http://localhost/api/commands');
    const request = new Request(url, {method: 'POST', body: JSON.stringify({action: 'inspect-retained-candidate', key: job.key,
        retainedCandidate: { job: job.id, head }})});
    const response = await commandRoute(request, url, {store, coordinator: {execute}} as never);
    return response!.json();
}
