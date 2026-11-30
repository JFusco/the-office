import { afterEach, expect, test } from 'vitest';
import { BrainFollowup } from '../../../../server/maintenance/brain/brain-followup';
import { readBackFollowup } from '../../../../server/maintenance/brain/brain-followup-readback';
import { Engine } from '../../../../server/scheduling/engine';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { brainIssueKey } from '../../../../server/maintenance/publication/issue-key';
import { publishedIssueBody } from '../../../../server/maintenance/publication/issue-content';
import { cleanupFakes } from '../publication/support/fake-maintenance-github';
import { brainFixture } from './support/brain-followup-fixture';
import { BODY } from '../publication/support/issue-body';
import type { MaintenanceRun } from '../../../../src/shared';

afterEach(cleanupFakes);
type Fixture = ReturnType<typeof brainFixture>;

function restart(a: Fixture) {
    const store = a.reopen(), engine = new Engine(store), run = store.state.maintenance!.runs[0];
    engine.agents.qualification = a.engine.agents.qualification;
    engine.github.board = a.board as typeof engine.github.board;
    engine.agents.run = async () => { throw new Error('Unexpected diagnosis replay'); };
    store.state.coordination!.humanDefaultAssignee = 'Replacement';
    const pump = () => a.claimed(run, 'continuation', () => new BrainFollowup(store, engine, a.execute as any).pump(run));
    const readBack = (execute = a.execute, id = run.id) => {
        const request = { id: crypto.randomUUID(), action: 'reconcile-maintenance', key: id, head: '', lane: 'delivery', requestedAt: '', status: 'working', detail: '' } as const;
        store.state.coordination!.requests = [request];
        return a.claimed(run, 'reconciliation', () => readBackFollowup(store, execute as any, run, a.board), 'reconcile-maintenance', request.id);
    };
    return { store, run, pump, readBack };
}

test('a lost new assignment keeps its pinned human across restart and only continues the unsent card', async () => {
    const a = brainFixture({ onDisk: true });
    a.store.state.coordination!.humanDefaultAssignee = 'Original';
    a.followup.queue();
    a.diagnose();
    const diagnose = a.engine.agents.run;
    a.engine.agents.run = (async (...args: Parameters<typeof diagnose>) => {
        a.store.state.coordination!.humanDefaultAssignee = 'WhileDiagnosing';
        return diagnose(...args);
    }) as typeof diagnose;
    const execute: typeof a.execute = async (program, args, options) => {
        const result = await a.execute(program, args, options);
        if (args.includes('POST') && args[1]?.endsWith('/assignees')) throw new Error('Lost assignment response');
        return result;
    };
    await a.claimed(a.run, 'continuation', () => new BrainFollowup(a.store, a.engine, execute as any).pump(a.run));
    const issue = a.state.issues[0], id = `maintenance:original:followup:assign-unowned:${issue.number}`;
    expect(a.store.getEffect(id)).toMatchObject({ status: 'uncertain', payload: { assignees: ['Original'] } });
    const r = restart(a), saved = r.run.blockerFollowup!;
    expect(saved).toMatchObject({ status: 'blocked', human: 'Original', routing: { issue: { nodeId: issue.node_id } } });
    await r.readBack();
    expect(r.store.getEffect(id)).toMatchObject({ status: 'verified', payload: { assignees: ['Original'] } });
    expect(a.state.writes).toEqual(['issue-create', 'issue-assign']);
    await r.pump();
    expect(saved, saved.detail).toMatchObject({ status: 'completed', human: 'Original', routing: { owners: ['Original'], card: { lane: 'Ready' } } });
    expect(a.state.writes).toEqual(['issue-create', 'issue-assign', 'board-add', 'board-status']);
});

