import { prepareTriageHandoff } from '../../../server/triage/feature-handoff';
import { backlogIdentity } from '../../../server/triage/github-backlog';
import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { githubTriageFixture } from '../../fixtures/github-assignment-poll';
import { jiraTriageFixture } from '../../fixtures/jira-mailbox';
import { FEATURE_PLANNING } from '../../../server/office/config';
import { PROJECT_BINDINGS } from '../../../server/office/projects';
import { closeAssessment, latestAssessment } from '../../../server/features/handoff/disposition-store';
import { captureRequest } from '../../../server/features/handoff/capture-store';
import { readJiraTriageMatch } from '../../../server/triage/jira-to-do';
import { reconcileTriageAssignments } from '../../../server/triage/reconcile-assignment';
import type { EffectIntent, MaintenanceRun } from '../../../src/shared';
import { moveLane } from '../../../server/delivery/board/move-lane';
import { markObservedPromotions, promotionEffects } from '../../../server/delivery/intake/backlog-promotion-ledger';
import { cleanupFakes } from '../delivery/support/fake-github';

afterEach(cleanupFakes);

test('a co-owned Backlog arrival adds one human and admits one verified Ready card across reopen', async () => {
    const x = githubTriageFixture();
    expect(x.office.state.triage).toMatchObject({ enabled: true, assignee: 'JFusco' });
    expect(x.office.state.backgroundActivatedAt).toBeNull();
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    x.moveBacklog();
    x.readyDirect();
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(x.f.state.issue.assignees.map((owner: { login: string }) => owner.login)).toEqual(['coworker', 'JFusco']);
    expect(x.f.state.issues[102].assignees).toEqual([{ login: 'coworker' }]);
    expect(x.f.state.cards[0].status).toBe('ready');
    expect(x.office.state.jobs).toEqual([]);
    x.reopen();
    await x.office.poll();
    const [job] = x.office.state.jobs!;
    expect(x.office.state.jobs).toHaveLength(1);
    expect(job).toMatchObject({ key: 'GH-101', automaticStatus: 'Ready', admittedAssignees: ['coworker', 'JFusco'] });
    expect(job.triageEffect).toBeTruthy();
    await x.office.poll();
    expect(x.office.state.jobs!.map(item => item.id)).toEqual([job.id]);
    expect(x.f.state.mutations.filter(call => call.target.endsWith('/assignees'))).toHaveLength(1);
});

test.each([true, false])('Jira requires both the selected owner and exact To Do, owner first %s', async ownerFirst => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-unit-')), x = await jiraTriageFixture(root);
    try {
        const [qualifies, open, changed] = x.tickets;
        await x.office.poll();
        expect(x.office.state.listener.error).toBe('');
        const queue = () => x.office.store.state.deliveryQueue ?? [];
        expect(queue().map(request => request.key)).toEqual([qualifies.key]);
        expect(queue()[0].triage?.assignee).toBe(x.selected);
        if (ownerFirst) changed.assignee.accountId = x.selected;
        else changed.status = x.binding.statuses.intake[0];
        await x.office.poll();
        expect(queue()).toHaveLength(1);
        if (ownerFirst) changed.status = x.binding.statuses.intake[0];
        else changed.assignee.accountId = x.selected;
        await x.office.poll();
        const ids = queue().map(request => request.id);
        expect(queue().map(request => request.key)).toEqual([qualifies.key, changed.key]);
        expect(queue().find(request => request.key === open.key)).toBeUndefined();
        x.reopen();
        await x.office.poll();
        expect(queue().map(request => request.id)).toEqual(ids);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('an uncertain GitHub assignment reconciles against its original assignee after settings change', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    x.f.state.loseResponse = (_program, args) => args[1]?.endsWith('/assignees') ?? false;
    await x.office.poll();
    expect(x.f.state.issue.assignees.map((owner: { login: string }) => owner.login)).toContain('JFusco');
    expect(x.f.state.cards[0].status).toBe('backlog');
    const [effect] = x.office.store.db.prepare("SELECT id FROM effects WHERE status='uncertain'").all() as { id: string }[];
    expect(effect).toBeTruthy();
    x.office.state.triage = { enabled: false, generation: 2, assignee: 'new-owner' };
    x.office.store.save();
    x.reopen();
    await x.office.poll();
    expect(x.office.store.getEffect(effect.id)?.status).toBe('verified');
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.office.state.jobs).toEqual([]);
    expect(x.f.state.mutations.filter(call => call.target.endsWith('/assignees'))).toHaveLength(1);
});

