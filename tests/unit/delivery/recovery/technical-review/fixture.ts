import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { storeReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import { prepareWriterHandoff } from '../../../../../server/delivery/pipeline/technical-review/writer-handoff';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { recordReviewCompletion, recordReviewDecision, recordReviewManifest, startReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { projectById } from '../../../../../server/office/projects';
import { coordination } from '../../../../../server/scheduling/coordination';
import { digest } from '../../../../../server/store/readback-evidence';
import { Store } from '../../../../../server/store/store';
import { TechnicalReviewResultSchema } from '../../../../../server/workers/stage-result-schema';
import type { EffectIntent, StageResult, WorkTime } from '../../../../../src/shared';
import { registerDeliveryFixture } from '../../../../fixtures/delivery-claim';

export async function reviewFixture(options: { live?: boolean; stoppedCard?: boolean; change?: (result: ReturnType<typeof TechnicalReviewResultSchema.parse>) => void } = {}) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-issued-repair-'));
    const database = resolve(root, 'office.sqlite');
    const project = projectById('cms-field-vocabulary');
    const at = '2026-12-04T13:26:30.000Z';
    const store = new Store(database, project, root, { now: () => new Date(at), monotonic: () => 0 });
    store.state.coordination = coordination();
    const key = 'GH-5', head = 'f'.repeat(40), branch = 'codex/5-example';
    const worktree = resolve(root, 'worktree'), issueUrl = `https://github.com/${project.repository}/issues/5`;
    const issue = { number: 5, html_url: issueUrl, state: 'open', updated_at: '2026-12-04T13:20:00Z',
        title: 'Synthetic source change', body: 'Original issue instructions', labels: [], assignees: [{ id: 1, login: 'JFusco' }] };
    const observedIssue = structuredClone(issue);
    const route = { project: 'board', item: 'card', field: 'status', source: 'reviewing', block: 'blocked' };
    const stopComment = { id: 3000000000, node_id: 'comment-node', issue_url: `https://api.github.com/repos/${project.repository}/issues/5`,
        html_url: issueUrl + '#issuecomment-3000000000', user: { login: 'JFusco' }, body: 'Exact saved Office stop message',
        created_at: '2026-12-04T13:30:37Z', updated_at: '2026-12-04T13:30:37Z', author_association: 'OWNER' };
    const remote = { edited: false, incompleteEdits: false, fullCommentId: String(stopComment.id) as string | undefined, branch: false, dirty: false, lane: route.block,
        revision: '2026-12-04T13:30:34Z', comments: options.stoppedCard ? [stopComment] : [],
        observe: () => {}, writes: 0 };
    const execute: GitHubDelivery['execute'] = async (program, args, command) => {
        if (program === 'git') {
            if (args[0] === 'for-each-ref' && args[1]?.includes('%(worktreepath)')) return 'refs/heads/' + branch;
            if (args[0] === 'remote') return `https://github.com/${project.repository}.git`;
            if (args[0] === 'branch') return branch;
            if (args[0] === 'rev-parse') return args.includes('--show-toplevel') ? worktree : head;
            if (args[0] === 'status' && args.includes('--porcelain=v2')) return `# branch.oid ${head}\n# branch.head ${branch}\n${remote.dirty ? '? edited\n' : ''}`;
            if (args[0] === 'status') return remote.dirty ? ' M source.md' : '';
            if (args[0] === 'ls-remote') return `${'d'.repeat(40)}\trefs/heads/${project.target}\n${remote.branch ? head + '\trefs/heads/' + branch + '\n' : ''}`;
        } else if (program === 'gh') {
            if (args[0] === 'pr') return '[]';
            if (args[1] === 'graphql') {
                const { query, variables } = JSON.parse(String(command?.input));
                if (query.includes('updateProjectV2ItemFieldValue')) {
                    remote.writes++;
                    remote.lane = variables.option;
                    remote.revision = new Date(Date.UTC(2026, 11, 4, 13, 40, remote.writes)).toISOString();
                    return JSON.stringify({ data: {} });
                }
                let data;
                if (query.includes('projectV2(number:')) data = { user: { projectV2: { id: route.project,
                    fields: { nodes: [{ id: route.field, name: 'Status', options: [
                        { id: route.source, name: 'In review' }, { id: route.block, name: 'Blocked' }, { id: 'progress', name: 'In progress' },
                    ] }], pageInfo: { hasNextPage: false } } } } };
                else if (query.includes('items(first:')) data = { node: { items: { nodes: [{ id: route.item,
                    content: { __typename: 'Issue', number: 5, repository: { nameWithOwner: project.repository } } }],
                    pageInfo: { hasNextPage: false } } } };
                else if (query.includes('userContentEdits')) data = { node: { __typename: 'IssueComment', id: stopComment.node_id,
                    fullDatabaseId: remote.fullCommentId, url: stopComment.html_url, body: stopComment.body,
                    issue: { number: 5, url: issueUrl, repository: { nameWithOwner: project.repository } },
                    lastEditedAt: remote.edited ? '2026-12-04T13:30:37Z' : null,
                    userContentEdits: remote.incompleteEdits ? null : { totalCount: 0, nodes: [], pageInfo: { hasNextPage: false } } } };
                else if (query.includes('fieldValues')) data = { node: { id: route.item, fieldValues: { nodes: [{
                    id: 'field-value', optionId: remote.lane, updatedAt: remote.revision, field: { id: route.field },
                }], pageInfo: { hasNextPage: false } } } };
                else throw new Error('Unexpected GraphQL operation');
                return JSON.stringify({ data });
            }
            if (args[1].endsWith('/issues/5/comments') && args.includes('POST')) {
                const id = stopComment.id + 1, body = args.find(arg => arg.startsWith('body='))!.slice(5);
                remote.comments.push({ ...stopComment, id, body, html_url: issueUrl + '#issuecomment-' + id });
                return '{}';
            }
            if (args[1].includes('/issues/comments/' + stopComment.id)) return JSON.stringify(stopComment);
            if (args[1].includes('/comments?')) return JSON.stringify(args.includes('--slurp') ? [remote.comments] : remote.comments);
            if (args[1].endsWith('/issues/5')) { remote.observe(); return JSON.stringify(observedIssue); }
        }
        throw new Error(`Unexpected fixture command ${program} ${args.join(' ')}`);
    };
    const bridge = { firstCompleteAt: at, refresh: async () => {}, forProject: () => ({ project: project.id, key, fresh: true, complete: true, ownership: { status: 'clear' } }) };
    const delivery = new GitHubDelivery(store, {} as never, execute, bridge as never);
    delivery.enqueue(key);
    const job = delivery.jobs[0];
    registerDeliveryFixture(store, job);
    Object.assign(job, { head, branch, worktree, stage: 'implement', status: 'working', updatedAt: at, admittedAssignees: ['JFusco'] });
    const repoFile = resolve(worktree, 'source.md');
    mkdirSync(resolve(worktree, '.git'), { recursive: true });
    writeFileSync(repoFile, 'Synthetic candidate');
    mkdirSync(resolve(root, 'ticket-work', job.id), { recursive: true });
    const evidence = (id: string, path: string) => ({ id, path, kind: 'review' as const, summary: id, commit: head, environment: '', url: '', observedAt: at });
    const negative = TechnicalReviewResultSchema.parse({ outcome: 'blocked', summary: 'One substantive issue', blocker: '', commit: head,
        evidence: [], findings: [{ id: 'original-finding', summary: 'Original private explanation', expected: 'Versioned behavior',
            actual: 'The generated page omits the rule', advisory: false, status: 'open', attempts: 0 }],
        receipts: [], previewUrl: '', worktree, branch, prId: 0, qaRunDir: '', paidRuns: 0, prerequisites: null, approach: null,
        resolution: { kind: 'source-repair', findingIds: ['original-finding'], evidenceIds: ['source', 'saved-check'], release: null },
        knowledgeCitations: [], citedInputIds: ['writer-evidence-1'] });

    const claimStage = (stage: string) => store.claimWork({ kind: 'delivery', id: job.id, projectId: project.id }, 'fixture', stage, 'delivery')!;
    const worker = (id: string, claimId: string, role: 'lead' | 'developer', stage: string, result: StageResult) => {
        const dir = resolve(root, 'sessions', id);
        mkdirSync(dir, { recursive: true });
        const session = id + '-session', provider = 'codex' as const;
        const sealed = storeReviewBytes(root, resolve(dir, 'result.json'), JSON.stringify({ session, provider, result }));
        const proof = { workerId: id, session, provider, resultSha256: sealed.sha256 };
        storeReviewBytes(root, resolve(dir, 'execution-completion.json'), JSON.stringify(proof));
        storeReviewBytes(root, resolve(dir, 'provider.json'), JSON.stringify({ project: project.id, repository: project.repository,
            provider, role, readOnly: role === 'lead' }));
        const work = { id, role, stage, requestId: job.id, claimId, ticket: key, sessionId: session, provider,
            status: role === 'lead' ? 'blocked' : 'completed', executionStatus: 'completed', startedAt: at, endedAt: at };
        (store.state.workLog ??= []).push(work as WorkTime);
        return { completion: { provider, session, resultSha256: sealed.sha256 }, dir };
    };

    const initialClaim = claimStage('implement');
    const writerFile = resolve(root, 'ticket-work', job.id, 'review-writer-writer-1', 'checks.txt');
    mkdirSync(resolve(writerFile, '..'), { recursive: true });
    writeFileSync(writerFile, 'Exact writer output');
    const writerResult = { ...negative, outcome: 'passed' as const,
        evidence: [{ ...evidence('checks', writerFile), kind: 'checks' as const }], findings: [], resolution: null };
    const writer = worker('writer-1', initialClaim.id, 'developer', 'github-implement', writerResult);
    storeReviewBytes(root, resolve(writer.dir, 'assignment.json'), JSON.stringify({ id: 'writer-1', claimId: initialClaim.id }));
    job.steps.push({ stage: 'implement', result: writerResult });
    const originalCandidate = JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree });
    await withAssignment(initialClaim, 'delivery', async () => {
        const issued = await prepareWriterHandoff(delivery, job, writerResult, 0, new Set(), digest([]), originalCandidate);
        if (!issued) throw new Error('The production writer issuer refused the fixture');
        issued.assertCurrent();
        job.technicalReviewWriter = issued.binding;
    });
    store.finishClaim(initialClaim.id, 'completed');
    const checks = job.technicalReviewWriter!.inputs[0].artifact!;
    Object.assign(job, { stage: 'review', status: options.live ? 'working' : 'blocked' });
    negative.evidence.push(evidence('source', repoFile), evidence('saved-check', checks.path));
    options.change?.(negative);
    const reviewClaim = claimStage('review'), attempt = 'review-1';
    const review = worker(attempt, reviewClaim.id, 'lead', 'github-review', negative);
    const source = { issue, comments: [] }, githubSha256 = digest(source), humanSha256 = digest([]);
    const prompt = storeReviewBytes(root, resolve(review.dir, 'prompt'), 'Original prompt');
    const schema = storeReviewBytes(root, resolve(review.dir, 'schema'), '{}');
    const instructions = storeReviewBytes(root, resolve(review.dir, 'instructions'), JSON.stringify({
        source, githubSha256, githubObservedAt: at, human: [], humanSha256,
    }));
    const manifest = { version: 1, stage: 'github-review', project: project.id, repository: project.repository, ticket: key,
        job: job.id, claim: reviewClaim.id, attempt, issuedAt: at, writer: job.technicalReviewWriter, humanSha256,
        githubSha256, githubObservedAt: at, prompt, schema, instructions, lessons: null };
    startReviewAttempt(store.db, { project: project.id, id: attempt, job: job.id, claim: reviewClaim.id, created_at: at });
    recordReviewManifest(store.db, project.id, attempt, storeReviewBytes(root, resolve(review.dir, 'manifest'), JSON.stringify(manifest)));
    recordReviewCompletion(store.db, project.id, attempt, review.completion);
    if (!options.live) {
        store.finishClaim(reviewClaim.id, 'completed');
        job.detail = 'Technical review declined (review-verdict-declined).';
        store.transaction(() => recordReviewDecision(store.db, { project: project.id, id: attempt } as never, {
            version: 1, at, disposition: 'declined', reason: 'review-verdict-declined', verdict: 'blocked',
            citedInputIds: negative.citedInputIds ?? [], lookupSha256: null, unresolvedWrite: false,
            transition: { from: 'review', to: 'review', status: 'blocked' },
            observed: { humanSha256, githubSha256, githubObservedAt: at },
        }));
    }
    if (options.stoppedCard) {
        const card: NonNullable<typeof job.stoppedCard> = { id: 'episode', phase: 'commented', stage: 'review',
            stop: stoppedAt(job), reason: job.detail, repository: project.repository, route };
        job.stoppedCard = card;
        observedIssue.updated_at = '2026-12-04T13:30:44Z';
        const putEffect = (suffix: string, operation: string, target: string, payload: unknown, receipt: unknown) => {
            const key = `stopped-card:${card.id}:${suffix}`;
            const effect: EffectIntent = { id: `harness:${job.id}:${key}`, work: { kind: 'delivery', projectId: project.id, id: job.id },
                attemptId: job.id, operation, target, authorization: 'office-harness', payload, expectedState: { key },
                status: 'verified', createdAt: '2026-12-04T13:30:36.500Z', dispatchedAt: '2026-12-04T13:30:37.985Z',
                verifiedAt: '2026-12-04T13:30:44.488Z', receipt, error: '', elapsedMs: 0 };
            store.putEffect(effect);
        };
        putEffect('block', 'github-project-status', route.project + ':' + route.item,
            { project: route.project, item: route.item, field: route.field, option: route.block },
            { item: route.item, option: route.block, revision: JSON.stringify(['field-value', remote.revision]) });
        putEffect('comment', 'github-issue-comment', issueUrl, { body: stopComment.body }, { id: stopComment.id, url: stopComment.html_url });
    }
    store.save();
    return { store, database, root, project, job, execute, bridge, delivery, negative, checks, manifest, attempt, reviewClaim,
        completion: review.completion, remote, stopComment, observedIssue, close() { store.close(); rmSync(root, { force: true, recursive: true }); } };
}
