import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { createFixtureState } from '../../../browser/fixtures/office-data';
import { jiraQueueProgress } from '../../../../server/jira-azure/queue-progress';
import { coordination } from '../../../../server/scheduling/coordination';
import { PMQueue } from '../../../../src/work/PMQueue';
import { pmQueueItems, waitingOnlyOnPrerequisites } from '../../../../src/work/pm-queue';
import { ticketProgress } from '../../../../src/work/timeline/ticket-progress';
import { transitionKey } from '../../../../src/work/timeline/use-transitions';
import { ticketHistory } from '../../../../src/work/timeline/ticket-history';
import { ticketUpdates } from '../../../../src/work/TeamUpdates';
import type { AssignmentReview, DeliveryRequest, StageResult, TicketJob } from '../../../../src/shared';

const now = new Date('2026-11-24T18:00:00Z');

it('projects the actual Jira route into another project without carrying the ticket history', () => {
    const {cec,brain} = createFixtureState().snapshots;
    const ticket = cec.tickets[1];
    Object.assign(ticket, {stage:'repair',activity:'working',approach:{plan:'none',review:'none',validation:'browser'}});
    const summaries = jiraQueueProgress(cec.project!, cec, now);
    cec.jiraQueueProgress = brain.jiraQueueProgress = summaries;
    const row = pmQueueItems(brain).find(r => r.key === ticket.key)!;
    const progress = ticketProgress(brain, 'cec', row.key, row);
    expect(progress).toMatchObject({owner:'Alex',next:'Retesting the fix',state:'working'});
    expect(ticketProgress(cec,'cec',ticket.key)).toEqual(progress);
    expect(summaries[0]).not.toHaveProperty('results');
    ticket.production = {doneAt:'2026-11-24T18:00:00Z'};
    brain.jiraQueueProgress = jiraQueueProgress(cec.project!, cec, now);
    expect(pmQueueItems(brain).some(r => r.key === ticket.key)).toBe(false);
});

it('drops a pilot the Office released from the queue until intake requests the ticket again', () => {
    const {cec,brain} = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    const listener = (cec.coordination ??= coordination()).listener;
    const earlier: AssignmentReview = {id:'old-intake',key:ticket.key,summary:ticket.summary,url:ticket.url,queuedAt:'2026-11-24T09:00:00.000Z',
        startedAt:'',endedAt:'',status:'blocked',workRequested:'automatic',detail:'Old review',owner:'Morgan'};
    listener.reviews = [earlier];
    const rows = () => {
        brain.pmQueue = [{project:'cec',projectName:'CEC',review:listener.reviews.at(-1)!}];
        cec.jiraQueueProgress = brain.jiraQueueProgress = jiraQueueProgress(cec.project!,cec,now);
        return pmQueueItems(brain).filter(row => row.key === ticket.key);
    };
    cec.deliveryQueue = [{id:'request-1',key:ticket.key,action:'start-pilot',requestedAt:'2026-11-24T10:00:00.000Z',status:'completed',error:''}];
    Object.assign(ticket,{stage:'understand',activity:'blocked',blocker:'The understand worker stopped before it returned a result.',pilot:true});
    expect(rows()).toMatchObject([{id:'jira:' + ticket.key,group:'stopped'}]);
    const receipts = [{id:'jira-pilot-release:run-1',action:'jira-read-only',target:ticket.key,verified:true,uncertain:false,detail:''}];
    Object.assign(ticket,{stage:'mailbox',activity:'idle',blocker:'No longer present in the latest eligible intake. Recheck before starting.',pilot:false,
        progressUpdates:[{stage:'mailbox',target:'To Do',at:'2026-11-24T12:00:00.000Z',result:{...ticket.results.implement,outcome:'passed',receipts}}]});
    expect(rows()).toEqual([]);
    const fresh: AssignmentReview = {...earlier,id:'fresh-intake',queuedAt:'2026-11-24T12:30:00.000Z',status:'queued',detail:'Check current ownership'};
    listener.reviews.push(fresh);
    expect(rows()).toMatchObject([{id:'intake:fresh-intake',group:'queued'}]);
    fresh.status = 'blocked';
    expect(rows()).toMatchObject([{id:'intake:fresh-intake',group:'stopped'}]);
    cec.deliveryQueue.push({id:'request-2',key:ticket.key,action:'start-pilot',requestedAt:'2026-11-24T13:00:00.000Z',status:'queued',error:''});
    expect(rows()).toMatchObject([{id:'jira:' + ticket.key,group:'queued',phase:'Delivery queued'}]);
});

