import { afterEach, expect, test } from 'vitest';
import { prepareProposal } from '../../../../server/maintenance/publication/prepare-proposal';
import { publishedIssueBody } from '../../../../server/maintenance/publication/issue-content';
import { runEffects } from '../../../../server/maintenance/publication/reconcile-publication';
import { StageYield } from '../../../../server/maintenance/stage-yield';
import { bindGitHubIdentity } from '../../../../server/github/identity/identity-runtime';
import { changeDigest } from '../../../../server/github/identity/write-boundary';
import { currentPrincipal } from '../../../../server/github/identity/write-credential-scope';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import type { InstallationTokens } from '../../../../server/github/identity/installation-token';
import { APP, SYNTHETIC_TOKEN, appConfig } from '../../github/identity/support/route-fixture';
import { cleanupFakes } from './support/fake-maintenance-github';
import { proposalFixture } from './support/proposal-fixture';

afterEach(cleanupFakes);

test('the App writes the issue and the additive assignment keeps the human selected before the proposal decision', async () => {
    const f = proposalFixture({}, true);
    f.store.state.coordination!.humanDefaultAssignee = 'SelectedHuman';
    const first = f.ctx(), decide = first.agents.run.bind(first.agents);
    first.agents.run = async (...args: unknown[]) => {
        f.store.state.coordination!.humanDefaultAssignee = 'ChangedDuringDecision';
        return decide(...args);
    };
    await expect(f.claimed(f.run, 'maintenance', () => prepareProposal(first))).rejects.toBeInstanceOf(StageYield);
    f.reopen();
    const run = f.store.state.maintenance!.runs[0], candidate = run.publication!.candidates[0], decision = candidate.issueDecision!;
    const target = `${f.repository}#maintenance-issue-${candidate.key}`, id = `maintenance:${run.id}:${candidate.key}:issue-create`;
    const payload = { key: candidate.key, title: decision.title, body: publishedIssueBody(decision.body, candidate.key), labels: ['area:sources', 'bug'], assignAfterCreate: true, assignee: 'SelectedHuman' };
    const config = appConfig({}, {
        repositories: { [f.project.id]: { repository: f.repository, repositoryId: APP.repositoryId } },
        writes: { [f.project.id]: { 'issue-create': { mode: 'qualify', adapter: 'github-issue-create', target, effectId: id, beforeDigest: canonicalDigest(null),
            expectedDigest: changeDigest({ id, operation: 'github-issue-create', target, payload }), installationId: APP.installationId, repositoryId: APP.repositoryId } } },
    });
    const tokens = { token: async () => ({ token: SYNTHETIC_TOKEN }) } as unknown as InstallationTokens;
    bindGitHubIdentity(f.store, { config: () => config, tokens: () => tokens });
    const second = f.ctx(undefined, run), execute = second.execute;
    const sends: string[] = [];
    second.execute = async (program: string, args: string[], options?: object) => {
        if (program === 'gh' && args.includes('POST')) {
            const actor = currentPrincipal();
            sends.push(actor);
            f.state.user = actor === `app:${APP.installationId}` ? APP.botLogin : 'JFusco';
        }
        return execute(program, args, options);
    };
    expect(await f.claimed(run, 'maintenance', () => prepareProposal(second))).toMatchObject({ kind: 'ready' });
    expect(sends).toEqual([`app:${APP.installationId}`, 'operator']);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', payload, writer: { principal: 'app', login: APP.botLogin } });
    expect(f.state.assignmentPosts).toEqual([{ number: 100, assignees: ['SelectedHuman'] }]);
    expect(f.state.issues[0]).toMatchObject({ user: { login: APP.botLogin }, assignees: [{ login: 'SelectedHuman' }] });
    expect(runEffects(f.store, run.id).find(intent => intent.operation === 'github-issue-assign')).toMatchObject({
        work: { id: run.id, kind: 'maintenance' }, status: 'verified', writer: { principal: 'operator', login: 'JFusco' },
    });
});
