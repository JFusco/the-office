import { confirmed } from './coverage-fixture';
import { afterEach, expect, test, vi } from 'vitest';
import { fileLessonIssue, lessonIssueMarker } from '../../../server/knowledge/file-lesson-issue';
import { declineLessonIssue, retireLesson } from '../../../server/knowledge/lesson-commands';
import { admitImprovement } from '../../../server/knowledge/admit-improvement';
import { improvementConflict } from '../../../server/knowledge/improvement-coverage';
import { instructionKey } from '../../../server/knowledge/recommendation-match';
import { improvementDigest } from '../../../server/knowledge/propose-improvements';
import { improvementFixture } from './improvement-fixture';
import { linkInstruction } from '../../../server/knowledge/instruction-coverage';
import { commandRoute } from '../../../server/office/http/commands';
import { Coordinator } from '../../../server/scheduling/coordination';
import { executeRequest } from '../../../server/scheduling/requests';
import * as processTools from '../../../server/workers/process';
import { knowledgeChatPrompt } from '../../../server/knowledge/chat-prompt';
import { Engine } from '../../../server/scheduling/engine';
import { Conversations } from '../../../server/conversations/conversations';
import type { command } from '../../../server/workers/process';
import type { EffectIntent, Lesson } from '../../../src/shared';
import { knowledgeStore } from './knowledge-fixture';

const cleanup: (() => void)[] = [];
afterEach(() => { cleanup.splice(0).forEach(fn => fn()); vi.restoreAllMocks(); });
function setup(projectId = 'brain') { const fixture = knowledgeStore(projectId); cleanup.push(fixture.close); return fixture; }
const lesson = (overrides: Partial<Lesson> = {}): Lesson => ({ id: 'L-agents', scope: 'project', tier: 'guidance', revision: 1, kind: 'convention', when: 'Fixture situation', check: 'Fixture check', statement: 'Regenerate the catalog with pnpm wiki before committing', detail: 'The verify check fails on drift.', stages: ['implement'], paths: [], status: 'active', evidence: [{ kind: 'pr', ref: 'pr:x:7', url: 'https://github.com/JFusco/brain/pull/7', detail: 'PR #7' }], sourceRetrospectiveId: 'x:completed', repositoryInstruction: { status: 'proposed' }, createdAt: '2026-11-01T00:00:00Z', updatedAt: '2026-11-01T00:00:00Z', ...overrides });

/** A fake gh: issue search, create and view against an in-memory list. */
function fakeGh(options: { failCreate?: boolean; hideFromSearch?: boolean; repository?: string; extraRows?: object[] } = {}) {
    const issues: { url: string; body: string; assignees: { login: string }[] }[] = [], calls: string[][] = [];
    const execute = (async (program: string, args: string[], opts: { input?: string } = {}) => {
        if (args[1]?.includes('/commits/')) return 'a'.repeat(40);
        calls.push([program, ...args]);
        const repository = options.repository ?? 'JFusco/brain';
        const repoIssues = 'repos/' + repository + '/issues';
        const raw = (issue: typeof issues[number]) => ({ ...issue, number: Number(issue.url.split('/').at(-1)), html_url: issue.url,
            title: 'Team learning', state: 'open', user: { login: 'JFusco' } });
        if (args[0] === 'api' && args[1].startsWith(repoIssues + '?')) return JSON.stringify([options.hideFromSearch ? [] : [...issues.map(raw), ...(options.extraRows || [])]]);
        if (args[0] === 'api' && args[1].startsWith(repoIssues + '/')) {
            const issue = issues.find(row => String(raw(row).number) === args[1].split('/')[4]);
            if (!issue) throw new Error('Unknown test issue');
            if (args[1].endsWith('/assignees') && args.includes('POST')) {
                const { assignees } = JSON.parse(opts.input || '{}') as { assignees: string[] };
                issue.assignees.push(...assignees.map(login => ({ login })));
            }
            return JSON.stringify(raw(issue));
        }
        if (args[0] === 'issue' && args[1] === 'list') return JSON.stringify(options.hideFromSearch ? [] : issues);
        if (args[0] === 'issue' && args[1] === 'create') {
            const url = `https://github.com/${repository}/issues/${100 + issues.length}`;
            const assignee = args.indexOf('--assignee');
            issues.push({ url, body: opts.input || '', assignees: assignee >= 0 ? [{ login: args[assignee + 1] }] : [] });
            if (options.failCreate) throw new Error('transport closed after create');
            return `Creating issue in JFusco/brain\n\n${url}\n`;
        }
        if (args[0] === 'issue' && args[1] === 'view') return JSON.stringify(issues.find(issue => issue.url === args[2]));
        throw new Error(`unexpected ${args.join(' ')}`);
    }) as typeof command;
    return { issues, calls, execute };
}

