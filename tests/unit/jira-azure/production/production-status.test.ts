import { expect, test } from 'vitest';
import { LEGACY_JIRA_CONNECTION } from '../../../../server/office/config';
import { advanceJiraStatus, STATUS_COMMENTS } from '../../../../server/jira-azure/production/production-status';
import { awaitingJiraStatus, FOLLOW_DAYS } from '../../../../server/jira-azure/production/awaiting-production';
import { followProduction } from '../../../../server/jira-azure/production/follow-production';
import { azureBinding } from '../../../../server/office/project-bindings';
import { jiraStore, ticket, decision } from '../parking/fixtures';

const IDS: Record<string, string> = { '221': 'Ready for Production', '231': 'Done' };
/** A small Jira: statuses, sub-tasks, which moves are offered, and every move made with its comment. */
function jiraFor(issues: Record<string, string>, options: { parentDoneNeedsSubtasks?: boolean; loseResponse?: boolean; requiredField?: boolean; withhold?: string[]; assignee?: string; badSubtask?: boolean; noCredential?: boolean; reassignAfterParentRead?: number; reassignAfterMoves?: number; hiddenCommentReads?: number; failedCommentReads?: number } = {}) {
    const state = { status: { ...issues }, moves: [] as { key: string; to: string; comment: string }[] };
    const comments = new Map<string, { id: string; body: unknown; author: { accountId: string }; created: string }>();
    let parentReads = 0, commentReads = 0;
    const subs = () => Object.keys(state.status).filter(key => key !== 'CEC-154');
    const offered = (key: string, to: string) => !(options.withhold || []).includes(`${key}:${to}`) &&
        !(options.parentDoneNeedsSubtasks && key === 'CEC-154' && to === 'Done' && subs().some(sub => state.status[sub] !== 'Done'));
    const execute: any = async (program: string, args: string[], rest: { input?: string } = {}) => {
        if (program === 'security' && options.noCredential) throw new Error('The specified item could not be found in the keychain.');
        if (program === 'security') return args.includes('-w') ? 'synthetic-token\n' : 'keychain: "login.keychain-db"\n    "acct"<blob>="office@example.test"\n    "svce"<blob>="the-office-jira"\n';
        if (program === 'curl') {
            const lines = (rest.input || '').split('\n'), setting = (name: string) => { const line = lines.find(item => item.startsWith(`${name} = "`)); return line ? JSON.parse(`"${line.slice(name.length + 4, -1)}"`) as string : ''; };
            if (setting('url').endsWith('/rest/api/3/myself')) return JSON.stringify({ accountId: LEGACY_JIRA_CONNECTION.account });
            const key = decodeURIComponent(setting('url').split('/issue/')[1].split('/')[0]), body = JSON.parse(setting('data-raw')), to = IDS[body.transition.id];
            const comment = JSON.stringify(body.update?.comment?.[0]?.add?.body || '');
            if (!offered(key, to)) throw new Error('curl exited 22: {"errorMessages":["Transition is not valid"]}curl: (22) The requested URL returned error: 400');
            state.status[key] = to; state.moves.push({ key, to, comment });
            comments.set(key, { id: 'fixture-comment-' + state.moves.length, body: body.update.comment[0].add.body,
                author: { accountId: LEGACY_JIRA_CONNECTION.account }, created: '2026-10-31T20:00:01Z' });
            if (options.loseResponse) throw new Error('transport lost after dispatch');
            return '';
        }
        const [, , command] = args, key = args[3];
        if (command === 'get') {
            if (key === 'CEC-154') parentReads++;
            const reassigned = key === 'CEC-154' && (parentReads > (options.reassignAfterParentRead ?? Infinity) ||
                state.moves.length >= (options.reassignAfterMoves ?? Infinity));
            return JSON.stringify({ data: { key, status: { name: state.status[key] }, assignee: { accountId: reassigned ? 'new-owner' : options.assignee || LEGACY_JIRA_CONNECTION.account }, updated: '' } });
        }
        if (command === 'comment') {
            const record = comments.get(args[args.indexOf('--issue-id') + 1]);
            commentReads++;
            if (commentReads <= (options.failedCommentReads ?? 0)) throw new Error('fixture comment read unavailable');
            const visible = commentReads > (options.hiddenCommentReads ?? 0);
            return JSON.stringify({ data: { comments: visible && record ? [record] : [] }, pageInfo: { hasNextPage: false } });
        }
        if (command === 'transition') return JSON.stringify({ data: { transitions: Object.entries(IDS).filter(([, to]) => offered(args[args.indexOf('--id') + 1], to)).map(([id, toName]) => ({ id, toName, fields: options.requiredField ? [{ fieldId: 'resolution', required: true }] : [{ fieldId: 'comment', required: true }] })) } });
        if (command === 'query') return JSON.stringify({ data: { issues: subs().map(sub => options.badSubtask ? { key: sub } : { key: sub, status: { name: state.status[sub] } }) }, pageInfo: { hasNextPage: false } });
        throw new Error(`Unexpected Jira call ${args.join(' ')}`);
    };
    return { state, execute };
}
function followed(production: object) {
    const { store, clock } = jiraStore(), t = ticket('Ready for Staging');
    Object.assign(t, { key: 'CEC-154', stage: 'complete', activity: 'idle', pilot: true, production });
    t.results['staging-qa'] = decision('', { outcome: 'passed', commit: t.commit });
    store.state.tickets.push(t);
    return { store, t, clock };
}
const PR = { pr: 41600, prUrl: 'https://dev.azure.com/org/p/_git/r/pullrequest/41600', prSource: 'opened' as const };