test('a selected GitHub owner removed before Ready admission cannot be replaced with another owner', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    expect(x.f.state.cards[0].status).toBe('ready');
    x.f.state.issue.assignees = [{ login: 'coworker' }];
    await x.office.poll();
    expect(x.office.state.jobs).toEqual([]);
    expect(x.f.state.mutations.filter(call => call.target.endsWith('/assignees'))).toHaveLength(1);
    const [promotion] = promotionEffects(x.office.store, 'verified');
    expect(promotion).toBeDefined();
    const waits = () => x.office.store.state.events.filter(event =>
        event.kind === 'pickup-promotion-unobserved' && event.message.includes(promotion.id));
    expect(waits()).toHaveLength(1);
    expect(waits()[0].ticket).toBe('GH-101');
    x.reopen();
    await x.office.poll();
    expect(waits()).toHaveLength(1);
    expect(x.office.state.jobs).toEqual([]);
});

test('each unconsumed Ready Effect explains its wait, including when the card is absent', async () => {
    const x = githubTriageFixture(), { store } = x.office;
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    await x.office.poll();
    const [original] = promotionEffects(store, 'verified'), [job] = x.office.state.jobs!;
    const newer = { ...original, id: original.id + ':newer', verifiedAt: '2099-11-01T00:00:00.000Z' };
    const issue = { ...x.office.state.listener.assigned.find(row => row.key === job.key)! };
    markObservedPromotions([issue], [newer, original], store);
    expect(issue.observedBacklogPromotion).toBeUndefined();
    const notes = () => store.state.events.filter(event => event.kind === 'pickup-promotion-unobserved');
    expect(notes()).toHaveLength(1);
    expect(notes()[0].message).toContain(newer.id);
    job.triageEffect = newer.id;
    markObservedPromotions([issue], [original, newer], store);
    expect(notes()).toHaveLength(1);
    expect(issue.observedBacklogPromotion).toBe(original.id);

    const absent = { ...newer, id: newer.id + ':absent' };
    markObservedPromotions([], [absent, newer, original], store);
    expect(notes()).toHaveLength(3);
    expect(notes().some(event => event.message.includes(absent.id))).toBe(true);
    markObservedPromotions([], [absent, newer, original], store);
    expect(notes()).toHaveLength(3);
});