test('only the reviewed revision can pass command admission and queued filing', async () => {
    const { store } = setup(), config = { repository: store.project.repository }, gh = fakeGh(config);
    const source = lesson();
    store.state.knowledge!.lessons = [source];
    const execute = vi.spyOn(processTools, 'command').mockImplementation(gh.execute);
    const url = new URL('http://localhost/api/commands?project=brain');
    const submit = async (lessonRevision?: unknown) => {
        const response = await commandRoute(new Request(url, { method: 'POST',
            body: JSON.stringify({ action: 'file-lesson-issue', lessonId: source.id, lessonRevision, lessonCoverageId: 'check' }) }),
            url, { store, project: store.project.id } as Parameters<typeof commandRoute>[2]);
        return response!;
    };
    for (const revision of [undefined, 0, '1', null]) expect((await submit(revision)).status).toBe(409);
    expect((await submit(source.revision)).status).toBe(409);
    confirmed(store);
    const first = await submit(1);
    expect(first.status).toBe(202);
    const { id } = await first.json();
    expect(await (await submit(1)).json()).toMatchObject({ id });
    const requests = store.state.coordination!.requests!;
    const original = requests.find(item => item.id === id)!;
    expect(original).toMatchObject({ lessonRevision: 1, lessonRepository: config.repository });
    source.revision++;
    source.statement = 'Regenerate the current catalog and verify its index';
    expect((await submit(1)).status).toBe(409);
    expect(requests).toHaveLength(1);
    expect((await submit(source.revision)).status).toBe(409);
    confirmed(store);
    const approved = await (await submit(2)).json();
    expect(approved.id).not.toBe(id);
    const current = requests.find(item => item.id === approved.id)!;
    expect(current.lessonRevision).toBe(2);
    const engine = new Engine(store), coordinator = new Coordinator(store, engine);
    await executeRequest(store, engine, coordinator, original);
    expect(original.detail).toMatch(/revision.*changed/);
    await expect(fileLessonIssue(store, gh.execute, source.id, undefined)).rejects.toThrow(/revision/);
    expect(execute).not.toHaveBeenCalled();
    store.project = { ...store.project, repository: 'example/replacement' };
    expect((await submit(source.revision)).status).toBe(409);
    confirmed(store);
    const replacement = await (await submit(2)).json();
    expect(replacement.id).not.toBe(current.id);
    const fresh = requests.find(request => request.id === replacement.id)!;
    expect(fresh).toMatchObject({ lessonRevision: 2, lessonRepository: 'example/replacement' });
    await executeRequest(store, engine, coordinator, current);
    expect(current.detail).toMatch(/approved repository.*changed/);
    expect(execute).not.toHaveBeenCalled();
    config.repository = store.project.repository;
    await executeRequest(store, engine, coordinator, fresh);
    expect(fresh.status).toBe('completed');
    expect(gh.issues).toHaveLength(1);
    expect(gh.issues[0].url).toBe('https://github.com/example/replacement/issues/100');
    expect(gh.issues[0].body).toContain(source.statement);
});

