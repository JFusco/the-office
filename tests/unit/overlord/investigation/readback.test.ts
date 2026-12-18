import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, onTestFinished, test, vi } from 'vitest';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { fakeGitHub, cleanupFakes } from '../../delivery/support/fake-github';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { harnessDraft } from '../../../../server/delivery/publication/draft-stage';
import { linkDraftIssue, DRAFT_COMMENT_REFUSAL } from '../../../../server/delivery/publication/link-draft-issue';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { available } from '../../../../server/overlord/supervision/inbox';
import { caseOwnership, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { admitIndependent, independentOperations } from '../../../../server/overlord/investigation/operations';
import * as publishedDraft from '../../../../server/delivery/recovery/preparation/published-draft-conflict';
import { coordination } from '../../../../server/scheduling/coordination';
import { HOLDS } from '../../../../server/office/config';
import { stopped } from '../recovery-fixture';
import type { StageResult, TicketJob } from '../../../../src/shared';

afterEach(cleanupFakes);

function stoppedJob(stage: TicketJob['stage'], status: TicketJob['status']) {
    const { store, dir, commit } = stopped();
    const state = store.state.coordination = coordination();
    state.enabled = true;
    const job: TicketJob = { id: 'job', key: 'GH-411', stage, status, steps: [], requestedAt: store.clock.now().toISOString(),
        head: commit, branch: 'topic', worktree: resolve(dir, 'candidate'), pr: 0, prUrl: '', detail: 'Original stop' };
    state.jobs = [job];
    const result: StageResult = { commit, worktree: job.worktree, branch: job.branch, prId: 0, outcome: 'passed', summary: 'Saved result',
        evidence: [], receipts: [], findings: [], blocker: '', previewUrl: '', qaRunDir: '', paidRuns: 0 };
    return { store, dir, state, job, result, commit };
}

test.each(['clear', 'held', 'owned', 'unknown', 'late hold', 'late owner', 'interrupted', 'interrupted owner'] as const)(
    'initial draft reconciliation requires clear issue and original PR ownership (%s)', async condition => {
        const { store, state, job, result, commit } = stoppedJob('draft', condition.startsWith('interrupted') ? 'interrupted' : 'blocked');
        result.prId = 412;
        job.steps = [{ stage: 'draft', result }];
        // Isolate independent admission from the native publication proof selector.
        const selected = vi.spyOn(publishedDraft, 'publishedDraftConflictCandidate').mockReturnValue({ work: { id: 'original' }, result } as never);
        onTestFinished(() => selected.mockRestore());
        const key = 'GH-' + result.prId;
        const priorHold = HOLDS[key];
        onTestFinished(() => { if (priorHold === undefined) delete HOLDS[key]; else HOLDS[key] = priorHold; });
        let owner = condition === 'owned' || condition === 'interrupted owner' ? 'owned' : condition === 'unknown' ? 'unknown' : 'clear';
        if (condition === 'held') HOLDS[key] = 'Human hold';
        const ownership = vi.fn((subject: string) => subject === key ? owner : 'clear');
        const read = () => supplement(store, [], [], ticket => caseOwnership(store, ticket, ownership));
        const lead = read()[0], candidate = { store, lead, read }, entry = reserve(candidate, commit)!;
        const choices = independentOperations(store, lead, undefined, entry.claim);
        const choice = choices.find(o => o.action === 'reconcile-preparation');
        expect(ownership).toHaveBeenCalledWith(job.key);
        expect(ownership).toHaveBeenCalledWith(key);
        if (['held', 'owned', 'unknown', 'interrupted owner'].includes(condition)) {
            expect(choice).toBeUndefined();
            expect(state.requests ?? []).toEqual([]);
            store.finishClaim(entry.claim, 'completed');
            return;
        }
        expect(choice?.head).toBe('original');
        if (condition === 'interrupted') expect(choices.map(o => o.action)).toEqual(['reconcile-preparation']);
        await runInvestigation(candidate, entry, () => true, async () => {
            if (condition === 'late owner') owner = 'owned';
            if (condition === 'late hold') HOLDS[key] = 'Human hold';
            return { command: '', read: '', finding: 'Saved draft', next: 'Check original publication', briefTeam: false, revisitMinutes: 0,
                takeover: { owner: 'overlord', reason: 'Read original draft', operation: 'reconcile-preparation', description: null } };
        }, { choices });
        if (condition === 'clear' || condition === 'interrupted') {
            expect(state.requests).toMatchObject([{ key: job.key, head: 'original', action: 'reconcile-preparation' }]);
            expect(() => admitIndependent(choice!, entry)).toThrow();
        } else expect(state.requests ?? []).toEqual([]);
        expect(job.pr).toBe(0);
    });

function interruptedValidation() {
    const { store, dir, state, job, result, commit } = stoppedJob('validate', 'interrupted');
    job.detail = 'Error: Worker exited with surviving subprocesses; effects require reconciliation';
    const root = resolve(dir, 'ticket-work', job.id);
    mkdirSync(root, { recursive: true });
    const check = resolve(root, 'checks.log');
    writeFileSync(check, 'Check completed');
    result.evidence = [{ id: 'checks', kind: 'checks', path: check, commit, summary: 'Checks passed', environment: '', url: '', observedAt: '' }];
    job.steps = [{ stage: 'review', result: structuredClone(result) }];
    const lead = { id: 'lead', requestId: job.id, ticket: job.key, stage: 'github-review', role: 'lead', provider: 'codex',
        status: 'completed', sessionId: 'lead-native', endedAt: '2026-12-01T00:01:00Z' };
    const qa = { id: 'original', requestId: job.id, ticket: job.key, stage: 'github-validate', role: 'qa', provider: 'codex',
        status: 'failed', sessionId: 'qa-native', processId: 2147483647, startedAt: '2026-12-01T00:02:00Z', endedAt: '2026-12-01T00:03:00Z' };
    store.state.workLog = [lead, qa] as never;
    const put = (id: string, name: string, value: unknown) => {
        const folder = resolve(dir, 'sessions', id);
        mkdirSync(folder, { recursive: true });
        writeFileSync(resolve(folder, name), JSON.stringify(value));
    };
    const provider = (role: string, readOnly: boolean) => ({ project: store.project.id, repository: store.project.repository, role, provider: 'codex', readOnly });
    put(lead.id, 'provider.json', provider('lead', true));
    put(lead.id, 'result.json', { session: lead.sessionId, result: job.steps[0].result });
    put(qa.id, 'provider.json', provider('qa', false));
    put(qa.id, 'completed-output.json', result);
    put(qa.id, 'error.json', { provider: 'codex', session: qa.sessionId, error: job.detail });
    put(qa.id, 'capabilities.json', { name: 'github-native', readOnly: false });
    put(qa.id, 'assignment.json', { id: qa.id, stage: qa.stage, role: qa.role, lane: 'delivery',
        work: { projectId: store.project.id, kind: 'delivery', id: job.id }, profile: 'github-native',
        scope: { repository: store.project.repository, worktree: job.worktree, artifacts: resolve(dir, 'sessions', qa.id) } });
    put(qa.id, 'assignment-identity.json', { attemptId: qa.id, requestId: job.id, projectId: store.project.id,
        repository: store.project.repository, role: qa.role, threadId: qa.sessionId });
    return { store, state, job, commit, result, check, put, qa };
}

test.each(['eligible', 'missing', 'changed', 'owner', 'effect', 'duplicate'] as const)(
    'interrupted validation admits only the exact original readback (%s)', condition => {
        const { store, state, job, commit, result, check, put, qa } = interruptedValidation();
        const read = () => supplement(store, [], [], () => 'clear');
        const lead = read()[0], entry = reserve({ store, lead, read }, commit)!;
        const options = () => independentOperations(store, read()[0], undefined, entry.claim);
        if (condition === 'missing') {
            put(qa.id, 'completed-output.json', { ...result, commit: 'changed' });
            expect(options()).toEqual([]);
            return;
        }
        expect(options().map(o => o.action)).toEqual(['reconcile-validation']);
        const [choice] = options();
        if (condition === 'changed') writeFileSync(check, 'Changed evidence');
        if (condition === 'owner') store.state.workLog!.push({ requestId: job.id, status: 'running' } as never);
        if (condition === 'effect') store.putEffect({ id: 'attempt', work: lead.work, status: 'uncertain' } as never);
        if (condition === 'duplicate') state.requests = [{ action: 'reconcile-validation', key: job.key, head: qa.id, status: 'blocked' } as never];
        if (condition === 'eligible') {
            const receipt = admitIndependent(choice, entry);
            expect(state.requests).toMatchObject([{ id: receipt, key: job.key, head: qa.id, action: 'reconcile-validation' }]);
            expect(() => admitIndependent(choice, entry)).toThrow();
        } else {
            expect(() => admitIndependent(choice, entry)).toThrow();
            expect(state.requests ?? []).toHaveLength(condition === 'duplicate' ? 1 : 0);
        }
    });

test('a stopped draft can use its exact card for independent read-back without repeating publication', async () => {
    const f = fakeGitHub(5, { onDisk: true }), { store, state, delivery } = f;
    store.state.coordination!.enabled = true;
    const job = f.candidate({ stage: 'draft', admittedAssignees: ['JFusco'] }), root = f.artifactRoot(job);
    state.cards.push({ id: 'pr-card', number: 200, kind: 'PullRequest', status: 'ready' });
    writeFileSync(resolve(root, 'pr.json'), JSON.stringify({ title: 'fix(sources): restore scans', body: '## Summary\nRestores.\n## Linked issue\nCloses #5\n' }));
    await claimedDelivery(store, job, async () => {});
    await claimedDelivery(store, job, async () => {
        const result = await harnessDraft(delivery, job, root);
        job.pr = result.prId;
        job.prUrl = state.prs[0].html_url;
        job.steps.push({ stage: 'draft', result });
        await expect(linkDraftIssue(delivery, job, state.issue, root)).rejects.toThrow(DRAFT_COMMENT_REFUSAL);
    });
    job.status = 'blocked';
    job.stop = { kind: 'unclassified', at: store.clock.now().toISOString() };
    job.detail = 'Error: ' + DRAFT_COMMENT_REFUSAL;
    scheduleStoppedCards(store);
    const card = store.state.coordination!.requests!.at(-1)!;
    card.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: card.id }, 'fixture', card.action, 'delivery')!;
    await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, card));
    card.status = 'completed';
    store.finishClaim(claim.id, 'completed');
    const read = () => supplement(store, [], [], () => 'clear');
    const lead = read()[0], entry = reserve({ store, lead, read }, 'b'.repeat(40))!;
    expect(available(store, lead, undefined, entry.claim)).toBeUndefined();
    const calls = state.calls.length, options = independentOperations(store, lead, undefined, entry.claim);
    expect(options.map(o => o.action)).toEqual(['refresh','reconcile-preparation']);
    const receipt = admitIndependent(options[1], entry);
    const request = store.state.coordination!.requests!.at(-1)!;
    expect(request).toMatchObject({ id: receipt, head: job.stoppedCard!.id, key: job.key,
        action: 'reconcile-preparation', status: 'queued', lane: 'delivery' });
    request.status = 'blocked';
    expect(() => admitIndependent(options[1], entry)).toThrow();
    expect(state.calls).toHaveLength(calls);
});