test('scheduled Jira mailbox refresh retains a triage request and does not start another ticket', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-mail-')), x = await jiraTriageFixture(root);
    try {
        await x.office.poll();
        const original = x.office.store.state.deliveryQueue?.[0];
        expect(original?.status).toBe('queued');
        x.office.store.state.nightlyEnabled = true;
        await x.office.engine.checkMail(true);
        expect(x.office.store.state.deliveryQueue?.map(request => request.id)).toEqual([original?.id]);
        expect(x.office.store.ticket(x.tickets[0].key).blocker).toBe('');
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['Closes #101', 'Fixes: #101', 'Closes same-repository'] as const)
('the linked PR can be adopted without a pull request card after native confirmation of %s', async directive => {
    const x = githubTriageFixture(), repository = x.office.store.project.repository;
    x.f.state.prs.push({
        number: 119, state: 'open', title: 'Fix fixture ticket', body: directive === 'Closes same-repository' ? `Closes ${repository}#101` : directive,
        html_url: `https://github.com/${repository}/pull/119`, draft: false,
        base: { ref: 'main', sha: 'b'.repeat(40), repo: { full_name: repository } },
        head: { ref: 'fixture-linked-pr', sha: 'a'.repeat(40), repo: { full_name: repository } },
    });
    x.f.state.nativeLinks[119] = false;
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    await x.office.poll();
    expect(x.office.state.jobs).toHaveLength(0);
    await expect(prepareTriageHandoff(x.office, 'GH-101')).resolves.toBeUndefined();
    x.f.state.nativeLinks[119] = true;
    await x.office.poll();
    expect(x.office.state.jobs).toHaveLength(1);
    expect(x.office.state.jobs![0]).toMatchObject({ key: 'GH-101', existingPR: true, pr: 119 });
    expect(x.f.state.cards.every(card => card.kind === 'Issue')).toBe(true);
    const job = x.office.state.jobs![0];
    for (const lane of ['In progress', 'In review', 'Done'] as const)
        await moveLane(x.office.store, x.office.execute, job, lane, () => {});
    expect(job.boardUpdates?.map(({ item, target, status }) => [item, target, status])).toEqual([
        ['issue-card', 'In progress', 'verified'], ['issue-card', 'In review', 'verified'], ['issue-card', 'Done', 'verified'],
    ]);
    x.reopen();
    const saved = x.office.state.jobs![0];
    await expect(moveLane(x.office.store, x.office.execute, saved, 'Done', () => {}, saved.pr,
        { id: 'settle', settledCards: ['issue-card'] })).resolves.toBe('Done');
    x.f.state.cards.push({ id: 'pr-card', kind: 'PullRequest', number: saved.pr, status: 'done' });
    await moveLane(x.office.store, x.office.execute, saved, 'Done', () => {});
    expect(saved.boardUpdates?.some(row => row.item === 'pr-card' && row.status === 'verified')).toBe(true);
    x.f.state.cards.pop();
    x.reopen();
    await expect(moveLane(x.office.store, x.office.execute, x.office.state.jobs![0], 'Done', () => {}, saved.pr,
        { id: 'settle', settledCards: ['issue-card', 'pr-card'] })).rejects.toThrow('settled board membership changed');
});

test.each([0, 1, 2, 5])('GitHub accepts the live Backlog revision with a %s-second timeline lag', async lag => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog(lag);
    await x.office.poll();
    await x.office.poll();
    expect(x.office.state.jobs?.map(job => job.key)).toEqual(['GH-101']);
    expect(x.f.state.mutations).toHaveLength(2);
});

test('GitHub holds the live Backlog revision with a 6-second timeline lag', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog(6);
    await x.office.poll();
    await x.office.poll();
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.f.state.mutations).toEqual([]);
    expect(x.office.state.jobs).toEqual([]);
    expect(x.office.store.state.events.some(event => event.kind === 'pickup-promotion-held' &&
        event.message.includes('Project history does not prove entry into the observed Backlog placement'))).toBe(true);
});

test.each(['same-option edit', 'prior membership', 'cutoff tie', 'observed cutoff tie'])('GitHub refuses a %s without writing', async scenario => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    const timeline = x.f.state.backlogHistory();
    if (scenario === 'same-option edit') {
        x.f.state.cards[0].editedAt = '2026-10-31T12:00:15Z';
    } else if (scenario === 'prior membership') {
        const at = timeline.nodes[1].createdAt, project = { id: 'project' };
        timeline.nodes.push({ __typename: 'RemovedFromProjectV2Event', id: 'removed', createdAt: at, project },
            { __typename: 'AddedToProjectV2Event', id: 'readded', createdAt: at, project });
        x.f.state.backlogHistory = () => timeline;
    } else {
        if (scenario === 'cutoff tie') x.office.state.triage!.github = undefined;
        x.f.state.cards[0].editedAt = '2026-10-31T12:00:01.900Z';
        timeline.nodes[1].createdAt = '2026-10-31T12:00:01.900Z';
        x.f.state.backlogHistory = () => timeline;
    }
    await x.office.poll();
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.f.state.mutations).toEqual([]);
});

test('a previously saved cutoff-second arrival cannot authorize either triage write after reopen', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    const timeline = x.f.state.backlogHistory();
    const tied = '2026-10-31T12:00:01.900Z';
    x.f.state.cards[0].editedAt = tied;
    timeline.nodes[1].createdAt = tied;
    x.f.state.backlogHistory = () => timeline;
    const [issue] = await x.office.readAssignments();
    x.office.state.triage!.github!.arrivals[issue.key] = backlogIdentity(issue)!;
    x.office.store.save();
    x.reopen();
    await x.office.poll();
    expect(x.f.state.mutations).toEqual([]);
    expect(x.office.state.jobs).toEqual([]);
});