test.each([
    ...['file-lesson-issue', 'check-lesson-coverage'].flatMap(action =>
        ['', '?project=brain&project=brain', '?project=foreign'].map(query => ({
            action, query, fields: {}, hasGap: true, status: 400, error: /An exact project is required/,
        }))),
    ...[123, { id: 'check' }, null, 'wrong'].map(lessonCoverageId => ({
        action: 'file-lesson-issue', query: '?project=brain', fields: { lessonCoverageId },
        hasGap: true, status: 409, error: /fresh evidence/,
    })),
    { action: 'file-lesson-issue', query: '?project=brain', fields: { readBackOnly: 'true' },
        hasGap: false, status: 409, error: /fresh evidence/ },
    ...['wrong', undefined].map(lessonCoverageId => ({
        action: 'check-lesson-coverage', query: '?project=brain', fields: { lessonCoverageId },
        hasGap: true, status: 409, error: /unavailable or already being checked/,
    })),
])('$action refuses invalid project or coverage submission ($query, $fields)', async ({ action, query, fields, hasGap, status, error }) => {
    const { store } = setup(), gh = fakeGh(), source = lesson();
    store.state.knowledge!.lessons = [source];
    if (hasGap) confirmed(store);
    const instruction = structuredClone(source.repositoryInstruction);
    const execute = vi.spyOn(processTools, 'command').mockImplementation(gh.execute);
    const url = new URL('http://localhost/api/commands' + query);
    const response = await commandRoute(new Request(url, { method: 'POST', body: JSON.stringify({
        action, lessonId: source.id, lessonRevision: source.revision, lessonCoverageId: 'check', ...fields,
    }) }), url, { store, project: store.project.id } as Parameters<typeof commandRoute>[2]);
    expect(response!.status).toBe(status);
    expect(await response!.json()).toMatchObject({ error: expect.stringMatching(error) });
    expect(source.repositoryInstruction).toEqual(instruction);
    expect(store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(store.db.prepare('SELECT id FROM effects').all()).toHaveLength(0);
    expect(execute).not.toHaveBeenCalled();
    expect(gh.calls).toHaveLength(0);
});

test('decline keeps the original and each linked private source without authorizing a send', async () => {
    const { store } = setup(), gh = fakeGh();
    const original = lesson(), repeat = lesson({ id: 'repeat', sourceRetrospectiveId: 'other:completed',
        evidence: [{ ...original.evidence[0], ref: 'other:pr', detail: 'Private supplemental detail' }] });
    const state = store.state.knowledge!;
    state.lessons = [original];
    linkInstruction(store, repeat);
    linkInstruction(store, repeat);
    declineLessonIssue(store, original.id);
    declineLessonIssue(store, original.id);
    const retained = state.lessons[0];
    expect(retained.evidence).toEqual(lesson().evidence);
    expect(retained.repositoryInstruction).toMatchObject({ status: 'declined',
        related: [{ source: repeat.sourceRetrospectiveId, revision: 1, evidence: repeat.evidence }] });
    expect(retained.repositoryInstruction!.related).toHaveLength(1);
    await expect(fileLessonIssue(store, gh.execute, original.id, 1)).rejects.toThrow('Only a proposed');
    expect(gh.calls).toHaveLength(0);
});

test('an approved AGENTS.md suggestion becomes exactly one GitHub issue with the marker, read back before it counts', async () => {
    const { store } = setup();
    store.state.knowledge!.lessons.push(lesson());
    const gh = fakeGh();
    confirmed(store);
    const url = await fileLessonIssue(store, gh.execute, 'L-agents', 1);
    expect(url).toBe('https://github.com/JFusco/brain/issues/100');
    expect(gh.issues[0].body).toContain(lessonIssueMarker({ id: 'L-agents' }));
    expect(gh.issues[0].body).toContain('https://github.com/JFusco/brain/pull/7');
    expect(gh.issues[0].assignees).toEqual([{ login: 'JFusco' }]);
    expect(store.state.knowledge!.lessons[0].repositoryInstruction).toMatchObject({ status: 'filed', issueUrl: url });
    expect(await fileLessonIssue(store, gh.execute, 'L-agents', 1)).toBe(url);
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('equivalent concurrent approvals share a single dispatch even with independent lesson markers', async () => {
    const { store } = setup(), github = fakeGh();
    store.state.knowledge!.lessons = [lesson(), lesson({ id: 'second' })];
    confirmed(store);
    const results = await Promise.allSettled(['L-agents', 'second'].map(id => fileLessonIssue(store, github.execute, id, 1)));
    expect(results.filter(row => row.status === 'fulfilled')).toHaveLength(1);
    expect(github.issues).toHaveLength(1);
});

test('a failed response still fences a paraphrase 23 seconds later even if search cannot find it', async () => {
    const { store, advance } = setup(), gh = fakeGh({ failCreate: true, hideFromSearch: true });
    store.state.knowledge!.lessons = [lesson({ statement: 'Preserve both Markdown inputs and rebuild the wiki graph with scripts/docs/generate.cjs' }),
        lesson({ id: 'second', statement: 'Run scripts/docs/generate.cjs to rebuild the wiki graph from merged Markdown' })];
    confirmed(store);
    await expect(fileLessonIssue(store, gh.execute, 'L-agents', 1)).rejects.toThrow();
    advance(23000);
    await expect(fileLessonIssue(store, gh.execute, 'second', 1)).rejects.toThrow(/read-back/);
    expect(store.getEffect('lesson-issue:L-agents')?.status).toBe('uncertain');
    expect(gh.issues).toHaveLength(1);
});

test('approval cannot follow an edit while provider inventory is in flight', async () => {
    const { store } = setup(), gh = fakeGh(), source = lesson();
    store.state.knowledge!.lessons = [source];
    confirmed(store);
    const pending = fileLessonIssue(store, gh.execute, source.id, 1);
    source.revision++;
    await expect(pending).rejects.toThrow(/changed/);
    expect(gh.issues).toHaveLength(0);
});

test('an uncertain create is reconciled by searching for the marker and never resent', async () => {
    const { store } = setup();
    store.state.knowledge!.lessons.push(lesson());
    const failing = fakeGh({ failCreate: true });
    confirmed(store);
    await expect(fileLessonIssue(store, failing.execute, 'L-agents', 1)).rejects.toThrow();
    expect(store.getEffect('lesson-issue:L-agents')?.status).toBe('uncertain');
    delete store.state.knowledge!.lessons[0].repositoryInstruction!.coverage;
    const url = await fileLessonIssue(store, failing.execute, 'L-agents', undefined);
    expect(url).toBe('https://github.com/JFusco/brain/issues/100');
    expect(failing.calls.filter(call => call[2] === 'create')).toHaveLength(1);
    expect(store.state.knowledge!.lessons[0].repositoryInstruction?.status).toBe('filed');
});

test('a legacy verified receipt must read back assigned to Joe before filing can resume', async () => {
    const { store } = setup();
    const proposed = lesson(), marker = lessonIssueMarker(proposed);
    const url = 'https://github.com/JFusco/brain/issues/100';
    const gh = fakeGh({ hideFromSearch: true });
    gh.issues.push({ url, body: marker, assignees: [] });
    store.state.knowledge!.lessons = [proposed];
    const intent: EffectIntent = {
        id: 'lesson-issue:L-agents', work: { projectId: 'brain', kind: 'retrospective', id: proposed.id }, attemptId: proposed.id,
        operation: 'github-issue-create', target: 'JFusco/brain', authorization: 'joe-approved-lesson-issue',
        payload: { title: `Team learning: ${proposed.statement}`, marker }, expectedState: { status: 'proposed' },
        status: 'verified', createdAt: proposed.createdAt, dispatchedAt: proposed.createdAt, verifiedAt: proposed.createdAt,
        receipt: { url }, error: '', elapsedMs: 0,
    };
    store.putEffect(intent);

    await expect(fileLessonIssue(store, gh.execute, proposed.id, 1)).rejects.toThrow('assigned to JFusco');
    expect(store.state.knowledge!.lessons[0].repositoryInstruction).toEqual({ status: 'proposed' });
    expect(gh.calls).toEqual([['gh', 'issue', 'view', url, '--json', 'url,body,assignees']]);

    gh.issues[0].assignees = [{ login: 'JFusco' }];
    await expect(fileLessonIssue(store, gh.execute, proposed.id, 1)).resolves.toBe(url);
    expect(store.state.knowledge!.lessons[0].repositoryInstruction).toMatchObject({ status: 'filed', issueUrl: url });
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(0);
});

test('declined, CEC and unknown suggestions are never filed', async () => {
    const { store } = setup();
    store.state.knowledge!.lessons.push(lesson());
    declineLessonIssue(store, 'L-agents');
    const gh = fakeGh();
    await expect(fileLessonIssue(store, gh.execute, 'L-agents', 1)).rejects.toThrow('Only a proposed');
    await expect(fileLessonIssue(store, gh.execute, 'missing', 1)).rejects.toThrow('not found');
    const jiraFixture = setup('cec');
    jiraFixture.store.state.knowledge!.lessons.push(lesson());
    await expect(fileLessonIssue(jiraFixture.store, gh.execute, 'L-agents', 1)).rejects.toThrow('GitHub projects only');
    expect(gh.calls).toEqual([]);
});

test('Harper answers chat read-only from saved knowledge and may only hand a request to Morgan', async () => {
    const { store } = setup();
    store.state.knowledge!.lessons.push(lesson());
    const engine = new Engine(store), conversations = new Conversations(store, engine, store.dataRoot);
    const reply = { handoffProject: '', pickupChange: null, reply: 'The catalog lesson is the one that matters.', notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [], goalReport: null };
    let task = '';
    vi.spyOn(engine.knowledgeAgents, 'run').mockImplementation(async (_role, text) => { task = text; return reply as never; });
    const asked = conversations.enqueue({ id: crypto.randomUUID(), role: 'knowledge', body: 'What did we learn this week?' });
    await conversations.pumpKnowledge();
    expect(task).toContain('Regenerate the catalog with pnpm wiki');
    expect(asked.status).toBe('answered');
    expect(store.state.messages.some(m => m.from === 'knowledge' && m.body === reply.reply)).toBe(true);
    vi.spyOn(engine.knowledgeAgents, 'run').mockImplementation(async () => ({ ...reply, notifyRoles: ['developer'] }) as never);
    const second = conversations.enqueue({ id: crypto.randomUUID(), role: 'knowledge', body: 'Tell Alex to fix it' });
    await conversations.pumpKnowledge();
    expect(second.status).toBe('failed');
    expect(knowledgeChatPrompt(store, second, '')).toContain('Read-only chat');
});

test("Morgan picks up Harper's note for the team, and Joe's messages to Harper stay with Harper", async () => {
    const { store } = setup();
    const engine = new Engine(store), conversations = new Conversations(store, engine, store.dataRoot);
    const toHarper = conversations.enqueue({ id: crypto.randomUUID(), role: 'knowledge', body: 'Question for Harper' });
    store.state.messages.push({ id: 'knowledge-report:x', requestId: 'knowledge-report:x', from: 'knowledge', to: 'pm', ticket: '', actionId: '', body: "Harper's note for the team: retire the flaky check", status: 'queued', createdAt: new Date().toISOString(), sessionId: '', recheck: false, error: '', recipients: [], receipts: [] } as never);
    const seen: string[] = [];
    engine.agents.followup = async (_role, message) => { seen.push(message.id); return { handoffProject: '', pickupChange: null, reply: 'Noted.', notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [], goalReport: null } as never; };
    await conversations.pump(toHarper.id);
    await conversations.pump('knowledge-report:x');
    expect(seen).toEqual(['knowledge-report:x']);
    expect(store.state.messages.find(m => m.id === 'knowledge-report:x')!.status).toBe('answered');
    expect(toHarper.status).toBe('queued');
});

test('the original wording fences both kinds of create after an edit, while read-back settles only its own Effect', async () => {
    const f = improvementFixture(), { store } = f;
    cleanup.push(f.close);
    const options = { failCreate: true, hideFromSearch: true }, gh = fakeGh(options);
    const original = lesson({ statement: f.item.change }), duplicate = { ...structuredClone(original), id: 'duplicate' };
    store.state.knowledge!.lessons = [original];
    confirmed(store);
    await expect(fileLessonIssue(store, gh.execute, original.id, 1)).rejects.toThrow('transport closed');
    Object.assign(original, { statement: 'Document the delivery archive retention policy', revision: 2 });
    store.state.knowledge!.lessons.push(duplicate);
    await expect(fileLessonIssue(store, gh.execute, duplicate.id, 1)).rejects.toThrow(/read-back/);
    expect(improvementConflict(store, f.item)).toContain('earlier lesson issue');
    options.hideFromSearch = false;
    await expect(fileLessonIssue(store, gh.execute, original.id, undefined)).rejects.toThrow(/different recommendation/);
    expect(store.getEffect('lesson-issue:' + original.id)).toMatchObject({ status: 'verified', receipt: { url: gh.issues[0].url } });
    expect(original.repositoryInstruction?.status).toBe('proposed');
    expect(duplicate.repositoryInstruction?.status).toBe('proposed');
    expect(gh.issues[0].assignees).toEqual([]);
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('reordered pathless wording cannot file after the first create response is lost', async () => {
    const { store } = setup(), gh = fakeGh({ failCreate: true, hideFromSearch: true });
    const a = lesson({ statement: 'Before committing regenerate the catalog with pnpm wiki' });
    const b = lesson({ id: 'other', statement: 'Regenerate the catalog with pnpm wiki before committing' });
    store.state.knowledge!.lessons = [a, b];
    confirmed(store);
    await expect(fileLessonIssue(store, gh.execute, a.id, 1)).rejects.toThrow('transport closed');
    await expect(fileLessonIssue(store, gh.execute, b.id, 1)).rejects.toThrow(/read-back/);
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('an uncertain improvement blocks a lesson with a longer version of its request', async () => {
    const f = improvementFixture();
    cleanup.push(f.close);
    f.failCreate();
    f.found(false);
    await admitImprovement(f.store, f.item.id, f.provider);
    const effectId = 'improvement:' + f.item.id + ':create', before = f.store.getEffect(effectId);
    expect(before?.status).toBe('uncertain');
    const gh = fakeGh(), proposed = lesson({ statement: 'Validate the saved marker before dispatch' });
    f.store.state.knowledge!.lessons = [proposed];
    await expect(fileLessonIssue(f.store, gh.execute, proposed.id, 1)).rejects.toThrow(/Compare the recommendation with improvement/);
    expect(proposed.repositoryInstruction?.status).toBe('proposed');
    expect(f.store.getEffect(effectId)).toEqual(before);
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(0);
});

test('a marked issue cannot settle an uncertain lesson create from an incomplete inventory', async () => {
    const { store } = setup();
    const other = { number: 99, html_url: 'https://github.com/JFusco/brain/issues/99', state: 'open', title: 'Other issue' };
    const options = { failCreate: true, extraRows: [] as object[] }, gh = fakeGh(options);
    const source = lesson();
    store.state.knowledge!.lessons = [source];
    confirmed(store);
    await expect(fileLessonIssue(store, gh.execute, source.id, 1)).rejects.toThrow('transport closed');
    options.extraRows = [other];
    await expect(fileLessonIssue(store, gh.execute, source.id, undefined)).rejects.toThrow('Incomplete lesson issue inventory');
    expect(store.getEffect('lesson-issue:' + source.id)?.status).toBe('uncertain');
    options.extraRows = [{ ...other, body: null }];
    await expect(fileLessonIssue(store, gh.execute, source.id, undefined)).resolves.toBe(gh.issues[0].url);
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('retiring a lesson leaves its original read-back and pending board move recoverable', async () => {
    const { store } = setup(), options = { failCreate: true, hideFromSearch: true }, gh = fakeGh(options);
    const source = lesson();
    store.state.knowledge!.lessons = [source];
    confirmed(store);
    await expect(fileLessonIssue(store, gh.execute, source.id, 1)).rejects.toThrow('transport closed');
    retireLesson(store, source.id);
    options.hideFromSearch = false;
    const url = gh.issues[0].url;
    await expect(fileLessonIssue(store, gh.execute, source.id, undefined)).resolves.toBe(url);
    expect(store.getEffect('lesson-issue:' + source.id)).toMatchObject({ status: 'verified', receipt: { url } });
    expect(source).toMatchObject({ status: 'retired', repositoryInstruction: { status: 'filed', issueUrl: url, lanePending: true } });
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('a historical action-only lesson can reconcile its saved marker without a new create', async () => {
    const { store } = setup(), gh = fakeGh();
    const historical = lesson(), url = 'https://github.com/JFusco/brain/issues/100', marker = lessonIssueMarker(historical);
    const key = instructionKey(store.project.repository, { ...historical, when: '', check: '' });
    Reflect.deleteProperty(historical, 'when');
    Reflect.deleteProperty(historical, 'check');
    store.state.knowledge!.lessons = [historical];
    gh.issues.push({ url, body: marker + '\nOffice instruction ' + key, assignees: [{ login: 'JFusco' }] });
    store.putEffect({
        id: 'lesson-issue:' + historical.id, work: { projectId: 'brain', kind: 'retrospective', id: historical.id },
        attemptId: historical.id, operation: 'github-issue-create', target: store.project.repository,
        authorization: 'joe-approved-lesson-issue', payload: { title: historical.statement, marker },
        expectedState: { status: 'proposed' }, status: 'uncertain', createdAt: historical.createdAt,
        dispatchedAt: historical.createdAt, verifiedAt: '', receipt: null, error: 'Lost response', elapsedMs: null,
    });
    await expect(fileLessonIssue(store, gh.execute, historical.id, undefined)).resolves.toBe(url);
    expect(store.getEffect('lesson-issue:' + historical.id)?.status).toBe('verified');
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(0);
});

test('a title-only historical send fences the original change and reconciles only its own destination', async () => {
    const f = improvementFixture(), { store } = f;
    cleanup.push(f.close);
    const statement = ('Verify saved identity, destination and original author before reconciling the provider issue. ').repeat(3).trim();
    f.item.change = statement;
    f.item.digest = improvementDigest(f.item);
    const edited = lesson({ statement: 'Document the delivery archive retention policy', revision: 2 });
    const repeated = lesson({ id: 'duplicate', statement });
    store.state.knowledge!.lessons = [edited, repeated];
    const repository = store.project.repository, url = 'https://github.com/' + repository + '/issues/100';
    const marker = lessonIssueMarker(edited), options = { hideFromSearch: true }, gh = fakeGh(options);
    gh.issues.push({ url, body: marker, assignees: [{ login: 'JFusco' }] });
    const id = 'lesson-issue:' + edited.id;
    const intent: EffectIntent = {
        id, work: { projectId: store.project.id, kind: 'retrospective', id: edited.id }, attemptId: edited.id,
        operation: 'github-issue-create', target: repository, authorization: 'joe-approved-lesson-issue',
        payload: { title: ('Team learning: ' + statement).slice(0, 240), marker }, expectedState: { status: 'proposed' },
        status: 'uncertain', createdAt: edited.createdAt, dispatchedAt: edited.createdAt, verifiedAt: '',
        receipt: null, error: 'Lost response', elapsedMs: null,
    };
    store.putEffect(intent);
    await expect(fileLessonIssue(store, gh.execute, repeated.id, 1)).rejects.toThrow(/read-back/);
    await admitImprovement(store, f.item.id, f.provider);
    expect(f.item.detail).toContain('earlier lesson issue');
    expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    expect(store.getEffect(id)).toMatchObject({ status: 'uncertain', payload: intent.payload, receipt: null });

    options.hideFromSearch = false;
    store.project = { ...store.project, repository: 'example/replacement' };
    await expect(fileLessonIssue(store, gh.execute, edited.id, undefined)).rejects.toThrow(/different recommendation/);
    expect(store.getEffect(id)).toMatchObject({ status: 'verified', target: repository, payload: intent.payload, receipt: { url } });
    store.project = { ...store.project, repository };
    await expect(fileLessonIssue(store, gh.execute, edited.id, undefined)).rejects.toThrow(/different recommendation/);
    expect(edited.repositoryInstruction?.status).toBe('proposed');
    expect(repeated.repositoryInstruction?.status).toBe('proposed');
    expect(gh.calls.every(call => call[1] === 'api' || call[2] === 'view')).toBe(true);
});

test('only manual Harper filing publishes the accepted proposal, without private votes or a second issue',async()=>{
    const {fixture,answer}=await import('../initiative/fixture');
    const {newInquiry}=await import('../../../server/initiative/schedule');
    const {save}=await import('../../../server/initiative/records');
    const f=fixture(),team=f.team(),q=newInquiry(team,f.now(),true);
    team.mode='propose';
    Object.assign(q,{phase:'done',state:'deferred',proposal:answer().proposal,question:'How do we install this project?'});
    q.posts.push({phase:'input',author:'owner',text:'Private meeting example',evidence:[],at:f.now(),verdict:'uncertain'});
    q.proposal!.benefit='Private meeting example @private-user';
    team.inquiries.push(q);save(f.store.db,team);
    const gh=fakeGh();
    f.change({action:'meeting',operation:'accept',id:q.id,text:'Personal reasoning stays private'});
    const saved=f.team().inquiries[0],lesson=f.store.state.knowledge!.lessons.find(l=>l.id===saved.harperId)!;
    expect(lesson).toMatchObject({tier:'hypothesis',scope:'project',repositoryInstruction:{status:'proposed'}});
    expect(f.store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(f.store.db.prepare('SELECT id FROM effects').all()).toHaveLength(0);
    expect(gh.calls).toHaveLength(0);
    confirmed(f.store);
    const file=()=>fileLessonIssue(f.store,gh.execute,lesson.id,lesson.revision);
    const url=await file();
    expect(await file()).toBe(url);
    expect(gh.issues).toHaveLength(1);
    expect(gh.issues[0].body).toContain('Describe installation');
    expect(gh.issues[0].body).not.toContain('Personal reasoning');
    expect(gh.issues[0].body).not.toContain('Private meeting example');
    expect(gh.issues[0].body).not.toContain('@private-user');
    expect(gh.issues[0].body).not.toContain('retrospective');
});

test('the recovery command can only finish a real earlier send, even without a current review', async () => {
    const { store } = setup(), source = lesson(), gh = fakeGh({ failCreate: true });
    store.state.knowledge!.lessons = [source];
    const url = new URL('http://localhost/api/commands?project=brain');
    const recover = async () => (await commandRoute(new Request(url, { method: 'POST',
        body: JSON.stringify({ action: 'file-lesson-issue', lessonId: source.id, lessonRevision: 1, readBackOnly: true }) }),
        url, { store, project: store.project.id } as Parameters<typeof commandRoute>[2]))!;
    confirmed(store);
    expect((await recover()).status).toBe(409);
    await expect(fileLessonIssue(store, gh.execute, source.id, 1, undefined,
        { repository: store.project.repository, readBackOnly: true })).rejects.toThrow(/read-back/);
    expect(gh.calls).toHaveLength(0);
    await expect(fileLessonIssue(store, gh.execute, source.id, 1)).rejects.toThrow('transport closed');
    delete source.repositoryInstruction!.coverage;
    const { knowledgeOfficeState } = await import('../../../server/knowledge/office-state-view');
    const view = knowledgeOfficeState(store.project.id, store.state, 'github:jfusco/brain', store);
    expect(view.knowledge!.lessons[0].repositoryInstruction?.readBackOnly).toBe(true);
    expect(source.repositoryInstruction?.readBackOnly).toBeUndefined();
    expect((await recover()).status).toBe(202);
    const request = store.state.coordination!.requests!.at(-1)!;
    expect(request.lessonReadBackOnly).toBe(true);
    vi.spyOn(processTools, 'command').mockImplementation(gh.execute);
    const engine = new Engine(store);
    await executeRequest(store, engine, new Coordinator(store, engine), request);
    expect(request.status).toBe('completed');
    expect(gh.calls.filter(call => call[2] === 'create')).toHaveLength(1);
});

test('a changed preflight head retires this approval unsent and a new review can proceed once', async () => {
    const { store } = setup(), source = lesson(), gh = fakeGh();
    store.state.knowledge!.lessons = [source];
    confirmed(store);
    let reads = 0;
    const execute: typeof command = async (name, args, opts) =>
        args[1]?.includes('/commits/') && ++reads === 2 ? 'b'.repeat(40) : gh.execute(name, args, opts);
    await expect(fileLessonIssue(store, execute, source.id, 1)).rejects.toThrow(/Repository changed/);
    expect(store.getEffect('lesson-issue:' + source.id)).toMatchObject({ status: 'rejected', dispatchedAt: '', writerRefusedAt: expect.any(String) });
    expect(source.repositoryInstruction!.coverage!.verdict).toBe('unknown');
    expect(gh.issues).toHaveLength(0);
    confirmed(store);
    await fileLessonIssue(store, execute, source.id, 1);
    expect(gh.issues).toHaveLength(1);
});
