import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, CREATED, HEAD, REPOSITORY } from '../delivery/support/fake-github';
import { Coordinator } from '../../../server/scheduling/coordination';
import type { AssignedIssue } from '../../../src/shared';

afterEach(cleanupFakes);

/**
 * A full background poll under triage over the synthetic GitHub double: tracker #5 for an adopted Dependabot PR #121,
 * moved to In progress by the board's link workflow, with no triage promotion and no job. Without an adoption, a
 * person's PR links the same issue instead.
 */
function triagePoll(adopted: boolean) {
    const f = fakeGitHub(5);
    f.state.cards[0].status = 'progress';
    const pull = { number: 121, html_url: `https://github.com/${REPOSITORY}/pull/121`, state: 'open', draft: false, merged_at: null,
        user: adopted ? { login: 'dependabot[bot]', type: 'Bot' } : { login: 'synthetic-person', type: 'User' }, title: 'chore(deps): bump synthetic',
        body: 'Synthetic update\n\nCloses #5\n', base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } },
        head: { sha: HEAD, ref: adopted ? 'dependabot/npm_and_yarn/synthetic' : 'feature/synthetic', repo: { full_name: REPOSITORY } } };
    f.state.prs.push(pull);
    f.state.prCommits[121] = [adopted ? 'dependabot[bot]' : 'synthetic-person'];
    const execute: typeof f.execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (args[1] !== 'graphql' || !options?.input || !JSON.parse(options.input).query.includes('OfficePickupClosingIssues')) return result;
        const response = JSON.parse(result);
        Object.assign(response.data.repository.pullRequest, {
            state: 'OPEN', headRefOid: pull.head.sha, baseRefOid: pull.base.sha, headRefName: pull.head.ref, baseRefName: pull.base.ref,
        });
        return JSON.stringify(response);
    };
    const c = new Coordinator(f.store, f.engine, execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    c.state.triage = { enabled: true, generation: 1, assignee: 'JFusco', githubCutoff: { project: 'project', time: CREATED } };
    if (adopted) c.state.adoptions = [{ id: 'adoption', status: 'adopted', issue: 5, pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`,
        title: 'chore(deps): bump synthetic', detail: '', at: CREATED }];
    const row: AssignedIssue = { key: 'GH-5', url: f.issueUrl, summary: '[Task] Merge Dependabot update #121', assignee: 'JFusco', assignees: ['JFusco'],
        status: 'open', statusId: '', updated: CREATED, type: 'GitHub issue', subtask: false, pickupStatus: 'In progress',
        pickupBoard: { project: 'project', item: 'issue-card', field: 'status', option: 'progress', revision: JSON.stringify(['value-issue-card', CREATED]) } };
    c.readAssignments = async () => [structuredClone(row)];
    f.engine.agents.run = async () => { throw new Error('No model run expected'); };
    const writes = () => f.state.mutations;
    return { f, c, writes };
}

test('under triage the poll routes an adopted tracker In progress to linked pickup and admits it once, with no write', async () => {
    const x = triagePoll(true);
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, existingPR: true, automaticStatus: 'In progress', admission: { kind: 'linked-pr' } }]);
    await x.c.poll();
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.writes()).toEqual([]);
});

test('under triage an In progress issue linked by a person PR, with no adoption, still waits for a triage handoff', async () => {
    const x = triagePoll(false);
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs ?? []).toEqual([]);
    expect(x.writes()).toEqual([]);
});