test('with its promotion pull request open, a ticket in Ready for Staging moves to Ready for Production once', async () => {
    const { store, t } = followed(PR), jira = jiraFor({ 'CEC-154': 'Ready for Staging', 'CEC-155': 'To Do' });
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves).toHaveLength(1);
    expect(jira.state.moves[0]).toMatchObject({ key: 'CEC-154', to: 'Ready for Production' });
    expect(jira.state.moves[0].comment).toContain('Verified on staging. Promotion pull request: https://dev.azure.com/org/p/_git/r/pullrequest/41600. Moved by the Office on Joe');
    expect(t.production?.readyAt).toBeTruthy();
    expect(jira.state.status['CEC-155']).toBe('To Do');
});

test('a status a person chose is left alone, and nothing moves before the pull request exists', async () => {
    const blocked = followed(PR), jira = jiraFor({ 'CEC-154': 'Blocked' });
    await advanceJiraStatus(blocked.store, jira.execute, blocked.t, 'prod-deploy');
    const early = followed({ since: 'x' }), other = jiraFor({ 'CEC-154': 'Ready for Staging' });
    await advanceJiraStatus(early.store, other.execute, early.t, 'prod-deploy');
    expect([...jira.state.moves, ...other.state.moves]).toEqual([]);
    expect(blocked.t.production?.readyAt).toBeUndefined();
});

test('after the production deploy every sub-task goes to Done, then the parent, each with its comment', async () => {
    const { store, t } = followed({ ...PR, readyAt: 'x', buildId: 903, deployedAt: '2026-11-21T00:00:00Z' });
    const jira = jiraFor({ 'CEC-154': 'Ready for Production', 'CEC-155': 'To Do', 'CEC-156': 'Done' }, { parentDoneNeedsSubtasks: true });
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves.map(m => [m.key, m.to])).toEqual([['CEC-155', 'Done'], ['CEC-154', 'Done']]);
    expect(jira.state.moves[0].comment).toContain(STATUS_COMMENTS.subtaskDone('CEC-154'));
    expect(jira.state.moves[1].comment).toContain('In production: prod-deploy run 903 passed with this change. Moved by the Office on Joe');
    expect(t.production?.doneAt).toBeTruthy();
    expect(awaitingJiraStatus(store)).toEqual([]);
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves).toHaveLength(2);
    expect(store.state.events.filter(e => e.kind === 'production-done')).toHaveLength(1);
});

test('production status already reached settles after reassignment without authorizing new moves', async () => {
    const cases = [
        { live: 'Ready for Production', saved: PR, receipt: 'readyAt' },
        { live: 'Done', saved: { ...PR, buildId: 903, deployedAt: 'x' }, receipt: 'doneAt' },
        { live: 'Ready for Staging', saved: PR, receipt: undefined },
    ] as const;
    for (const { live, saved, receipt } of cases) {
        const { store, t } = followed(saved);
        t.triageAssignee = 'triage-owner';
        const jira = jiraFor({ 'CEC-154': live, 'CEC-155': 'To Do' }, { assignee: 'new-owner' });
        await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
        await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
        expect(jira.state.moves).toEqual([]);
        expect(t.production?.statusNote).toBeUndefined();
        expect(store.state.events.some(event => event.kind === 'production-status-waiting')).toBe(false);
        if (receipt) expect(t.production?.[receipt]).toBeTruthy();
        else expect(t.production?.readyAt).toBeUndefined();
    }
});

