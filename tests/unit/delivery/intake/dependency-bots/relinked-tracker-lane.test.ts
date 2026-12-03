import { createHash } from 'node:crypto';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../../support/fake-github';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { linkedPickup } from '../../../../../server/delivery/intake/linked-pickup';
import type { AssignedIssue, DependabotAdoption, EffectIntent } from '../../../../../src/shared';

afterEach(cleanupFakes);

test.each(['verified', 'human', 'other-bot', 'wrong-board', 'earlier', 'later', 'other-lane', 'edited-body', 'uncertain', 'unlinked', 'existing-delivery'])(
    'first linked-PR pickup reads the exact automated lane transition for %s', async scenario => {
        const f = fakeGitHub(), state = f.store.state.coordination!;
        state.enabled = true;
        const url = `https://github.com/${REPOSITORY}/pull/314`;
        const record = { id: 'original', status: 'adopted', bot: 'pin-courier', issue: 5, pr: 314, url } as DependabotAdoption;
        state.adoptions = [record];
        const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In progress', assignees: ['JFusco'] } as AssignedIssue;
        const body = 'Closes #5\n\nUpdated release';
        f.state.prs.push({ number: 314, state: 'open', html_url: url, head: { sha: HEAD }, base: { repo: { full_name: REPOSITORY } }, body: scenario === 'edited-body' ? body + ' changed' : body });
        f.state.cards = [{ id: 'tracker', kind: 'Issue', number: 5, status: 'progress' }];
        const digest = createHash('sha256').update(JSON.stringify(body)).digest('hex');
        const dispatchedAt = '2026-12-03T18:17:07.642Z', verifiedAt = '2026-12-03T18:17:13.314Z';
        f.store.putEffect({ id: `harness:original:pr-body:314:${HEAD}:body-${'a'.repeat(64)}`,
            work: { projectId: f.store.project.id, kind: 'delivery', id: record.id }, operation: 'github-pr-body', target: url,
            status: scenario === 'uncertain' ? 'uncertain' : 'verified', payload: { issue: 5 }, createdAt: dispatchedAt, dispatchedAt, verifiedAt,
            receipt: { head: HEAD, issue: 5, bodySha256: digest } } as EffectIntent);
        const event = { createdAt: scenario === 'earlier' ? '2026-12-03T18:17:05Z' : scenario === 'later' ? '2026-12-03T18:17:16Z' : '2026-12-03T18:17:12Z',
            previousStatus: scenario === 'other-lane' ? 'Block' : 'In review', status: 'In progress', project: { number: scenario === 'wrong-board' ? 8 : 6, owner: { login: 'JFusco' } },
            actor: { __typename: scenario === 'human' ? 'User' : 'Bot', login: 'github-project-automation', databaseId: scenario === 'other-bot' ? 1 : 113052574 } };
        const execute = async (program: string, args: string[], options?: any) => {
            if (args[1] === 'graphql' && JSON.parse(options.input).query.includes('RelinkedTrackerLane'))
                return JSON.stringify({ data: { repository: { issue: { url: f.issueUrl, timelineItems: { nodes: [event] } } } } });
            return f.execute(program, args, options);
        };
        if (scenario === 'existing-delivery') f.store.state.tickets[0].pilot = true;
        const delivery = new GitHubDelivery(f.store, f.engine, execute);
        const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
        const permit = linkedPickup(context, delivery, [issue], new Set());
        const admitted = ['verified', 'edited-body', 'later'].includes(scenario);
        expect(await permit('GH-5', 314, scenario !== 'unlinked')).toBe(admitted);
        expect(delivery.jobs).toHaveLength(admitted ? 1 : 0);
        if (admitted) expect(delivery.jobs[0]).toMatchObject({ key: 'GH-5', existingPR: true, pr: 314, automaticStatus: 'In progress', admission: { kind: 'linked-pr' } });
        expect(f.state.calls.some(c => c.includes('PATCH') || c.includes('POST'))).toBe(false);
    });