it('retires prior intake when a staging-complete ticket no longer qualifies for production follow', () => {
    const {cec,brain} = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    Object.assign(ticket,{stage:'complete',pilot:true});
    const review = {id:'old-intake',key:ticket.key,summary:ticket.summary,url:ticket.url,
        queuedAt:ticket.observedAt,startedAt:'',endedAt:'',status:'queued',workRequested:'manual',detail:'Old assignment',owner:'Morgan'} as const;
    brain.pmQueue = [{project:'cec',projectName:'CEC',review}];
    expect(pmQueueItems(brain).some(row => row.key === ticket.key)).toBe(true);
    const rows = () => {
        cec.jiraQueueProgress = brain.jiraQueueProgress = jiraQueueProgress(cec.project!,cec,now);
        return pmQueueItems(brain).filter(row => row.key === ticket.key);
    };
    expect(rows()).toEqual([]);
    ticket.results['staging-qa'] = ticket.results.implement;
    const commit = ticket.commit;
    ticket.commit = 'invalid';
    expect(rows()).toEqual([]);
    ticket.commit = commit;
    expect(rows()).toMatchObject([{group:'waiting',phase:'Verified on staging'}]);
    ticket.production = {since:'2026-11-20T18:00:00Z'};
    expect(rows()).toMatchObject([{group:'waiting'}]);
    for (const since of ['2026-10-25T18:00:00Z','2026-10-24T18:00:00Z']) {
        ticket.production.since = since;
        expect(rows()).toEqual([]);
        expect(ticketProgress(cec,'cec',ticket.key)).toMatchObject({state:'waiting',phase:'Verified on staging',next:''});
    }
});

it.each(['Candidate needs fresh credentials', ''])('projects live read-back for an outstanding Jira resume with blocker %j', blocker => {
    const {cec,brain} = createFixtureState().snapshots;
    const ticket = cec.tickets[1];
    Object.assign(ticket,{stage:'qa',activity:'blocked',pilot:true,blocker});
    const request: DeliveryRequest = {id:'resume',key:ticket.key,action:'resume-ticket',requestedAt:now.toISOString(),status:'queued',error:''};
    cec.deliveryQueue = [request];
    const read = () => {
        cec.jiraQueueProgress = brain.jiraQueueProgress = jiraQueueProgress(cec.project!,cec,now);
        const row = pmQueueItems(brain).find(r => r.project === 'cec' && r.key === ticket.key)!;
        const progress = ticketProgress(brain,'cec',ticket.key,row);
        expect(ticketProgress(cec,'cec',ticket.key)).toEqual(progress);
        return {row,progress};
    };
    const next = 'Read back the current ticket and candidate before resuming';
    expect(read()).toMatchObject({row:{group:'queued',detail:blocker,next},progress:{phase:'Resume queued · Verifying the change',
        owner:'Morgan',next}});
    request.status = 'working';
    expect(read()).toMatchObject({row:{group:'active',detail:blocker,next},progress:{phase:'Resume in progress · Verifying the change',next}});
    ticket.activity = 'working';
    expect(read().progress.phase).toBe('Verifying the change');
    request.status = 'completed';
    ticket.activity = 'blocked';
    expect(read()).toMatchObject({row:{group:'stopped',detail:ticket.blocker},progress:{phase:'Blocked · Verifying the change',next:'',cause:ticket.blocker}});
});

it('keeps a Jira blocker or request error in the cause and leaves the Next slot empty', () => {
    const {cec,brain} = createFixtureState().snapshots;
    const ticket = cec.tickets[1];
    const read = () => {
        cec.jiraQueueProgress = brain.jiraQueueProgress = jiraQueueProgress(cec.project!,cec,now);
        const row = pmQueueItems(brain).find(r => r.project === 'cec' && r.key === ticket.key)!;
        return {row,progress:ticketProgress(brain,'cec',ticket.key,row)};
    };
    Object.assign(ticket,{stage:'qa',activity:'blocked',pilot:true,blocker:'Candidate needs fresh credentials'});
    cec.deliveryQueue = [];
    expect(read()).toMatchObject({row:{group:'stopped',detail:ticket.blocker},progress:{state:'blocked',next:'',cause:ticket.blocker}});
    expect(ticketProgress(cec,'cec',ticket.key)).toMatchObject({next:'',cause:ticket.blocker});
    ticket.blocker = '';
    expect(read()).toMatchObject({row:{detail:''},progress:{next:'',cause:''}});
    Object.assign(ticket,{stage:'mailbox',activity:'idle'});
    const request: DeliveryRequest = {id:'start',key:ticket.key,action:'start-pilot',requestedAt:now.toISOString(),status:'interrupted',error:'Jira read failed: HTTP 503'};
    cec.deliveryQueue = [request];
    expect(read()).toMatchObject({row:{group:'stopped',detail:request.error},progress:{state:'blocked',next:'',cause:request.error}});
    request.error = '';
    for (const status of ['interrupted', 'blocked'] as const) {
        request.status = status;
        expect(read()).toMatchObject({row:{group:'stopped',detail:''},progress:{state:'blocked',next:'',cause:''}});
    }
    request.status = 'queued';
    const {progress} = read();
    expect(progress).toMatchObject({state:'queued',next:'Check ticket eligibility'});
    expect(progress.cause).toBeUndefined();
});