test('a move Jira does not offer stops there and is said once; the parent is never closed before its sub-tasks', async () => {
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const jira = jiraFor({ 'CEC-154': 'Ready for Production', 'CEC-155': 'To Do' }, { withhold: ['CEC-155:Done'] });
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves).toEqual([]);
    expect(t.production?.statusNote).toContain('Jira does not offer Done for CEC-155');
    expect(store.state.events.filter(e => e.kind === 'production-status-waiting')).toHaveLength(1);
    expect(t.production?.doneAt).toBeUndefined();
});

test('production moves refuse a newly reassigned parent at each preflight', async () => {
    const first = followed(PR);
    const changed = jiraFor({ 'CEC-154': 'Ready for Staging' }, { reassignAfterParentRead: 1 });
    await expect(advanceJiraStatus(first.store, changed.execute, first.t, 'prod-deploy')).rejects.toThrow('changed owner');
    expect(changed.state.moves).toEqual([]);

    const deployed = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const partial = jiraFor({ 'CEC-154': 'Ready for Production', 'CEC-155': 'To Do', 'CEC-156': 'To Do' },
        { reassignAfterMoves: 1 });
    await expect(advanceJiraStatus(deployed.store, partial.execute, deployed.t, 'prod-deploy')).rejects.toThrow('changed owner');
    expect(partial.state.moves.map(move => move.key)).toEqual(['CEC-155']);
    expect(deployed.t.production?.doneAt).toBeUndefined();
});

test('a move whose answer was lost is never sent again and settles when Jira shows the status', async () => {
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const lost = jiraFor({ 'CEC-154': 'Ready for Production' }, { loseResponse: true });
    await expect(advanceJiraStatus(store, lost.execute, t, 'prod-deploy')).rejects.toThrow();
    // Jira did apply it: the next look reads Done and finishes without another write.
    await advanceJiraStatus(store, lost.execute, t, 'prod-deploy');
    expect(lost.state.moves).toHaveLength(1);
    expect(t.production?.doneAt).toBeTruthy();
    expect(store.getEffect('production-status:CEC-154:Done')).toMatchObject({ status: 'verified',
        receipt: { status: 'Done', commentId: 'fixture-comment-1' } });
});

test('Done is recorded while a delayed comment keeps the original production Effect in read-back', async () => {
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const jira = jiraFor({ 'CEC-154': 'Ready for Production' }, { loseResponse: true, hiddenCommentReads: 1 });
    const id = 'production-status:CEC-154:Done';
    await expect(advanceJiraStatus(store, jira.execute, t, 'prod-deploy')).rejects.toThrow();
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(t.production?.doneAt).toBeTruthy();
    expect(store.getEffect(id)?.status).toBe('uncertain');
    expect(awaitingJiraStatus(store)).toEqual([t]);
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(store.getEffect(id)?.status).toBe('verified');
    expect(awaitingJiraStatus(store)).toEqual([]);
    expect(jira.state.moves).toHaveLength(1);
});

test('production reconciles an existing Effect after the follow window and reports a failed comment read once', async () => {
    const { store, t, clock } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    t.production!.since = new Date(clock.now().getTime() - FOLLOW_DAYS * 86400000 + 2000).toISOString();
    const jira = jiraFor({ 'CEC-154': 'Ready for Production' }, { loseResponse: true, failedCommentReads: 2 });
    const id = 'production-status:CEC-154:Done';
    const unexpectedAzureCall = async () => { throw new Error('Production was already recorded'); };
    const poll = () => followProduction(store, azureBinding(store.project),
        { read: unexpectedAzureCall, write: unexpectedAzureCall }, jira.execute);
    await expect(advanceJiraStatus(store, jira.execute, t, 'prod-deploy')).rejects.toThrow();
    await poll();
    const doneAt = t.production?.doneAt;
    expect(doneAt).toBeTruthy();
    expect(store.getEffect(id)?.status).toBe('uncertain');
    clock.advance(3000);
    await poll();
    expect(store.state.events.filter(event => event.kind === 'production-follow-failed')
        .map(event => event.message)).toEqual([expect.stringContaining('fixture comment read unavailable')]);
    expect(awaitingJiraStatus(store)).toEqual([t]);
    await poll();
    expect(store.getEffect(id)?.status).toBe('verified');
    expect(t.production?.doneAt).toBe(doneAt);
    expect(awaitingJiraStatus(store)).toEqual([]);
    expect(jira.state.moves).toHaveLength(1);
});