test.each(['archive', 'legacy arrival'])('a same-option edit with %s cannot reuse the lagged entry, but a new departure and return qualify', async scenario => {
    const x = githubTriageFixture(), card = x.f.state.cards[0];
    x.moveBacklog(1);
    const timeline = x.f.state.backlogHistory(), project = { id: 'project' };
    card.editedAt = '2026-10-31T12:00:01Z';
    timeline.nodes[1].createdAt = '2026-10-31T12:00:02Z';
    x.f.state.backlogHistory = () => timeline;
    await x.office.poll();
    card.editedAt = '2026-10-31T12:00:02Z';
    await x.office.poll();
    if (scenario === 'archive') {
        card.archived = true;
        await x.office.poll();
    } else {
        const github = x.office.state.triage!.github!;
        expect(github.arrivals['GH-101']).toBeTruthy();
        delete github.departureAnchors!['GH-101'];
        x.office.store.save();
    }
    x.reopen();
    card.archived = false;
    await x.office.poll();
    expect(x.f.state.mutations).toEqual([]);
    expect(x.office.state.jobs).toEqual([]);
    timeline.nodes.push(
        { __typename: 'ProjectV2ItemStatusChangedEvent', id: 'departed', createdAt: '2026-10-31T12:00:04Z', project, previousStatus: 'Backlog', status: 'In progress' },
        { __typename: 'ProjectV2ItemStatusChangedEvent', id: 'returned', createdAt: '2026-10-31T12:00:06Z', project, previousStatus: 'In progress', status: 'Backlog' },
    );
    card.editedAt = '2026-10-31T12:00:06Z';
    await x.office.poll();
    await x.office.poll();
    expect(x.f.state.mutations).toHaveLength(2);
    expect(x.office.state.jobs?.map(job => job.key)).toEqual(['GH-101']);
});

test('a saved Ready observation cannot admit an archived project item', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    x.office.state.listener.assigned = await x.office.readAssignments();
    expect(x.office.state.listener.assigned[0].observedBacklogPromotion).toBeTruthy();
    const card = x.f.state.cards[0];
    card.archived = true;
    await expect(prepareTriageHandoff(x.office, 'GH-101')).resolves.toBeUndefined();
    expect(x.office.state.jobs).toEqual([]);
    card.archived = false;
    expect(await prepareTriageHandoff(x.office, 'GH-101')).toBeTypeOf('function');
});

test('a complete GitHub pass admits three Ready receipts and leaves a direct Ready card out', async () => {
    const x = githubTriageFixture(), expected = ['GH-101', 'GH-103', 'GH-104'];
    await x.office.poll();
    x.moveBacklog();
    x.readyDirect();
    for (const number of [103, 104]) {
        x.f.state.issues[number] = { ...structuredClone(x.f.state.issue), number, html_url: x.f.issueUrl.replace(/101$/, String(number)) };
        x.f.state.cards.push({ id: 'card-' + number, kind: 'Issue', number, status: 'backlog', editedAt: x.f.state.cards[0].editedAt });
    }
    await x.office.poll();
    expect(x.office.state.jobs).toHaveLength(0);
    await x.office.poll();
    expect(x.office.state.jobs?.map(job => job.key).sort()).toEqual(expected);
    const ids = x.office.state.jobs!.map(job => job.id);
    expect(x.inventoryReceipts.find(ids => ids.length === 3)).toEqual(x.office.state.jobs!.map(job => job.triageEffect).sort());
    x.reopen();
    await x.office.poll();
    expect(x.office.state.jobs!.map(job => job.id)).toEqual(ids);
});

