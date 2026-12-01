import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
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

export async function interrupted(review = false) {
    const f = await publishedFixture({issue: 189, job: randomUUID()});
    f.job.prUrl = f.state.prs[0].html_url;
    f.advance('new-target.md'); await f.admit();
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
    return {...f, head};
}

export async function assess(store: Store, job: TicketJob, head: string, execute: Execute) {
    const url = new URL('http://localhost/api/commands');
    const request = new Request(url, {method: 'POST', body: JSON.stringify({action: 'inspect-retained-candidate', key: job.key,
        retainedCandidate: { job: job.id, head }})});
    const response = await commandRoute(request, url, {store, coordinator: {execute}} as never);
    return response!.json();
}