test.each(['card add', 'lane write', 'lane status read', 'final board read'] as const)('a withdrawn repair owner stops routing at %s and remains held after reopening', async step => {
    const a = brainFixture({ onDisk: true });
    const issue = a.addIssue({ title: 'Content Hub sitemap repair', body: 'Content Hub catalog lost sitemap coverage', assignees: ['OwnerA', 'OwnerB'] });
    a.followup.queue(); a.diagnose({ decision: 'adopt', issue: issue.number });
    if (step === 'lane write' || step === 'lane status read') a.state.cards.push({ id: 'existing-card', number: issue.number, status: 'backlog' });
    const effect = step === 'card add' ? `maintenance:original:followup:card:${issue.number}` : 'maintenance:original:followup:card-status:existing-card';
    const withdraw = () => { issue.assignees = [{ login: 'OwnerA' }]; };
    if (step === 'final board read') a.engine.github.board = (async () => { const board = await a.board(); withdraw(); return board; }) as typeof a.engine.github.board;
    const execute: typeof a.execute = async (program, args, options) => {
        const prepared = a.store.getEffect(effect)?.status === 'prepared';
        if ((step === 'card add' || step === 'lane write') && args[1]?.endsWith(`/issues/${issue.number}`) && prepared) withdraw();
        const result = await a.execute(program, args, options);
        if (step === 'lane status read' && args[1] === 'graphql' && String(options?.input).includes('fieldValues') && prepared) withdraw();
        return result;
    };
    await a.claimed(a.run, 'continuation', () => new BrainFollowup(a.store, a.engine, execute as any).pump(a.run));
    expect(a.run.blockerFollowup, a.run.blockerFollowup?.detail).toMatchObject({ status: 'blocked', routing: { owners: ['OwnerA', 'OwnerB'] } });
    const writes = step === 'final board read' ? ['board-add', 'board-status'] : [];
    expect(a.state.writes).toEqual(writes);
    const r = restart(a);
    await r.readBack();
    expect(r.run.blockerFollowup?.status).toBe('blocked');
    expect(r.run.blockerFollowup?.detail).toMatch(/recorded pickup ownership/);
    expect(a.state.writes).toEqual(writes);
});

test.each(['new create before assignment', 'new create before card', 'new create after board', 'grounded adoption'] as const)(
    'only an Office-owned create keeps its saved writer as a routing guard (%s)', async mode => {
        const a = brainFixture(), adopted = mode === 'grounded adoption';
        const issue = adopted ? a.addIssue({ title: 'Content Hub sitemap repair', body: 'Content Hub catalog lost sitemap coverage', user: 'OriginalAuthor' }) : undefined;
        a.followup.queue(); a.diagnose(adopted ? { decision: 'adopt', issue: issue!.number } : {});
        let changed = false;
        const changeAuthor = () => { a.state.issues[0].user.login = 'AnotherAuthor'; changed = true; };
        const execute: typeof a.execute = async (program, args, options) => {
            const live = a.state.issues[0];
            if (!changed && live && args[1]?.endsWith(`/issues/${live.number}`)) {
                const create = a.store.getEffect('maintenance:original:followup:issue-create');
                const card = a.store.getEffect(`maintenance:original:followup:card:${live.number}`);
                if (adopted || mode === 'new create before assignment' && create?.status === 'verified' ||
                    mode === 'new create before card' && card?.status === 'prepared') changeAuthor();
            }
            return a.execute(program, args, options);
        };
        if (mode === 'new create after board')
            a.engine.github.board = (async () => { const board = await a.board(); changeAuthor(); return board; }) as typeof a.engine.github.board;
        await a.claimed(a.run, 'continuation', () => new BrainFollowup(a.store, a.engine, execute as any).pump(a.run));
        expect(changed).toBe(true);
        const followup = a.run.blockerFollowup!;
        expect(followup.status, followup.detail).toBe(adopted ? 'completed' : 'blocked');
        const writes = adopted ? ['issue-assign', 'board-add', 'board-status'] :
            mode === 'new create before assignment' ? ['issue-create'] :
            mode === 'new create before card' ? ['issue-create', 'issue-assign'] : ['issue-create', 'issue-assign', 'board-add', 'board-status'];
        expect(a.state.writes).toEqual(writes);
    });

function legacyRoute(a: Fixture, issue: { number: number; html_url: string; node_id: string }, status: 'queued' | 'blocked') {
    const source = 'Content Hub', defect = 'lost sitemap coverage';
    const followup: NonNullable<MaintenanceRun['blockerFollowup']> = {
        status, publicationVersion: 1, detail: '',
        diagnosis: { decision: 'adopt', issue: issue.number, title: 'Repair', body: '', labels: [], source, defect, summary: '', workerId: '', at: '' },
        routing: { key: brainIssueKey(a.repository, { source, defect }), issue: { number: issue.number, url: issue.html_url,
            nodeId: issue.node_id, effectId: '', adopted: true } },
    };
    a.run.blockerFollowup = followup;
}