test('a complete Jira pass retains three exact matches and withholds competing work across reopen', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-batch-')), x = await jiraTriageFixture(root);
    try {
        const [source] = x.tickets;
        for (const number of [204, 205, 206]) x.tickets.push({ ...structuredClone(source),
            key: source.key.replace(/201$/, String(number)), id: String(10_000 + number) });
        const competing = x.tickets.at(-1)!;
        x.office.state.listener.reviews.push({ key: competing.key, id: 'manual', status: 'working', workRequested: 'manual' } as typeof x.office.state.listener.reviews[number]);
        const selection = { ...x.office.state.triage };
        await x.office.poll();
        const requests = x.office.store.state.deliveryQueue!;
        expect(requests.map(request => request.key)).toEqual([source.key, x.tickets[3].key, x.tickets[4].key]);
        const ids = requests.map(request => request.id);
        x.reopen();
        await x.office.poll();
        expect(x.office.state.triage).toEqual(selection);
        expect(x.office.store.state.deliveryQueue!.map(request => request.id)).toEqual(ids);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('Jira keeps a terminal continuous match and readmits after verified departure', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-episode-')), x = await jiraTriageFixture(root);
    try {
        const [eligible, open] = x.tickets;
        await x.office.poll();
        const [original] = x.office.store.state.deliveryQueue!;
        original.status = 'completed';
        x.office.store.save();
        x.reopen();
        await x.office.poll();
        expect(x.office.store.state.deliveryQueue!.map(row => row.id)).toEqual([original.id]);
        eligible.status = open.status;
        await x.office.poll();
        eligible.status = x.binding.statuses.intake[0];
        await x.office.poll();
        expect(x.office.store.state.deliveryQueue).toHaveLength(2);
        expect(x.office.store.state.deliveryQueue![1].id).not.toBe(original.id);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['singleton', 'items'] as const)('the Jira %s read proves admissions and departures, while incomplete owners retain the episode', async envelope => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-envelope-')), x = await jiraTriageFixture(root);
    try {
        x.readControls.envelope = envelope;
        const [eligible, open] = x.tickets;
        x.readControls.exact = rows => rows.length === 1 ? [...rows, ...rows] : rows;
        await x.office.poll();
        expect(x.office.store.state.deliveryQueue ?? []).toEqual([]);
        delete x.readControls.exact;
        await x.office.poll();
        const [original] = x.office.store.state.deliveryQueue!;
        expect(original.key).toBe(eligible.key);
        original.status = 'completed';
        x.readControls.missingFromList = eligible.key;
        for (const id of [{}, Number(eligible.status.id)]) {
            x.readControls.exact = rows => rows.map(row => ({ ...row, assignee: {}, status: { ...row.status, id }, resolution: { id: {} } }));
            await x.office.poll();
            expect(x.office.state.jiraTriageEpisodes?.[eligible.key]?.requestId).toBe(original.id);
        }
        delete x.readControls.missingFromList;
        delete x.readControls.exact;
        x.reopen();
        await x.office.poll();
        expect(x.office.store.state.deliveryQueue?.map(row => row.id)).toEqual([original.id]);
        eligible.status = open.status;
        await x.office.poll();
        expect(x.office.state.jiraTriageEpisodes?.[eligible.key]).toBeUndefined();
    } finally { x.close(); rmSync(root, { recursive: true, force: true }); }
});

test('the exact Jira observation wins over earlier assignment metadata and can start the saved request', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-fresh-read-')), x = await jiraTriageFixture(root);
    try {
        const [eligible, open] = x.tickets, todo = eligible.status;
        eligible.status = open.status;
        x.readControls.afterAssignments = () => { eligible.status = todo; };
        x.readControls.exact = rows => rows.map(row => ({ ...row, summary: 'Edited after the intake list was read' }));
        await x.office.poll();
        const { store, engine } = x.office, ticket = store.ticket(eligible.key), [request] = store.state.deliveryQueue!;
        expect(ticket).toMatchObject({ status: 'To Do', summary: 'Edited after the intake list was read' });
        engine.agents.readback = async () => ({ ...ticket, existingOwner: '', existingPrId: 0 }) as Awaited<ReturnType<typeof engine.agents.readback>>;
        await engine.drainDelivery(request.id);
        expect(request.status).toBe('completed');
        expect(ticket.pilot).toBe(true);
    } finally { x.close(); rmSync(root, { recursive: true, force: true }); }
});

test('a Jira feature waits for the exact ticket worker to settle', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-feature-owner-')), x = await jiraTriageFixture(root);
    try {
        const [eligible] = x.tickets, { store } = x.office;
        const worker = { ticket: eligible.key, status: 'stopping' } as NonNullable<typeof store.state.workLog>[number];
        store.state.workLog = [worker];
        await expect(prepareTriageHandoff(x.office, eligible.key)).resolves.toBeUndefined();
        expect(store.state.deliveryQueue ?? []).toEqual([]);
        expect(x.office.state.jiraTriageEpisodes?.[eligible.key]).toBeUndefined();
        worker.status = 'completed';
        expect(await prepareTriageHandoff(x.office, eligible.key)).toBeTypeOf('function');
    } finally { x.close(); rmSync(root, { recursive: true, force: true }); }
});