it('keeps a local blocked Jira ticket’s blocker on its intake card once', () => {
    const {cec} = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    const first = 'Automatic pickup could not queue the ticket because ' + 'the board returned an incomplete ownership record '.repeat(10).trim() + '.';
    const second = 'The saved assignment could not be verified.';
    const blocker = first + ' ' + second;
    const intake = 'Check current ownership.';
    Object.assign(ticket,{stage:'mailbox',activity:'blocked',pilot:false,blocker});
    cec.deliveryQueue = [];
    const review: AssignmentReview = {id:'intake',key:ticket.key,summary:ticket.summary,url:ticket.url,queuedAt:now.toISOString(),
        startedAt:'',endedAt:'',status:'queued',workRequested:'automatic',detail:second + ' ' + intake,owner:'Morgan'};
    cec.pmQueue = [{project:'cec',projectName:'CEC',review}];
    cec.jiraQueueProgress = jiraQueueProgress(cec.project!,cec,now);
    expect(cec.jiraQueueProgress.some(row => row.key === ticket.key)).toBe(false);
    const row = pmQueueItems(cec).find(r => r.key === ticket.key)!;
    expect(row.id).toBe('intake:intake');
    expect(row.detail).toBe(blocker + ' ' + intake);
    expect(ticketProgress(cec,'cec',ticket.key,row)).toMatchObject({owner:'Morgan',next:'',cause:blocker});
    const markup = renderToStaticMarkup(createElement(PMQueue, {snapshot:cec,onOpen:() => {}}));
    for (const sentence of [first, second, intake])
        expect(markup.split(sentence)).toHaveLength(2);
    expect(markup).toContain('>Next owner: Morgan</p>');
    ticket.activity = 'idle';
    expect(pmQueueItems(cec).find(r => r.key === ticket.key)!.detail).not.toContain(ticket.blocker);
});

it('keeps the newest delivery in each project and distinguishes approvals, checks, and interruptions', () => {
    const {brain} = createFixtureState().snapshots;
    const job: TicketJob = {id:'new',key:'GH-17',stage:'lead-pr',status:'watching',pr:42,prUrl:'https://example.org/pull/42',
        head:'fixture',worktree:'',branch:'',steps:[],detail:'Checks running',requestedAt:'2026-11-10',
        stop:{kind:'provider-checks',at:now.toISOString()}};
    brain.teamQueue = [
        {project:'other',projectName:'Other',job:{...job,status:'completed'}},
        {project:'brain',projectName:'Brain',job:{...job,id:'old',status:'completed',requestedAt:'2026-10-20'}},
        {project:'brain',projectName:'Brain',job},
    ];
    const eligibility = {state:'waiting',reason:'Work is watching',owner:'Morgan',nextCheckAt:null} as const;
    brain.progression = [{work:{kind:'delivery',projectId:'brain',id:job.id},stage:job.stage,rank:1,enqueuedAt:job.requestedAt,eligibility}];
    const rows = () => pmQueueItems(brain).filter(r => r.project === 'brain' && r.key === job.key);
    const read = () => ticketProgress(brain,'brain',job.key,rows()[0]);
    expect(rows()).toMatchObject([{group:'waiting',prUrl:job.prUrl}]);
    expect(waitingOnlyOnPrerequisites(rows())).toBe(false);
    expect(read()).toMatchObject({phase:'Waiting for GitHub checks',state:'waiting'});
    job.prerequisites = [{target:{kind:'delivery',projectId:'brain',id:'upstream'},condition:'job-completed',evidence:'',observedAt:''}];
    brain.progression[0].eligibility = {...eligibility,reason:'Waiting for verified completion of upstream',nextCheckAt:now.toISOString()};
    expect(waitingOnlyOnPrerequisites(rows())).toBe(true);
    expect(read().cause).toContain('Waiting for verified completion of upstream');
    expect(read().next).toBe('Morgan reads the current PR requirements and assigns the remaining work.');
    job.prerequisites = [];
    brain.progression[0].eligibility = eligibility;
    job.mergeApprovalRequired = true;
    expect(read()).toMatchObject({phase:'Needs your approval',owner:'You',next:'Review PR #42'});
    job.mergeApprovalRequired = false;
    job.status = 'interrupted';
    brain.progression = [];
    expect(read().state).toBe('blocked');
    expect(ticketProgress(brain,'other',job.key).state).toBe('passed');
    job.status = 'completed';
    expect(rows()).toEqual([]);
    expect(read().phase).toBe('Delivery complete');
});