test.each(['prepared', 'prepared drift', 'prepared dashboard', 'dispatching', 'uncertain', 'uncertain lost co-owner', 'uncertain dashboard', 'uncertain expired', 'uncertain wrong run'] as const)(
    'historical add/keep uses only the saved phase, owners and writer after reopening (%s)', async mode => {
        const a = brainFixture({ onDisk: true }); a.qualify();
        const sent = !mode.startsWith('prepared'), status = sent ? mode === 'dispatching' ? 'dispatching' : 'uncertain' : 'prepared';
        const issue = a.addIssue({ title: 'Repair', body: 'Content Hub catalog lost sitemap coverage',
            assignees: mode === 'prepared drift' ? [] : mode === 'uncertain lost co-owner' ? ['JFusco'] : sent ? ['CoOwner', 'JFusco'] : ['CoOwner'] });
        if (mode === 'prepared dashboard' || mode === 'uncertain dashboard') {
            Object.assign(issue.user, { login: 'pin-courier[bot]', id: 351979519, type: 'Bot', node_id: 'BOT_kgDOFPrH_w' });
            issue.body = 'This issue lists Renovate updates and detected dependencies.\n## Detected dependencies';
        }
        legacyRoute(a, issue, sent ? 'blocked' : 'queued');
        const key = `assign:${issue.number}`, id = `maintenance:original:followup:${key}`;
        a.store.putEffect({ id, target: issue.html_url, operation: 'github-issue-assign', attemptId: 'original', authorization: 'office-harness',
            work: { projectId: 'brain', kind: 'maintenance', id: 'original' }, payload: { add: ['JFusco'], keep: ['CoOwner'] },
            expectedState: { key }, status, createdAt: '', dispatchedAt: sent ? 'earlier' : '', verifiedAt: '', receipt: null, error: '', elapsedMs: null });
        const r = restart(a);
        if (!sent) {
            await r.pump();
            expect(r.run.blockerFollowup, r.run.blockerFollowup?.detail).toMatchObject({ status: mode === 'prepared' ? 'completed' : 'blocked', human: 'JFusco' });
            expect(a.state.writes).toEqual(mode === 'prepared' ? ['issue-assign', 'board-add', 'board-status'] : []);
            if (mode === 'prepared') expect(r.store.getEffect(id)).toMatchObject({ status: 'verified', payload: { add: ['JFusco'], keep: ['CoOwner'] } });
            if (mode === 'prepared dashboard') {
                expect(r.run.blockerFollowup?.detail).toMatch(/dashboard controls/);
                expect(r.store.getEffect(id)?.dispatchedAt).toBe('');
            }
            return;
        }
        if (mode === 'uncertain expired') {
            const execute: typeof a.execute = async (program, args, options) => {
                const result = await a.execute(program, args, options);
                if (args[1]?.endsWith(`/issues/${issue.number}`)) r.store.finishClaim(currentAssignment()!.claim.id, 'interrupted');
                return result;
            };
            await expect(r.readBack(execute)).rejects.toThrow(/no longer running/);
        } else if (mode === 'uncertain wrong run') {
            await expect(r.readBack(a.execute, 'other')).rejects.toThrow(/own running reconcile-maintenance request/);
        } else await r.readBack();
        const verified = mode === 'dispatching' || mode === 'uncertain' || mode === 'uncertain dashboard';
        expect(r.store.getEffect(id)?.status).toBe(verified ? 'verified' : status);
        expect(r.run.blockerFollowup?.status).toBe(verified ? 'queued' : 'blocked');
        expect(a.state.writes).toEqual([]);
    });