test('Jira assessment and evidence capture precede a first exact match', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-assessment-')), x = await jiraTriageFixture(root);
    const original = FEATURE_PLANNING.cec;
    try {
        FEATURE_PLANNING.cec = { assessment: { enabled: true } };
        const [eligible, open, other] = x.tickets;
        other.assignee.accountId = x.binding.account;
        await x.office.poll();
        const store = x.office.store, episode = latestAssessment(store, eligible.key);
        expect(episode?.eligibleAt).toBeTruthy();
        expect(captureRequest(store, 'assessment:' + episode!.id)?.key).toBe(eligible.key);
        expect(latestAssessment(store, open.key)).toBeUndefined();
        expect(latestAssessment(store, other.key)).toBeUndefined();
        expect(store.state.deliveryQueue ?? []).toHaveLength(0);
        closeAssessment(store, episode!, 'ordinary-by-release');
        await x.office.poll();
        await x.office.poll();
        expect(store.state.deliveryQueue?.map(row => row.key)).toEqual([eligible.key]);
    } finally {
        if (original) FEATURE_PLANNING.cec = original; else delete FEATURE_PLANNING.cec;
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['board', 'status'])('Jira refuses unavailable automatic %s intake while retaining manual board mail', async unavailable => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-unavailable-')), x = await jiraTriageFixture(root);
    const registry = PROJECT_BINDINGS as Map<string, NonNullable<ReturnType<typeof PROJECT_BINDINGS.get>>>;
    try {
        const saved = registry.get('cec')!;
        registry.set('cec', { ...saved, jira: { ...saved.jira, intakeListUrl: undefined,
            statuses: { ...saved.jira.statuses, intake: unavailable === 'status' ? [saved.jira.statuses.intake[1]] : saved.jira.statuses.intake },
        } });
        x.office.activate();
        x.office.state.pickup = { enabled: true, status: 'Open' };
        x.office.store.save();
        x.reopen();
        let modelCalls = 0;
        x.office.engine.agents.intake = async () => { modelCalls++; return { complete: true, tickets: [], blocker: '', summary: '' }; };
        await x.office.poll();
        await x.office.engine.checkMail(true);
        const reason = x.office.state.triageUnavailable!;
        expect(reason).toContain(unavailable === 'status' ? 'To Do status' : 'no authorized proof');
        expect(x.office.store.state.intake.error).toContain(reason);
        expect(modelCalls).toBe(0);
        expect(x.office.state.listener.reviews).toEqual([]);
        expect(x.office.store.state.deliveryQueue ?? []).toHaveLength(0);
        const attempts = x.calls.length;
        await expect(readJiraTriageMatch(x.office.execute, registry.get('cec')!.jira, {
            key: x.tickets[0].key, assignee: x.selected, status: x.binding.statuses.intake[0],
        })).resolves.toBeUndefined();
        expect(x.calls).toHaveLength(attempts);
        await x.office.engine.checkMail(false);
        expect(modelCalls).toBe(1);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('Jira mail can observe Open before an exact To Do admission and priority can clear', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-mail-transition-')), x = await jiraTriageFixture(root);
    try {
        const [eligible, open] = x.tickets;
        await x.office.poll();
        await x.office.engine.checkMail(true);
        expect(x.office.store.ticket(open.key).blocker).toContain('No longer present');
        open.status = eligible.status;
        await x.office.poll();
        const state = x.office.store.state;
        expect(x.office.store.ticket(open.key)).toMatchObject({ blocker: '', priority: 'Medium' });
        const ids = state.deliveryQueue!.map(row => row.id);
        Object.assign(open, { priority: null });
        await x.office.poll();
        expect(x.office.store.ticket(open.key).priority).toBeUndefined();
        x.office.store.ticket(open.key).priority = 'Verified earlier';
        Reflect.deleteProperty(open, 'priority');
        await x.office.poll();
        expect(x.office.store.ticket(open.key).priority).toBe('Verified earlier');
        x.reopen();
        await x.office.poll();
        expect(x.office.store.state.deliveryQueue!.map(row => row.id)).toEqual(ids);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test.each(['missing terminal flag', 'repeated cursor', 'wrong project'])('GitHub keeps the prior observation on %s', async defect => {
    const x = githubTriageFixture();
    await x.office.poll();
    const observed = structuredClone(x.office.state.listener.assigned);
    x.moveBacklog();
    if (defect === 'missing terminal flag') x.boardPage.pageInfo = {};
    if (defect === 'repeated cursor') x.boardPage.pageInfo = { hasNextPage: true, endCursor: 'same' };
    if (defect === 'wrong project') { x.boardPage.id = 'other'; x.f.state.cards.splice(0); }
    await x.office.poll();
    expect(x.office.state.listener.error).toMatch(/pagination|identity/);
    expect(x.office.state.listener.assigned).toEqual(observed);
    expect(x.f.state.mutations).toEqual([]);
});

test('a scanner placement needs the exact maintenance release before first triage', async () => {
    const x = githubTriageFixture({ accessibility: true });
    x.office.sessionBridge = { refresh: async () => {}, forProject: () => ({ ownership: { status: 'clear' } }) } as unknown as typeof x.office.sessionBridge;
    const marker = `<!-- official-source:${'a'.repeat(64)} -->`, node = 'scanner-finding-node';
    Object.assign(x.f.state.issue, { user: { login: 'github-actions[bot]', id: 41898282 }, body: marker, node_id: node });
    const run: MaintenanceRun = { id: 'source-handoff', requestedAt: '', startedAt: '', endedAt: '',
        status: 'completed', weekly: false, stage: 'source-handoff', error: '', steps: [] };
    x.office.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    expect(x.f.state.mutations).toEqual([]);
    expect(x.office.state.triage?.github?.departureAnchors?.['GH-101']).toBeNull();
    const bridge = x.office.sessionBridge;
    x.reopen();
    x.office.sessionBridge = bridge;
    await x.office.poll();
    expect(x.f.state.mutations).toEqual([]);
    const saved = x.office.store.state.maintenance!.runs.find(row => row.id === run.id)!;
    saved.sourceTriageReleases = { 'GH-101': { card: 'issue-card', node, marker } };
    x.office.store.save();
    await x.office.poll();
    await x.office.poll();
    expect(x.office.state.jobs?.map(job => job.key),
        JSON.stringify({ error: x.office.state.listener.error, events: x.office.store.state.events.slice(-10).map(event => event.message), mutations: x.f.state.mutations })).toEqual(['GH-101']);
    expect(x.f.state.mutations).toHaveLength(2);
});

test('a Backlog placement observed under an existing job stays consumed after absence and reopen', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.f.delivery.enqueue('GH-101', 0, 'Ready');
    x.moveBacklog();
    await x.office.poll();
    const [card] = x.f.state.cards.splice(0, 1);
    await x.office.poll();
    x.office.state.jobs![0].status = 'cancelled';
    x.office.store.save();
    x.reopen();
    x.f.state.cards.push(card);
    await x.office.poll();
    expect(x.f.state.mutations).toEqual([]);
    x.f.state.cards[0].status = 'progress';
    await x.office.poll();
    x.moveBacklog();
    const at = '2026-10-31T12:00:20Z', history = x.f.state.backlogHistory();
    x.f.state.cards[0].editedAt = at;
    history.nodes[1].createdAt = at;
    x.f.state.backlogHistory = () => history;
    await x.office.poll();
    expect(x.f.state.cards[0].status).toBe('ready');
});

test('withdrawal of a co-owner during additive assignment withholds the Ready move', async () => {
    const x = githubTriageFixture();
    await x.office.poll();
    x.moveBacklog();
    x.f.state.loseResponse = (_program, args) => {
        if (args[1]?.endsWith('/assignees')) x.f.state.issue.assignees = [{ login: 'JFusco' }];
        return false;
    };
    await x.office.poll();
    expect(x.f.state.issue.assignees).toEqual([{ login: 'JFusco' }]);
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.f.state.mutations.map(row => row.target)).toEqual([expect.stringMatching(/\/assignees$/)]);
    expect(x.office.state.jobs).toEqual([]);
});

test('obsolete unsent GitHub assignment preparations release a newer placement', async () => {
    const x = githubTriageFixture(), store = x.office.store;
    const identity = `backlog-promotion:${store.project.id}:${store.project.repository}:GH-101:triage:1:${'a'.repeat(64)}`;
    const id = `assign-unowned:${store.project.repository}:101:${identity}`;
    const prior: EffectIntent = { id, work: { projectId: store.project.id, kind:'issue', id:'101' },
        attemptId: id, operation:'github-issue-assign', target:x.f.issueUrl, authorization:'office-harness',
        payload:{ assignees:['OldHuman'] }, expectedState:{ assignees:['coworker'] }, status:'prepared',
        createdAt: store.clock.now().toISOString(), dispatchedAt:'', verifiedAt:'', elapsedMs:null, error:'', receipt:null };
    store.putEffect(prior);
    x.office.state.triage!.generation = 2;
    x.office.store.save();
    x.reopen();
    await reconcileTriageAssignments(x.office.store, x.office.execute);
    expect(x.office.store.getEffect(id)).toMatchObject({ status:'rejected', dispatchedAt:'' });
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    expect(x.f.state.mutations.filter(row => row.target.endsWith('/assignees'))).toHaveLength(1);
});

test('Jira withholds the affected prerequisite and admits a clear sibling in the same pass', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-dependency-')), x = await jiraTriageFixture(root);
    try {
        const { store } = x.office, [waiting, , sibling] = x.tickets;
        sibling.assignee.accountId = x.selected;
        sibling.status = waiting.status;
        const run: MaintenanceRun = { id:'dependency', requestedAt:'', startedAt:'', endedAt:'', error:'',
            weekly:false, status:'queued', stage:'fixture', steps:[] };
        store.state.maintenance = { runs:[run], lastDaily:'', lastWeekly:'', ledger:'' };
        x.office.state.listener.reviews.push({ key:waiting.key, id:'review', status:'held',
            prerequisites:[{ target:{ projectId:'cec', kind:'maintenance', id:run.id }, condition:'job-completed',
                evidence:'Fixture dependency', observedAt:store.clock.now().toISOString() }],
        } as typeof x.office.state.listener.reviews[number]);
        await x.office.poll();
        expect(store.state.deliveryQueue?.map(row => row.key)).toEqual([sibling.key]);
        run.status = 'completed';
        await x.office.poll();
        expect(store.state.deliveryQueue?.map(row => row.key)).toEqual([sibling.key, waiting.key]);
        expect(store.ticket(waiting.key).prerequisites?.[0].target.id).toBe(run.id);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('Jira rejects a contradictory terminal page and keeps the previous assignment feed', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-pages-')), x = await jiraTriageFixture(root);
    try {
        await x.office.poll();
        const previous = structuredClone(x.office.state.listener.assigned);
        const read = x.office.execute;
        const spy = vi.spyOn(x.office, 'execute').mockImplementation(async (program, args, options) => {
            const answer = await read(program, args, options);
            if (!args.some(arg => arg.includes('assignee IN') && !arg.includes('key >'))) return answer;
            return JSON.stringify({ ...JSON.parse(answer), pageInfo:{ hasNextPage:true } });
        });
        await x.office.poll();
        spy.mockRestore();
        expect(x.office.state.listener.error).toContain('before its continuation');
        expect(x.office.state.listener.assigned).toEqual(previous);
    } finally {
        x.close();
        rmSync(root, { recursive:true, force:true });
    }
});

test('a failed Jira admission transaction consumes neither the request nor its episode', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-rollback-')), x = await jiraTriageFixture(root);
    try {
        const [first, , sibling] = x.tickets;
        sibling.assignee.accountId = x.selected;
        sibling.status = first.status;
        const { store, engine } = x.office;
        const admit = engine.requestDelivery.bind(engine);
        const fail = vi.spyOn(engine, 'requestDelivery').mockImplementation((...args) => {
            const request = admit(...args);
            if (request.key === first.key) throw new Error('Synthetic save failure after enqueue');
            return request;
        });
        await x.office.poll();
        fail.mockRestore();
        expect(store.state.deliveryQueue?.map(row => row.key)).toEqual([sibling.key]);
        expect(x.office.state.jiraTriageEpisodes?.[first.key]).toBeUndefined();
        await x.office.poll();
        expect(store.state.deliveryQueue?.map(row => row.key)).toEqual([sibling.key, first.key]);
        expect(x.office.state.jiraTriageEpisodes?.[first.key]?.requestId).toBe(store.state.deliveryQueue?.at(-1)?.id);
    } finally {
        x.close();
        rmSync(root, { recursive: true, force: true });
    }
});
