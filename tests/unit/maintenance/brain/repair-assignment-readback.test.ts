import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../../delivery/support/fake-github';
import { BrainFollowup } from '../../../../server/maintenance/brain/brain-followup';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { reconcileGitHubWrite } from '../../../../server/github/identity/write-boundary';
import { readBackRepairAssignments } from '../../../../server/maintenance/brain/repair-assignment-readback';
import { assignmentIntent } from '../../../../server/github/assign-unowned-issue';
import type { MaintenanceRun } from '../../../../src/shared';

afterEach(cleanupFakes);
test.each([false, true])('a restarted poll verifies the original Brain assignment before admission (competing read: %s)', async competing => {
    const f = fakeGitHub(5, { onDisk: true });
    f.store.project.id = 'brain';
    const state = f.store.state.coordination!;
    state.enabled = true;
    state.humanDefaultAssignee = 'OriginalHuman';
    f.state.issue.assignees = [];
    const run: MaintenanceRun = { id:'nightly',stage:'brain-maintenance',weekly:false,status:'reconciled',
        startedAt:'',requestedAt:'',endedAt:'',error:'',steps:[],blockerFollowup:{status:'queued',detail:''} };
    f.store.state.maintenance = {runs:[run],lastDaily:'',lastWeekly:'',ledger:''};
    let workers=0, writes=0, removeCoOwner=false;
    let compete: (() => Promise<void>) | undefined;
    f.engine.agents.run = async () => {
        workers++;
        return {outcome:'repair-issue',issue:5,summary:'Existing repair',receipts:[
            {id:'repair',action:'adopt-issue',target:f.issueUrl,verified:true,uncertain:false,detail:'Existing repair verified'}]} as any;
    };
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
    await new BrainFollowup(f.store,f.engine,execute).pump(run);
    const id=assignmentIntent(f.store,5);
    expect(run.blockerFollowup).toMatchObject({status:'blocked',verifiedIssue:5,human:'OriginalHuman',assignment:{id,lane:'Ready'}});
    expect(f.store.getEffect(id)).toMatchObject({status:'uncertain',payload:{assignees:['OriginalHuman']}});
    const {store,engine}=f.reopen(), coordinator=new Coordinator(store,engine,execute);
    const saved=store.state.maintenance!.runs[0].blockerFollowup!;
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
    expect([workers,writes]).toEqual([1,1]);
});

test('the recorded Backlog assignment is read back after reopen without another send', async () => {
    const f = fakeGitHub(5, { onDisk: true });
    f.store.project.id = 'brain';
    const state = f.store.state.coordination!;
    state.enabled = true;
    state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
    f.state.cards[0].status = 'backlog';
    f.state.issue.assignees = [];
    const run: MaintenanceRun = { id:'brain-triage', stage:'brain-maintenance', weekly:false, status:'reconciled',
        startedAt:'', requestedAt:'', endedAt:'', error:'', steps:[], blockerFollowup:{ status:'queued', detail:'' } };
    f.store.state.maintenance = { runs:[run], lastDaily:'', lastWeekly:'', ledger:'' };
    f.engine.agents.run = async (_role, prompt) => {
        expect(prompt).toContain('pickup lane "Backlog"');
        return { outcome:'repair-issue', issue:5, summary:'Found repair', receipts:[
            {id:'repair',action:'adopt-issue',target:f.issueUrl,verified:true,uncertain:false,detail:'Existing repair verified'}] } as never;
    };
    f.state.loseResponse = (_program, args) => args[1]?.endsWith('/assignees') === true;
    await new BrainFollowup(f.store, f.engine, f.execute).pump(run);
    const id = assignmentIntent(f.store, 5);
    expect(run.blockerFollowup).toMatchObject({ status:'blocked', assignment:{ id, lane:'Backlog' } });
    f.state.loseResponse = () => false;
    const { store, engine } = f.reopen();
    const issue = { key:'GH-5', url:f.issueUrl, pickupStatus:'Backlog', assignees:['JFusco'] } as Parameters<typeof readBackRepairAssignments>[3][number];
    await readBackRepairAssignments(store, engine, f.execute, [issue]);
    expect(store.state.maintenance?.runs[0].blockerFollowup).toMatchObject({ status:'completed', assignment:{ id, lane:'Backlog' } });
    expect(store.getEffect(id)?.status).toBe('verified');
    expect(f.state.mutations.filter(row => row.target.endsWith('/assignees'))).toHaveLength(1);
});