test.each(['prepared', 'uncertain'] as const)('a historical %s assignment holds when the original issue author changes', async status => {
    const a = brainFixture({ onDisk: true }); a.qualify();
    const issue = a.addIssue({ title: 'Repair', body: 'Content Hub catalog lost sitemap coverage', assignees: status === 'prepared' ? ['CoOwner'] : ['CoOwner', 'JFusco'] });
    legacyRoute(a, issue, status === 'prepared' ? 'queued' : 'blocked');
    const routing = a.run.blockerFollowup!.routing!, createId = 'maintenance:original:followup:issue-create';
    routing.issue = { ...routing.issue!, adopted: false, effectId: createId };
    const common = { work: { projectId: 'brain', kind: 'maintenance' as const, id: 'original' }, attemptId: 'original',
        authorization: 'office-harness', createdAt: '', dispatchedAt: 'earlier', verifiedAt: '', elapsedMs: null, error: '' };
    a.store.putEffect({ ...common, id: createId, status: 'verified', operation: 'github-issue-create', target: `${a.repository}#maintenance-issue-${routing.key}`,
        payload: { key: routing.key, title: issue.title, body: issue.body, labels: [], assignees: ['JFusco'] }, expectedState: { key: 'issue-create' },
        receipt: { number: issue.number, nodeId: issue.node_id, url: issue.html_url } });
    const key = `assign:${issue.number}`, id = `maintenance:original:followup:${key}`;
    a.store.putEffect({ ...common, id, status, dispatchedAt: status === 'prepared' ? '' : 'earlier', operation: 'github-issue-assign', target: issue.html_url,
        payload: { add: ['JFusco'], keep: ['CoOwner'] }, expectedState: { key }, receipt: null });
    issue.user.login = 'ReplacementAuthor';
    const r = restart(a);
    if (status === 'prepared') await r.pump(); else await r.readBack();
    expect(r.run.blockerFollowup?.status).toBe('blocked');
    expect(r.store.getEffect(id)?.status).not.toBe('verified');
    expect(a.state.writes).toEqual([]);
});

test.each(['prepared', 'dispatching', 'uncertain', 'uncertain different owner'] as const)(
    'a historical inline-assigned create retains its original exact payload (%s)', async mode => {
        const a = brainFixture({ onDisk: true }); a.qualify();
        const source = 'Content Hub', defect = 'lost sitemap coverage', human = 'JFusco';
        const key = brainIssueKey(a.repository, { source, defect }), id = 'maintenance:original:followup:issue-create';
        const payload = { key, title: '[Bug] Restore Content Hub sitemap coverage',
            body: publishedIssueBody(BODY, key, 'Office maintenance blocker original'), labels: ['area:catalog', 'bug'], assignees: [human] };
        const sent = mode !== 'prepared', status = mode === 'prepared' || mode === 'dispatching' ? mode : 'uncertain';
        if (sent) a.addIssue({ ...payload, assignees: mode === 'uncertain different owner' ? ['Replacement'] : [human] });
        a.run.blockerFollowup = { status: sent ? 'blocked' : 'queued', detail: '', publicationVersion: 1,
            diagnosis: { decision: 'create', issue: 0, title: payload.title, body: BODY, labels: payload.labels, source, defect, summary: '', workerId: '', at: '' } };
        a.store.putEffect({ id, operation: 'github-issue-create', target: `${a.repository}#maintenance-issue-${key}`,
            authorization: 'office-harness', work: { projectId: 'brain', kind: 'maintenance', id: 'original' }, attemptId: 'original',
            payload, expectedState: { key: 'issue-create' }, status, createdAt: '', dispatchedAt: sent ? 'earlier' : '',
            verifiedAt: '', receipt: null, error: '', elapsedMs: null });
        const r = restart(a);
        if (!sent) {
            await r.pump();
            expect(r.run.blockerFollowup, r.run.blockerFollowup?.detail).toMatchObject({ status: 'completed', human });
            expect(a.state.issues[0].assignees).toEqual([{ login: human }]);
            expect(a.state.writes).toEqual(['issue-create', 'board-add', 'board-status']);
        } else {
            await r.readBack();
            expect(a.state.writes).toEqual([]);
            expect(r.run.blockerFollowup?.status).toBe(mode === 'uncertain different owner' ? 'blocked' : 'queued');
        }
        expect(r.store.getEffect(id)).toMatchObject({ payload, status: mode === 'uncertain different owner' ? 'uncertain' : 'verified' });
    });
