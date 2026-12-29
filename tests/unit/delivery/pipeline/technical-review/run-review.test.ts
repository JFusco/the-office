import { ProjectProgress } from '../../../../../server/delivery/board/project-progress';
import { learningLesson } from '../../../knowledge/knowledge-fixture';
import Ajv from 'ajv';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { Agents, ResultSchema } from '../../../../../server/workers/agents';
import { TechnicalReviewWriterResultSchema } from '../../../../../server/workers/stage-result-schema';
import { markerReceipt } from '../../../../../server/delivery/recovery/marker/receipt';
import { projectById } from '../../../../../server/office/projects';
import { Store } from '../../../../../server/store/store';
import { coordination } from '../../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { artifact, digest } from '../../../../../server/store/readback-evidence';
import { continuationWorktree } from '../../../../../server/delivery/recovery/implementation/continuation-evidence';
import { storeReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import { checkoutIdentity } from '../../../../../server/delivery/pipeline/technical-review/checkout';
import { inspectTechnicalReviews } from '../../../../../server/delivery/pipeline/technical-review/inspect-review';
import { runTechnicalReview } from '../../../../../server/delivery/pipeline/technical-review/run-review';
import { compareHandoffs } from '../../../../../server/delivery/pipeline/technical-review/compare-handoffs';
import { prepareWriterHandoff } from '../../../../../server/delivery/pipeline/technical-review/writer-handoff';
import { reviewInstructionsSnapshot } from '../../../../../server/delivery/pipeline/technical-review/instructions';
import { readReviewAttempt, recordReviewDecision, recordReviewManifest, startReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { admitTechnicalReviewPark, publishTechnicalReviewPark } from '../../../../../server/delivery/parking/technical-review-park';
import { resumeParked } from '../../../../../server/delivery/parking/resume';
import { requeueCandidateReview } from '../../../../../server/scheduling/review-transitions';
import { teamReviewedHead } from '../../../../../server/delivery/readiness/team-review';
import { officePRContent } from '../../../../../server/delivery/publication/pr-body';
import { claimedDelivery, registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import { implementInstruction } from '../../../../../server/delivery/harness/stage-instructions';
import { deliveryInputSha256 } from '../../../../../server/github/github-context';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import type { AssignedIssue, TicketJob, WorkApproach, WorkTime } from '../../../../../src/shared';

test.each([
    'accepted-technical-review', 'review-instructions-superseded', 'checkout-instructions-superseded',
    'delivery-authority-refused', 'manifest-missing', 'manifest-altered', 'result-missing', 'result-altered',
    'execution-completion-missing', 'provider-binding-altered',
    'reduce-review', 'reduce-browser', 'developer-checks', 'marker-browser', 'marker-checks',
] as const)('reopens exact CLI evidence and the durable decision (%s)', async scenario => {
    const marker = scenario === 'marker-browser' || scenario === 'marker-checks';
    const savedPrerequisites = marker || scenario === 'reduce-review' || scenario === 'reduce-browser' || scenario === 'developer-checks';
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-receipt-'));
    const path = resolve(root, 'office.sqlite');
    const project = projectById(savedPrerequisites ? 'cms-field-vocabulary' : 'brain');
    const store = new Store(path, project, root);
    try {
        store.state.coordination = coordination();
        const head = 'b'.repeat(40), branch = 'codex/5-review', worktree = resolve(root, 'worktree');
        const url = `https://github.com/${project.repository}/issues/5`;
        mkdirSync(resolve(worktree, '.git'), { recursive: true });
        let issueBody = 'Original synthetic instructions';
        let reviewerReturned = false;
        const stale = scenario === 'review-instructions-superseded' || scenario === 'checkout-instructions-superseded';
        const accepted = scenario === 'accepted-technical-review';
        const priorLesson = learningLesson('prior-review');
        if (accepted) store.state.knowledge!.lessons = [priorLesson];
        let dispatchedPrompt = '';
        const assigned: AssignedIssue = { key: 'GH-5', summary: 'Synthetic issue', url, assignee: 'JFusco',
            status: 'open', statusId: '', updated: '2026-12-01T13:00:00Z', type: 'issue', subtask: false };
        store.state.coordination.listener.assigned = [assigned];
        const changedArtifact = /^(manifest|result|execution-completion|provider-binding)-(missing|altered)$/.exec(scenario);
        const approach: WorkApproach = { plan: 'none', review: savedPrerequisites ? 'full' : 'focused',
            validation: savedPrerequisites ? 'browser' : 'developer-checks', checks: ['pnpm run verify:ci'], reason: 'Fixture' };
        const verdict = {
            outcome: 'passed', summary: 'Synthetic independent verdict', blocker: '', commit: head, branch, worktree,
            prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '', prerequisites: null, resolution: null,
            approach: savedPrerequisites ? { ...approach, review: scenario === 'reduce-review' ? 'focused' : 'full',
                validation: scenario === 'developer-checks' || scenario === 'marker-checks' ? 'developer-checks' : scenario === 'reduce-browser' || scenario === 'marker-browser' ? 'independent-checks' : 'browser' } : null,
            findings: [], receipts: [], knowledgeCitations: [], citedInputIds: ['writer-evidence-1'],
            evidence: [{ id: 'review', kind: 'review', summary: 'Checks inspected', path: '', commit: head, environment: '', url: '', observedAt: '' }],
        };
        const session = '788c1b1a-b247-4212-846d-91ee926b3ec5';
        const agents = new Agents(store, async (program, args, options) => {
            expect(program).toBe('codex');
            expect(options?.input).toContain('Original synthetic instructions');
            if (accepted) dispatchedPrompt = String(options?.input);
            expect(options?.input).toContain('Keep filesystem writes prohibited');
            expect(options?.input).toContain(checks.path);
            expect(readFileSync(checks.path, 'utf8')).toBe('Verified synthetic checks');
            const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
            expect(new Ajv().compile(schema)(verdict)).toBe(true);
            expect(ResultSchema.parse(verdict)).toEqual(verdict);
            if (scenario === 'review-instructions-superseded') issueBody = 'Newer synthetic instructions';
            if (scenario === 'delivery-authority-refused') assigned.dashboardDisposition = 'candidate';
            reviewerReturned = true;
            const events = [ { type: 'thread.started', thread_id: session },
                { type: 'item.completed', item: { type: 'agent_message', text: '```json\n' + JSON.stringify(verdict) + '\n```' } },
            ].map(event => JSON.stringify(event));
            events.forEach(event => options?.onLine?.(event));
            return events.join('\n');
        });
        const delivery = new GitHubDelivery(store, { agents } as never, async (program, args) => {
            if (program === 'gh' && args[1].endsWith('/pulls/6')) return JSON.stringify({
                number: 6, html_url: `https://github.com/${project.repository}/pull/6`,
                base: { repo: { full_name: project.repository }, ref: project.target }, head: { sha: 'c'.repeat(40) },
                state: 'closed', merged: true, updated_at: '2026-12-01T13:00:00Z', merge_commit_sha: 'd'.repeat(40),
            });
            if (program === 'gh') return args[1].includes('/comments?') ? '[]' : JSON.stringify({
                number: 5, title: 'Synthetic issue', html_url: url, updated_at: '2026-12-01T13:00:00Z', state: 'open',
                body: issueBody, labels: [], assignees: [{ id: 1, login: 'JFusco' }],
            });
            if (args[0] === 'remote') {
                if (accepted && !reviewerReturned && store.state.workLog?.some(work => work.stage === 'github-review')) {
                    priorLesson.status = 'retired';
                    store.state.knowledge!.lessons = [priorLesson, learningLesson('current-review')];
                }
                if (reviewerReturned && scenario === 'checkout-instructions-superseded') issueBody = 'Newer synthetic instructions';
                if (reviewerReturned && changedArtifact) {
                    const attempt = store.state.workLog!.at(-1)!.id;
                    const names: Record<string, string> = { manifest: 'technical-review-assignment.json', result: 'result.json',
                        'execution-completion': 'execution-completion.json', 'provider-binding': 'provider.json' };
                    const file = resolve(root, 'sessions', attempt, names[changedArtifact[1]]);
                    rmSync(file);
                    if (changedArtifact[2] === 'altered') writeFileSync(file, '{}');
                }
                return `https://github.com/${project.repository}.git`;
            }
            if (args[0] === 'branch') return branch;
            if (args.includes('--show-toplevel')) return worktree;
            if (args[0] === 'rev-parse') return head;
            if (args.includes('--porcelain=v2')) return `# branch.oid ${head}\n# branch.head ${branch}\n`;
            if (args[0] === 'status') return '';
            throw new Error('Unexpected fixture command');
        });
        delivery.enqueue('GH-5');
        const job = delivery.jobs[0];
        registerDeliveryFixture(store, job);
        job.admittedAssignees = ['JFusco'];
        job.stage = 'review';
        job.status = 'queued';
        job.head = head;
        job.branch = branch;
        job.worktree = worktree;
        job.approach = approach;
        const artifactsRoot = resolve(root, 'ticket-work', job.id);
        mkdirSync(artifactsRoot, { recursive: true });
        const checks = storeReviewBytes(root, resolve(artifactsRoot, 'checks'), 'Verified synthetic checks');
        const writer = { ...verdict, summary: 'Accepted developer handoff', approach: job.approach, citedInputIds: [],
            evidence: [{ ...verdict.evidence[0], kind: 'checks' as const, path: checks.path }] };
        const { citedInputIds: _reviewCitations, ...legacyWriter } = writer;
        expect(ResultSchema.parse(legacyWriter).paidRuns).toBeNull();
        job.steps.push({ stage: 'implement', result: ResultSchema.parse(legacyWriter) });
        // A provisional same-head pass must never satisfy this writer's review gate.
        job.steps.push({ stage: 'review', result: ResultSchema.parse(verdict) });
        job.technicalReviewWriter = { step: 0, resultSha256: digest(job.steps[0].result), attempt: 'writer', claim: 'writer-claim',
            candidate: { head, branch, worktree, checkoutSha256: checkoutIdentity(worktree) },
            savedResult: storeReviewBytes(root, resolve(artifactsRoot, 'writer.json'), JSON.stringify(job.steps[0].result)),
            inputs: [{ id: 'writer-evidence-1', locator: checks.path, suppliedBy: 'writer', producer: 'writer',
                expectedSha256: checks.sha256, required: true, artifact: checks, gap: null }] };
        if (marker) job.technicalReviewWriter.markerRecovery = 'marker-readback';
        else if (savedPrerequisites) {
            const at = '2026-12-01T13:00:00Z';
            job.prerequisites = [{ target: { projectId: project.id, kind: 'pr', id: '6' }, condition: 'pr-merged',
                evidence: 'Synthetic prerequisite', observedAt: at }];
            const originalWorker: WorkTime = { id: 'writer', role: 'developer', task: 'Synthetic writer', ticket: job.key,
                stage: 'github-implement', requestId: job.id, sessionId: 'original-session', provider: 'claude', model: 'fixture',
                effort: '', status: 'completed', processId: 2147483647, startedAt: at, endedAt: at, lastHeartbeatAt: at,
                elapsedMs: 0, queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: at };
            (store.state.workLog ??= []).push(originalWorker);
            const nativePath = resolve(artifactsRoot, 'writer.json');
            const proof = storeReviewBytes(root, resolve(artifactsRoot, 'saved-prerequisites.json'), JSON.stringify({
                originalWorkId: originalWorker.id, head, prerequisites: job.prerequisites, findingIds: [],
                originalWorker, files: [artifact(store, nativePath)], native: { root, file: artifact(store, nativePath) },
                worktree: continuationWorktree(worktree),
            }));
            job.savedPrerequisiteHandoff = { originalWorkId: originalWorker.id, fromHead: '', head, stage: 'implement',
                proofPath: proof.path, proofSha256: proof.sha256, findingIds: [], at };
        }
        await claimedDelivery(store, job, () => runTechnicalReview(delivery, job, artifactsRoot, new Set(),
            inputs => JSON.stringify(inputs), 10000, 10000));
        expect(job.stage).toBe(accepted ? 'draft' : 'review');
        expect(job.status).toBe(accepted || stale ? 'queued' : 'blocked');
        // A blocked decline records its stop at the decision time; a decision that queues the job records none.
        expect(job.stop).toEqual(accepted || stale ? undefined : { kind: 'unclassified', at: job.updatedAt });
        expect(!!job.technicalReviewCredit).toBe(accepted);
        expect(!!teamReviewedHead(store, job)).toBe(accepted);
        expect(officePRContent(job, 5, 'Fixture').body.includes('Independent review passed on')).toBe(accepted);
        expect(job.approach).toEqual(approach);
        const receipt = inspectTechnicalReviews(root, project.id, job.id);
        const hasManifest = changedArtifact?.[1] !== 'manifest';
        expect(receipt).toMatchObject({ attempts: [{
            status: 'decided', integrity: { manifest: hasManifest ? 'verified' : changedArtifact?.[2],
                result: changedArtifact?.[1] === 'result' ? changedArtifact[2] : 'verified' },
            ...(hasManifest ? { candidate: { head, branch }, writerAttempt: 'writer' } : {}),
            decision: { disposition: stale ? 'superseded' : accepted ? 'accepted' : 'declined', verdict: 'passed',
                reason: stale ? 'review-instructions-superseded' : savedPrerequisites ? 'review-approach-refused' : scenario,
                citedInputIds: ['writer-evidence-1'] },
        }] });
        expect(JSON.stringify(receipt)).not.toContain('Original synthetic instructions');
        if (hasManifest) {
            const attempt = store.state.workLog!.at(-1)!.id;
            if (accepted) {
                const saved = readReviewAttempt(store.db, project.id, attempt)!;
                const issued = JSON.parse(readFileSync(saved.manifest!.path, 'utf8'));
                expect(dispatchedPrompt).toContain('Guidance current-review');
                expect(dispatchedPrompt).not.toContain('Guidance prior-review');
                expect(readFileSync(issued.prompt.path, 'utf8')).toBe(dispatchedPrompt);
                const supplied = JSON.parse(readFileSync(issued.lessons.path, 'utf8'));
                expect(supplied.selected).toEqual([{ scope: 'project', id: 'current-review', revision: 1 }]);
                const observed = saved.decision!.observed!;
                const replay = compareHandoffs({
                    attempt: saved, repository: project.repository, candidate: { head, branch, worktree, checkoutSha256: checkoutIdentity(worktree) },
                    writer: { id: 'writer', claim: 'writer-claim' }, reviewer: { id: attempt, claim: saved.claim, readOnly: true },
                    humanSha256: observed.humanSha256, githubSha256: observed.githubSha256,
                    providerReads: null, lookups: [], read: ref => readFileSync(ref.path),
                }, { recorded: { outcome: saved.decision!.verdict, citations: saved.decision!.citedInputIds,
                    inputTokens: null, outputTokens: null, elapsedMs: null } });
                expect(issued.version).toBe(1);
                expect(replay).toMatchObject({ compared: false, changed: null, gaps: ['provider-inventory'], lost: [] });
                expect(readReviewAttempt(store.db, project.id, attempt)).toEqual(saved);
            }
            expect(inspectTechnicalReviews(root, project.id, job.id, attempt, true)).toMatchObject({ attempts: [{
                integrity: { schema: 'verified', prompt: 'verified' },
                privateInputs: { prompt: expect.stringContaining('Original synthetic instructions') },
            }] });
        }
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each([false, true, 'before-block', 'in-human-lane', 'during-board-read', 'pickup-changed', 'pickup-off'])('recovers a stale review park after restart (comment dispatched: %s)', async dispatched => {
    const beforeBlock = typeof dispatched === 'string';
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-park-'));
    const path = resolve(root, 'office.sqlite'), project = projectById('brain');
    let store = new Store(path, project, root);
    try {
        store.state.coordination = coordination();
        const head = 'b'.repeat(40), at = '2026-12-01T13:00:00Z', issueUrl = `https://github.com/${project.repository}/issues/5`;
        let issueBody = 'Original synthetic instructions', lane = 'progress', interrupt = false;
        let changeDuringBoardRead = false;
        let laneWrites = 0, commentWrites = 0;
        const comments: { id: number; html_url: string; body: string; user: { login: string } }[] = [];
        const execute: GitHubDelivery['execute'] = async (program, args, options) => {
            expect(program).toBe('gh');
            if (args[1] === 'graphql') {
                const { query, variables } = JSON.parse(String(options?.input));
                if (query.includes('updateProjectV2ItemFieldValue')) {
                    laneWrites++;
                    lane = variables.option;
                    return JSON.stringify({ data: {} });
                }
                if (query.includes('projectV2(number:')) return JSON.stringify({ data: { user: { projectV2: { id: 'board',
                    fields: { nodes: [{ id: 'status', name: 'Status', options: [
                        { id: 'progress', name: 'In progress' }, { id: 'block', name: 'Block' }, { id: 'ready', name: 'Ready' },
                        { id: 'done', name: 'Done' }, { id: 'backlog', name: 'Backlog' }, { id: 'review', name: 'In review' },
                    ] }], pageInfo: { hasNextPage: false } } } } } });
                if (query.includes('items(first:')) return JSON.stringify({ data: { node: { items: {
                    nodes: [{ id: 'card', content: { __typename: 'Issue', number: 5, repository: { nameWithOwner: project.repository } } }],
                    pageInfo: { hasNextPage: false },
                } } } });
                if (changeDuringBoardRead && query.includes('fieldValues')) {
                    changeDuringBoardRead = false;
                    issueBody = 'Newer synthetic instructions';
                    lane = 'done';
                }
                return JSON.stringify({ data: { node: { id: 'card', fieldValues: {
                    nodes: [{ field: { id: 'status' }, optionId: lane }], pageInfo: { hasNextPage: false },
                } } } });
            }
            if (args.includes('POST')) {
                commentWrites++;
                comments.push({ id: 7, html_url: `${issueUrl}#issuecomment-7`, body: args.at(-1)!.slice(5), user: { login: 'JFusco' } });
                throw new Error('Interrupted after comment dispatch');
            }
            if (args[1].includes('/comments?')) return JSON.stringify(args.includes('--slurp') ? [comments] : comments);
            if (interrupt && !dispatched && lane === 'block') throw new Error('Interrupted before comment dispatch');
            return JSON.stringify({ number: 5, title: 'Synthetic issue', html_url: issueUrl, updated_at: at,
                state: 'open', body: issueBody, labels: [], assignees: [{ id: 1, login: 'JFusco' }] });
        };
        const delivery = new GitHubDelivery(store, {} as never, execute);
        delivery.enqueue('GH-5');
        const job = delivery.jobs[0], attemptId = 'original-review', claim = 'original-claim';
        registerDeliveryFixture(store, job);
        Object.assign(job, { stage: 'review', head, admittedAssignees: ['JFusco'] });
        const result = ResultSchema.parse({ outcome: 'blocked', summary: 'Synthetic decision', blocker: '', commit: head,
            branch: 'fixture', worktree: root, prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '', prerequisites: null, approach: null,
            findings: [], evidence: [], receipts: [], resolution: { kind: 'scope', findingIds: [], evidenceIds: ['fixture'] } });
        job.steps.push({ stage: 'review', result, workerId: attemptId });
        const inputs = await reviewInstructionsSnapshot(delivery, job);
        const dir = resolve(root, 'sessions', attemptId);
        mkdirSync(dir, { recursive: true });
        const ref = storeReviewBytes(root, resolve(dir, 'fixture-input'), '{}');
        const manifest = storeReviewBytes(root, resolve(dir, 'manifest.json'), JSON.stringify({
            version: 1, stage: 'github-review', project: project.id, repository: project.repository, ticket: job.key,
            job: job.id, claim, attempt: attemptId, issuedAt: at, writer: { step: 0, resultSha256: ref.sha256, attempt: 'writer',
                claim: 'writer-claim', candidate: { head, branch: 'fixture', worktree: root, checkoutSha256: ref.sha256 }, savedResult: ref, inputs: [] },
            humanSha256: inputs.humanSha256, githubSha256: inputs.githubSha256, githubObservedAt: inputs.githubObservedAt,
            prompt: ref, schema: ref, instructions: ref, lessons: null,
        }));
        startReviewAttempt(store.db, { project: project.id, id: attemptId, job: job.id, claim, created_at: at });
        recordReviewManifest(store.db, project.id, attemptId, manifest);
        const original = readReviewAttempt(store.db, project.id, attemptId)!;
        store.transaction(() => {
            expect(admitTechnicalReviewPark(delivery, job, result, attemptId)).toBe(true);
            recordReviewDecision(store.db, original, { version: 1, at, disposition: 'declined', reason: 'review-park-queued',
                verdict: 'blocked', citedInputIds: [], lookupSha256: null, unresolvedWrite: false, transition: null });
        });
        const effect = `harness:${job.id}:park-comment:1`;
        if (!beforeBlock) {
            interrupt = true;
            await expect(claimedDelivery(store, job, () => publishTechnicalReviewPark(delivery, job))).rejects.toThrow('Interrupted');
            expect(job.parked).toMatchObject({ published: false, technicalReview: { blockVerified: true } });
            expect(store.getEffect(effect)?.status).toBe(dispatched ? 'uncertain' : undefined);
            expect(lane).toBe('block');
        }
        job.status = 'interrupted';
        store.save();

        store.close();
        store = new Store(path, project, root);
        interrupt = false;
        if (dispatched === 'during-board-read') changeDuringBoardRead = true;
        else if (dispatched === 'pickup-changed') store.state.coordination!.pickup = { enabled: true, status: 'Backlog' };
        // The same lane with pickup turned off: the saved instruction would promise a card move that resumes nothing.
        else if (dispatched === 'pickup-off') store.state.coordination!.pickup = { enabled: false, status: 'Ready' };
        else issueBody = 'Newer synthetic instructions';
        if (dispatched === 'in-human-lane') lane = 'done';
        const restarted = new GitHubDelivery(store, {} as never, execute), current = restarted.jobs[0];
        requeueCandidateReview(current, store);
        await expect(claimedDelivery(store, current, () => publishTechnicalReviewPark(restarted, current))).resolves.toBe(true);
        expect(laneWrites).toBe(beforeBlock ? 0 : 1);
        expect(commentWrites).toBe(dispatched === true ? 1 : 0);
        expect(current.status).toBe('blocked');
        if (dispatched === true) {
            expect(current.parked?.published).toBe(true);
            expect(store.getEffect(effect)).toMatchObject({ status: 'verified', receipt: { id: 7, url: `${issueUrl}#issuecomment-7` } });
        } else {
            expect(current.parked).toMatchObject({ published: false, technicalReview: { supersededAt: expect.any(String) } });
            expect(store.getEffect(effect)).toBeUndefined();
            if (dispatched === 'pickup-off') {
                expect(current.detail).toBe('Technical review decision superseded before its comment was sent. Automatic pickup is turned off, so a card move does not request a fresh review.');
                store.state.coordination!.pickup = { enabled: true, status: 'Ready' };
            }
            expect(() => requeueCandidateReview(current, store)).toThrow('authorized pickup lane');
            store.close();
            store = new Store(path, project, root);
        }
        const jobs = store.state.coordination!.jobs!, resumed = jobs[0];
        const assigned: AssignedIssue = { key: resumed.key, summary: 'Synthetic issue', url: issueUrl, assignee: 'JFusco',
            status: 'open', statusId: '', updated: at, type: 'issue', subtask: false, pickupStatus: 'Block' };
        const pickup = { enabled: true, status: dispatched === 'pickup-changed' ? 'Backlog' : 'Ready' };
        expect(resumeParked(store, jobs, [assigned], pickup, new Map(), store.clock.now())).toEqual([]);
        expect(resumeParked(store, jobs, [{ ...assigned, pickupStatus: pickup.status }], pickup, new Map(), store.clock.now())).toEqual([resumed.key]);
        expect(resumed).toMatchObject({ stage: 'review', status: 'queued', head,
            technicalReviewResume: { attempt: attemptId, head, pickup: pickup.status } });
        if (dispatched === 'pickup-changed') {
            lane = 'backlog';
            await claimedDelivery(store, resumed, () => new ProjectProgress(store, execute).reviewStarted(resumed));
            expect(lane).toBe('review');
            expect(laneWrites).toBe(1);
            expect(commentWrites).toBe(0);
        }
        expect(resumed.parked).toBeUndefined();
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('Claude writer JSON uses the exact issued schema and the nullable legacy reader stays compatible', async () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-writer-schema-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        const artifactsRoot = resolve(root, 'ticket-work');
        mkdirSync(artifactsRoot);
        const writer = {
            outcome: 'passed', commit: 'a'.repeat(40), branch: 'codex/comparison', worktree: root,
            prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '', prerequisites: null, approach: null, resolution: null,
            summary: 'Synthetic comparison handback', blocker: '', receipts: [], evidence: [], findings: [], knowledgeCitations: [],
            expectedReviewInputs: [
                { id: 'historic', locator: 'synthetic://scanner/#section', path: null, expectedSha256: 'e'.repeat(64), producer: 'synthetic-scanner', coverage: 'missing' },
                { id: 'original', locator: 'synthetic://runtime/inventory', path: null, expectedSha256: null, producer: null, coverage: 'partial' },
            ],
        };
        const runner = new Agents(store, async (program, args, options) => {
            expect(program).toBe('claude');
            const session = args[args.indexOf('--session-id') + 1];
            const nativeSchema = JSON.parse(args[args.indexOf('--json-schema') + 1]);
            expect(nativeSchema).toEqual(JSON.parse(readFileSync(resolve(root, 'sessions', session, 'schema.json'), 'utf8')));
            expect(new Ajv().compile(nativeSchema)(writer)).toBe(true);
            expect(options?.input).toContain('original ownership is unresolved');
            const events = [
                { type: 'system', subtype: 'init', session_id: session, model: 'claude-opus-5-6' },
                { type: 'assistant', session_id: session, message: { id: 'fixture', model: 'claude-opus-5-6', content: [] } },
                { type: 'result', session_id: session, subtype: 'success', is_error: false, structured_output: writer,
                    modelUsage: { 'claude-opus-5-6': {} }, usage: { input_tokens: 1, output_tokens: 1 } },
            ].map(event => JSON.stringify(event));
            events.forEach(event => options?.onLine?.(event));
            return events.join('\n');
        });
        await expect(runner.run('developer', 'Synthetic required comparison', ResultSchema, {
            stage: 'github-implement', cwd: root, artifactsRoot, technicalReviewWriter: true,
        })).resolves.toEqual(writer);
        const saved = store.state.workLog!.at(-1)!;
        const persisted = JSON.parse(readFileSync(resolve(root, 'sessions', saved.id, 'result.json'), 'utf8'));
        expect(ResultSchema.parse(persisted.result)).toMatchObject({ paidRuns: null, expectedReviewInputs: writer.expectedReviewInputs });
        const { expectedReviewInputs: _declared, ...legacy } = writer;
        expect(ResultSchema.parse(legacy)).toMatchObject({ paidRuns: null });
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['github-implement', 'github-update-base'] as const)('writes the marker receipt only for the implementation writer (%s)', async stage => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-marker-writer-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        const job = 'job-5', artifactsRoot = resolve(root, 'ticket-work', job);
        mkdirSync(artifactsRoot, { recursive: true });
        const runner = new Agents(store, async (program, args) => {
            expect(program).toBe('claude');
            const session = args[args.indexOf('--session-id') + 1];
            const path = resolve(artifactsRoot, 'review-writer-' + session, 'checks.log');
            writeFileSync(path, 'Synthetic exact-head checks');
            const commit = 'a'.repeat(40);
            const result = {
                outcome: 'passed', summary: 'Synthetic writer result', blocker: '', commit,
                branch: 'codex/5-marker', worktree: root, prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '',
                prerequisites: null, approach: null, resolution: null, findings: [], receipts: [],
                knowledgeCitations: [], expectedReviewInputs: [],
                evidence: [{ id: 'checks', kind: 'checks', summary: 'Synthetic checks', path, commit, environment: '', url: '', observedAt: '' }],
            };
            return [
                { type: 'system', subtype: 'init', session_id: session, model: 'claude-opus-5-6' },
                { type: 'assistant', session_id: session, message: { id: 'fixture', model: 'claude-opus-5-6', content: [] } },
                { type: 'result', session_id: session, subtype: 'success', is_error: false, structured_output: result,
                    modelUsage: { 'claude-opus-5-6': {} }, usage: { input_tokens: 1, output_tokens: 1 } },
            ].map(event => JSON.stringify(event)).join('\n');
        });
        await runner.run('developer', 'Synthetic writer checks', TechnicalReviewWriterResultSchema, {
            stage, requestId: job, cwd: root, artifactsRoot, technicalReviewWriter: true,
        });
        const worker = store.state.workLog!.at(-1)!;
        const saved = JSON.parse(readFileSync(resolve(root, 'sessions', worker.id, 'result.json'), 'utf8'));
        const recomputed = markerReceipt(store, job, worker.id, saved.result);
        expect(recomputed).toMatch(/^[a-f0-9]{64}$/);
        if (stage === 'github-implement') expect(saved.markerEvidence).toBe(recomputed);
        else expect(saved).not.toHaveProperty('markerEvidence');
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each([true, false])('an ordinary writer is told one check-output folder, the one the review gate owns (review-checked: %s)', async reviewChecked => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-writer-folder-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        const artifactsRoot = resolve(root, 'ticket-work', 'job-5');
        mkdirSync(artifactsRoot, { recursive: true });
        const job = { worktree: resolve(root, 'worktree'), branch: 'codex/5-folder', candidateBase: 'c'.repeat(40) } as TicketJob;
        const stage = `Synthetic ticket delivery · implement\n${implementInstruction(store.project, job, 5, artifactsRoot)}`;
        let input = '';
        const runner = new Agents(store, async (_program, _args, options) => {
            input = String(options?.input);
            throw new Error('captured');
        });
        await expect(runner.run('developer', stage, ResultSchema, {
            stage: 'github-implement', cwd: root, artifactsRoot, ...(reviewChecked ? { technicalReviewWriter: true } : {}),
        })).rejects.toThrow('captured');
        const worker = store.state.workLog!.at(-1)!.id;
        const owned = resolve(artifactsRoot, `review-writer-${worker}`);
        const writerSentence = `\nFor this assigned writer, save the full output files of required repository checks for the returned commit, and the local copy at each expectedReviewInputs path, under ${owned} and use their exact paths in the structured result. Keep the PR proposal at its separately instructed path.`;
        expect(input).toContain(`Write ${artifactsRoot}/pr.json as `);
        if (reviewChecked) {
            expect(input).toContain(`save their full output under ${owned}.`);
            expect(input).not.toContain(`save their full output under ${artifactsRoot}.`);
            expect(input.split(writerSentence)).toHaveLength(2);
            expect(existsSync(owned)).toBe(true);
        } else {
            expect(input).toContain(`save their full output under ${artifactsRoot}.`);
            expect(input).not.toContain('review-writer-');
            expect(existsSync(owned)).toBe(false);
        }
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('an unbound writer’s required checks at the job root are unowned', async () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-writer-handoff-'));
    const project = projectById('cms-field-vocabulary');
    const store = new Store(':memory:', project, root);
    try {
        store.state.coordination = coordination();
        const head = 'b'.repeat(40), branch = 'codex/5-checks', worktree = resolve(root, 'worktree');
        mkdirSync(resolve(worktree, '.git'), { recursive: true });
        const delivery = new GitHubDelivery(store, {} as never, async (program, args) => {
            expect(program).toBe('git');
            if (args[0] === 'remote') return `https://github.com/${project.repository}.git`;
            if (args[0] === 'branch') return branch;
            if (args[0] === 'rev-parse') return args.includes('--show-toplevel') ? worktree : head;
            if (args.includes('--porcelain=v2')) return `# branch.oid ${head}\n# branch.head ${branch}\n`;
            if (args[0] === 'status') return '';
            throw new Error('Unexpected fixture command');
        });
        delivery.enqueue('GH-5');
        const job = delivery.jobs[0];
        registerDeliveryFixture(store, job);
        Object.assign(job, { head, branch, worktree });
        const artifactsRoot = resolve(root, 'ticket-work', job.id);
        mkdirSync(artifactsRoot, { recursive: true });
        const checksPath = resolve(artifactsRoot, 'checks.txt');
        writeFileSync(checksPath, 'Synthetic check output');
        const result = ResultSchema.parse({ outcome: 'passed', summary: 'Synthetic writer result', blocker: '', commit: head,
            branch, worktree, prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '', prerequisites: null, approach: null,
            resolution: null, findings: [], receipts: [], evidence: [{ id: 'checks', kind: 'checks', summary: 'Synthetic checks',
                path: checksPath, commit: head, environment: '', url: '', observedAt: '' }] });
        job.steps.push({ stage: 'implement', result });
        const originalCandidate = JSON.stringify({ id: job.id, stage: job.stage, head, branch, worktree });

        await claimedDelivery(store, job, async () => {
            const claimId = currentAssignment()!.claim.id, at = store.clock.now().toISOString();
            const id = 'writer-1', session = 'writer-session', provider = 'claude';
            const dir = resolve(root, 'sessions', id);
            mkdirSync(dir, { recursive: true });
            const saved = storeReviewBytes(root, resolve(dir, 'result.json'), JSON.stringify({ session, provider, result }));
            storeReviewBytes(root, resolve(dir, 'execution-completion.json'), JSON.stringify({
                workerId: id, session, provider, resultSha256: saved.sha256,
            }));
            storeReviewBytes(root, resolve(dir, 'assignment.json'), JSON.stringify({ id, claimId }));
            const worker: WorkTime = { id, claimId, role: 'developer', task: 'Synthetic writer', ticket: job.key,
                stage: 'github-implement', requestId: job.id, sessionId: session, provider, model: 'fixture', effort: '',
                status: 'completed', executionStatus: 'completed', startedAt: at, endedAt: at, lastHeartbeatAt: at,
                elapsedMs: 0, queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '' };
            (store.state.workLog ??= []).push(worker);

            const issued = await prepareWriterHandoff(delivery, job, result, 0, new Set(), deliveryInputSha256(store, job.key), originalCandidate);
            expect(issued?.binding.inputs).toMatchObject([
                { locator: checksPath, required: true, producer: null, gap: 'unowned', artifact: null },
            ]);
        });
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});