it('hands GitHub repair work to the worker for each visit and follows the ordinary recorded route', () => {
    const {cec,brain} = createFixtureState().snapshots;
    const job: TicketJob = {id:'repair',key:'GH-17',stage:'update-base',status:'working',requestedAt:now.toISOString(),
        detail:'',head:'fixture',worktree:'',branch:'',pr:0,prUrl:'',
        repairReason:'source',repairCycle:{owner:'developer',findingAttempts:{},attempts:1,pendingFindingIds:['F-1'],
            sourceStage:'validate',sourceHead:'previous',phase:'repair'},steps:[]};
    brain.teamQueue = cec.teamQueue = [{project:'brain',projectName:'Brain',job}];
    const read = (snapshot = brain) => ticketProgress(snapshot,'brain',job.key,pmQueueItems(snapshot).find(r => r.key === job.key));
    expect(read()).toMatchObject({owner:'Alex',next:'Independent review and verification of the repaired head follow.'});
    job.stage = 'review';
    job.repairCycle!.phase = 'review';
    expect(read().owner).toBe('Sam');
    job.stage = 'validate';
    job.repairCycle!.phase = 'verify';
    expect(read().owner).toBe('Riley');
    job.stage = 'implement';
    job.repairReason = undefined;
    job.repairCycle = undefined;
    job.approach = {plan:'none',review:'none',validation:'developer-checks',checks:[],reason:'Small change'};
    expect(read(cec)).toEqual(read(brain));
    expect(read().next).toBe('Prepare the draft PR');
    expect(job.skippedStages).toBeUndefined();
});

it('retains repeated visits, skipped stages and undated results without creating heartbeat transitions', () => {
    const {cec} = createFixtureState().snapshots;
    const ticket = cec.tickets[1];
    cec.events = ['stage-started','fix-requested','stage-started'].map((kind,i) => ({kind,id:i,ticket:ticket.key,at:new Date(i*1000).toISOString(),message:'QA visit'}));
    const rows = ticketHistory(cec,ticket);
    expect(rows.filter(r => /^event:[012]$/.test(r.id)).map(r => [r.id,r.mark])).toEqual([
        ['event:0','start'],['event:1','repair'],['event:2','start'],
    ]);
    expect(rows.some(r => r.mark === 'skipped' && !r.at)).toBe(true);
    const signature = transitionKey(ticketProgress(cec,'cec',ticket.key));
    cec.serverTime = new Date().toISOString();
    ticket.observedAt = cec.serverTime;
    expect(transitionKey(ticketProgress(cec,'cec',ticket.key))).toBe(signature);
});

it('uses Jira evidence and decisions to date history and keeps a recent QA failure visible', () => {
    const {cec} = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    const at = (seconds: number) => new Date(now.getTime() + seconds*1000).toISOString();
    cec.events = Array.from({length:5},(_,i) => ({kind:'stage-started',id:i,ticket:ticket.key,at:at(i+1),message:'Stage visit ' + i}));
    ticket.results.qa = {...ticket.results.implement!, outcome:'failed',summary:'Focus check failed',
        evidence:[{...ticket.evidence[0],observedAt:at(6)},{...ticket.evidence[0],observedAt:at(2)}]};
    ticket.decisions = [{role:'pm',stage:'understand',at:at(3),approach:{plan:'none',review:'none',validation:'browser',checks:[],reason:'Fixture'}}];
    const rows = ticketHistory(cec,ticket);
    const previous = rows.findIndex(row => row.id === 'event:4');
    const failure = rows.findIndex(row => row.detail === 'Focus check failed');
    expect(failure).toBeGreaterThan(previous);
    expect(rows.slice(-5)).toContainEqual(expect.objectContaining({at:at(6),mark:'blocked',detail:'Focus check failed'}));
    expect(rows.find(r => r.mark === 'skipped')?.at).toBe(at(3));
    expect(rows.slice(-2).map(r => r.at)).toEqual([undefined,undefined]);
});

