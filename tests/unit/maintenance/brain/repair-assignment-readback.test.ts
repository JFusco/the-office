import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../../delivery/support/fake-github';
import { BrainFollowup } from '../../../../server/maintenance/brain/brain-followup';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { reconcileGitHubWrite } from '../../../../server/github/identity/write-boundary';
import { assignmentIntent } from '../../../../server/github/assign-unowned-issue';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { savedLegacyFollowup } from './support/legacy-followup';
import type { MaintenanceRun } from '../../../../src/shared';

afterEach(cleanupFakes);
test.each([false, true])('a restarted poll verifies the original Brain assignment before admission (competing read: %s)', async competing => {
    const f = fakeGitHub(5, { onDisk: true });
    f.store.project.id = 'brain';
    const state = f.store.state.coordination!;
    state.enabled = true;
    state.humanDefaultAssignee = 'OriginalHuman';
    f.state.issue.assignees = [];
    f.state.issue.node_id = 'I_5';
    const run: MaintenanceRun = { id:'nightly',stage:'brain-maintenance',weekly:false,status:'reconciled',
        startedAt:'',requestedAt:'',endedAt:'',error:'',steps:[],blockerFollowup:{status:'queued',detail:''} };
    f.store.state.maintenance = {runs:[run],lastDaily:'',lastWeekly:'',ledger:''};
    let workers=0, writes=0, removeCoOwner=false;
    let compete: (() => Promise<void>) | undefined;
    savedLegacyFollowup(run, 5, f.issueUrl, 'OriginalHuman');
    f.engine.agents.run = async () => { workers++; throw new Error('The old writer cannot be relaunched'); };
    const execute: typeof f.execute = async (program,args,options) => {
        if (args[1]?.includes('/issues?state=open')) return JSON.stringify([[f.state.issue]]);
        if (compete && args[1]?.endsWith('/issues/5')) {
            const settle = compete;
            compete = undefined;
            await settle();
            f.state.issue.assignees = [{login:'OtherHuman'}];
        }
        if (removeCoOwner && args[1]?.endsWith('/issues/5')) {
            f.state.issue.assignees=[{login:'OriginalHuman'}];
            removeCoOwner=false;
        }
        const value=await f.execute(program,args,options);
        if (args.includes('POST') && args[1]?.endsWith('/assignees')) {
            writes++;
            throw new Error('Connection lost after provider accepted the assignment');
        }
        return value;
    };
    const claim = f.store.claimWork({ projectId: 'brain', id: run.id, kind: 'continuation' }, 'test', 'repair-followup')!;
    await withAssignment(claim, 'delivery', () => new BrainFollowup(f.store,f.engine,execute).pump(run));
    f.store.finishClaim(claim.id, 'completed');
    const id=assignmentIntent(f.store,5);
    expect(run.blockerFollowup).toMatchObject({status:'blocked',verifiedIssue:5,human:'OriginalHuman',assignment:{id,lane:'Ready'}});
    expect(f.store.getEffect(id)).toMatchObject({status:'uncertain',payload:{assignees:['OriginalHuman']}});
    const {store,engine}=f.reopen(), coordinator=new Coordinator(store,engine,execute);
    const saved=store.state.maintenance!.runs[0].blockerFollowup!;
    if (!competing) delete saved.verifiedIssueNode; // Earlier #861 rows did not have this field.
    store.state.coordination!.humanDefaultAssignee='NewHuman';
    const bound=saved.assignment!;
    delete saved.assignment;
    await coordinator.poll();
    expect(saved.status).toBe('blocked');
    expect(store.getEffect(id)?.status).toBe('uncertain');
    saved.assignment=bound;
    f.state.cards[0].status='backlog';
    await coordinator.poll();
    f.state.cards[0].status='ready';
    f.state.issue.assignees=[{login:'OtherHuman'}];
    await coordinator.poll();
    expect(store.state.coordination!.jobs ?? []).toHaveLength(0);
    expect(saved.status).toBe('blocked');
    expect(store.getEffect(id)?.status).toBe('uncertain');
    if (competing) {
        f.state.issue.assignees=[{login:'OriginalHuman'}];
        compete = async () => {
            expect(await reconcileGitHubWrite(store, id, async () => ({verified:true,receipt:{assignees:['OriginalHuman']}}))).toBe(true);
        };
        await coordinator.poll();
        expect(store.getEffect(id)?.status).toBe('verified');
        expect(saved.status).toBe('blocked');
        expect(coordinator.state.jobs ?? []).toHaveLength(0);
    }
    f.state.issue.assignees=[{login:'OriginalHuman'},{login:'FormerCoOwner'}];
    removeCoOwner=true;
    await coordinator.poll();
    await coordinator.poll();
    expect(coordinator.state.listener.error).toBe('');
    expect(saved.status).toBe('completed');
    expect(removeCoOwner).toBe(false);
    expect(store.getEffect(id)).toMatchObject({status:'verified',payload:{assignees:['OriginalHuman']},receipt:{assignees:['OriginalHuman']}});
    expect(coordinator.state.jobs).toMatchObject([{key:'GH-5',admittedAssignees:['OriginalHuman']}]);
    expect([workers,writes]).toEqual([0,1]);
});
