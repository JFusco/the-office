import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { githubTriageFixture } from '../../fixtures/github-assignment-poll';
import { jiraTriageFixture } from '../../fixtures/jira-mailbox';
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
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-unit-')), x = jiraTriageFixture(root);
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
});

test('scheduled Jira mailbox refresh retains a triage request and does not start another ticket', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-mail-')), x = jiraTriageFixture(root);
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

test('the linked PR can be adopted without a pull request card on the project', async () => {
    const x = githubTriageFixture(), repository = x.office.store.project.repository;
    x.f.state.prs.push({
        number: 119, state: 'open', title: 'Fix fixture ticket', body: 'Closes #101',
        html_url: `https://github.com/${repository}/pull/119`, draft: false,
        base: { ref: 'main', sha: 'b'.repeat(40), repo: { full_name: repository } },
        head: { ref: 'fixture-linked-pr', sha: 'a'.repeat(40), repo: { full_name: repository } },
    });
    await x.office.poll();
    x.moveBacklog();
    await x.office.poll();
    await x.office.poll();
    expect(x.office.state.jobs).toHaveLength(1);
    expect(x.office.state.jobs![0]).toMatchObject({ key: 'GH-101', existingPR: true, pr: 119 });
    expect(x.f.state.cards.every(card => card.kind === 'Issue')).toBe(true);
});