test('a saved subtask transition still settles if its parent was reassigned', async () => {
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const jira = jiraFor({ 'CEC-154': 'Ready for Production', 'CEC-155': 'To Do', 'CEC-156': 'To Do' },
        { loseResponse: true, reassignAfterMoves: 1 });
    await expect(advanceJiraStatus(store, jira.execute, t, 'prod-deploy')).rejects.toThrow();
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(store.getEffect('production-status:CEC-155:Done')?.status).toBe('verified');
    expect(jira.state.moves.map(move => move.key)).toEqual(['CEC-155']);
    expect(t.production?.doneAt).toBeUndefined();
});

test('a move sent and not applied is left to a person, and a screen that needs another field is refused', async () => {
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' });
    const jira = jiraFor({ 'CEC-154': 'Ready for Production' });
    const broken: any = async (program: string, args: string[], rest: any) => { if (program === 'curl' && String(rest?.input).includes('/transitions')) throw new Error('socket hang up'); return jira.execute(program, args, rest); };
    await expect(advanceJiraStatus(store, broken, t, 'prod-deploy')).rejects.toThrow();
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves).toEqual([]);
    expect(t.production?.statusNote).toContain('was sent and did not read back');
    const strict = followed({ ...PR, buildId: 903, deployedAt: 'x' }), needs = jiraFor({ 'CEC-154': 'Ready for Production' }, { requiredField: true });
    await expect(advanceJiraStatus(strict.store, needs.execute, strict.t, 'prod-deploy')).rejects.toThrow('requires fields the Office does not supply');
    expect(needs.state.moves).toEqual([]);
});

test('a parent a person moved or owns is left alone with its sub-tasks, and a sub-task read without its status closes nothing', async () => {
    for (const [status, options] of [['Blocked', {}], ['Ready for Production', { assignee: 'someone-else' }]] as const) {
        const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' }), jira = jiraFor({ 'CEC-154': status, 'CEC-155': 'To Do' }, options);
        await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
        await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
        expect(jira.state.moves).toEqual([]);
        expect(t.production?.statusNote).toContain('leaves it and its sub-tasks as they are');
        expect(store.state.events.filter(e => e.kind === 'production-status-waiting')).toHaveLength(1);
    }
    const { store, t } = followed({ ...PR, buildId: 903, deployedAt: 'x' }), bad = jiraFor({ 'CEC-154': 'Ready for Production', 'CEC-155': 'To Do' }, { badSubtask: true });
    await expect(advanceJiraStatus(store, bad.execute, t, 'prod-deploy')).rejects.toThrow('without its key or status');
    expect(bad.state.moves).toEqual([]);
});

test('a move stopped before sending is tried three times and then left; a move a person undid is not made again', async () => {
    const { store, t } = followed(PR), jira = jiraFor({ 'CEC-154': 'Ready for Staging' }, { noCredential: true });
    for (let look = 0; look < 6; look++) await advanceJiraStatus(store, jira.execute, t, 'prod-deploy').catch(() => undefined);
    expect(jira.state.moves).toEqual([]);
    expect(t.production?.statusNote).toContain('stopped before sending three times');
    const effects = store.db.prepare("SELECT COUNT(*) AS n FROM effects WHERE id LIKE 'production-status:%'").get() as { n: number };
    expect(effects.n).toBe(3);

    const again = followed(PR), ok = jiraFor({ 'CEC-154': 'Ready for Staging' });
    await advanceJiraStatus(again.store, ok.execute, again.t, 'prod-deploy');
    ok.state.status['CEC-154'] = 'Ready for Staging'; delete again.t.production!.readyAt;
    await advanceJiraStatus(again.store, ok.execute, again.t, 'prod-deploy');
    expect(ok.state.moves).toHaveLength(1);
    expect(again.t.production?.statusNote).toContain('someone has moved it since');
});

test('an abandoned promotion pull request is not announced', async () => {
    const { store, t } = followed(PR), jira = jiraFor({ 'CEC-154': 'Ready for Staging' });
    store.state.azure.prs = [{ id: 41600, title: '', draft: false, status: 'abandoned', source: '', target: '', commit: '', mergeCommit: '', url: '', policies: [] }];
    await advanceJiraStatus(store, jira.execute, t, 'prod-deploy');
    expect(jira.state.moves).toEqual([]);
});