it('keeps both validation visits and records the GitHub repair handoff and gate refusal', () => {
    const {brain,cec} = createFixtureState(now.getTime()).snapshots;
    const result: StageResult = {...cec.tickets[1].results.implement!,summary:'Validation worker passed'};
    const ticket = brain.tickets[0];
    const at = (seconds: number) => new Date(now.getTime() + seconds*1000).toISOString();
    const job: TicketJob = {id:'deliver',key:ticket.key,stage:'validate',status:'working',requestedAt:at(0),
        detail:'',head:'fixture',worktree:'',branch:'',pr:0,prUrl:'',
        qaGateRefusal:{step:0,at:at(1),inputSha256:'fixture'},
        steps:[{stage:'validate',result},{stage:'validate',result,workerId:'retest'}]};
    brain.events = [{id:11,kind:'delivery-repair-requested',at:at(2),role:'developer',ticket:ticket.key,message:'Repair queued for Alex'}];
    brain.workLog = [{...brain.workLog![0],id:'retest',ticket:ticket.key,endedAt:at(3)}];
    expect(ticketHistory(brain,ticket,job)).toMatchObject([
        {id:'deliver:0',label:'Validation · QA evidence gate refused',detail:result.summary,mark:'blocked',at:at(1)},
        {id:'event:11',mark:'repair',at:at(2)},
        {id:'deliver:1',label:'validate · passed',detail:result.summary,mark:'passed',at:at(3)},
    ]);
});

it('keeps the recorded Jira start request and verified closeout after their events age out', () => {
    const {cec} = createFixtureState(now.getTime()).snapshots;
    const ticket = cec.tickets[1];
    const requestAt = '2026-11-20T18:00:00Z', doneAt = now.toISOString();
    cec.deliveryQueue = [
        {id:'start',key:ticket.key,action:'start-pilot',requestedAt:requestAt,status:'completed',error:'',operator:true},
        {id:'other',key:'CEC-999',action:'start-pilot',requestedAt:requestAt,status:'completed',error:''},
    ];
    ticket.production = {doneAt};
    cec.events = [];
    const milestones = () => ticketHistory(cec,ticket).filter(row => row.id.startsWith('request:') || row.id === 'production-done' || row.id.startsWith('event:'));
    const expected = [
        {id:'request:start',at:requestAt,label:'Delivery requested',mark:'start'},
        {id:'production-done',at:doneAt,label:'Verified Jira closeout',mark:'passed'},
    ];
    expect(milestones()).toEqual(expected);
    cec.events = [
        {id:12,kind:'delivery-queued',at:'2026-11-20T18:00:01Z',ticket:ticket.key,message:ticket.key + ' queued for implementation.'},
        {id:13,kind:'production-done',at:doneAt,ticket:ticket.key,message:ticket.key + ' and its sub-tasks are Done in Jira: it is in production.'},
    ];
    expect(milestones()).toEqual(expected);
});

it('reads an ordinary readiness summary once, without its label, in PM, timeline and Team updates', () => {
    const {brain} = createFixtureState().snapshots;
    const job: TicketJob = {id:'watch',key:'GH-17',stage:'lead-pr',status:'watching',pr:42,prUrl:'',head:'fixture',worktree:'',branch:'',
        steps:[],detail:'Error: Checks running. Checks running.',requestedAt:'2026-11-10'};
    brain.teamQueue = [{project:'brain',projectName:'Brain',job}];
    brain.coordination = {...brain.coordination!, jobs:[job]};
    const eligibility = {state:'waiting',reason:'Work is watching',owner:'Morgan',nextCheckAt:null} as const;
    for (const progression of [[], [{work:{kind:'delivery' as const,projectId:'brain',id:job.id},stage:job.stage,rank:1,enqueuedAt:job.requestedAt,eligibility}]]) {
        brain.progression = progression;
        const row = pmQueueItems(brain).find(r => r.key === job.key)!;
        expect(row.detail).toBe('Checks running.');
        expect(ticketProgress(brain,'brain',job.key,row).cause).toBe('Checks running.');
        expect(ticketUpdates(brain).find(r => r.key === job.key)?.summary).toBe('Checks running.');
    }
});
