import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { admissionBlocker } from '../../../server/delivery/intake/admission-blocker';
import { maintenanceIntakeOwner } from '../../../server/maintenance/intake-owner';
import type { MaintenanceRun } from '../../../src/shared';
afterEach(cleanupFakes);

test('native work has no complete issue list and a verified blocker handoff releases its repair', () => {
    const f = fakeGitHub();
    f.store.project.id = 'brain';
    const run: MaintenanceRun = { id: 'nightly', weekly: false, stage: 'brain-maintenance', status: 'working', requestedAt: '2026-11-29',
        startedAt: '2026-11-29', endedAt: '', steps: [], error: '', originalIssue: 'GH-8' };
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe('nightly');
    run.status = 'reconciled';
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBeUndefined();
    run.blockerFollowup = { status: 'working', detail: '', issue: 5, verifiedIssue: 5 };
    expect(maintenanceIntakeOwner(f.store, 'GH-8')).toBeUndefined();
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe('nightly');
    run.blockerFollowup.status = 'completed';
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBeUndefined();
});

test('a newer completed nightly cannot release an unresolved blocker writer, and a verified no-write decision releases other work', () => {
    const f = fakeGitHub();
    f.store.project.id = 'brain';
    const run: MaintenanceRun = { id: 'original', weekly: false, stage: 'brain-maintenance', status: 'reconciled',
        requestedAt: '2026-11-27', startedAt: '2026-11-27', endedAt: '', steps: [], error: '',
        blockerFollowup: {status:'working', detail:'', issue:7} };
    f.store.state.maintenance = { runs: [run, { ...run, id:'newer', requestedAt:'2026-11-29', stage:'brain-completed',
        status:'completed', blockerFollowup: undefined }], lastDaily:'', lastWeekly:'', ledger:'' };
    expect(maintenanceIntakeOwner(f.store,'GH-12')).toBe('original');
    run.blockerFollowup!.status = 'blocked';
    run.steps.push({ role:'pm', stage:'maintenance-blocker', at:'', result:{outcome:'blocked', summary:'Decision needed',
        ledger:'', blocker:'', receipts:[], candidates:[]} });
    expect(maintenanceIntakeOwner(f.store,'GH-12')).toBe('original');
    delete run.blockerFollowup!.issue;
    expect(maintenanceIntakeOwner(f.store,'GH-12')).toBeUndefined();
});

test('an unverified CMS candidate number cannot narrow either a legacy or a newly pinned writer', () => {
    const f = fakeGitHub();
    const run: MaintenanceRun = { id:'proposal', weekly:true, stage:'proposal', status:'blocked',
        requestedAt:'2026-11-27', startedAt:'2026-11-27', endedAt:'', error:'', steps:[
            {role:'developer',stage:'proposal',at:'',result:{outcome:'blocked',summary:'creation uncertain',ledger:'',blocker:'',
                candidates:[{issue:7,branch:'',head:'',summary:'',worktree:''}],
                receipts:[{id:'create',action:'create-issue',verified:false,uncertain:true,detail:'',target:f.state.issue.html_url}]}}] };
    f.store.state.maintenance = {runs:[run],lastDaily:'',lastWeekly:'',ledger:''};
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBe('proposal');
    f.store.state.maintenance!.runs.push({ ...run, id:'daily', requestedAt:'2026-11-28', stage:'complete', status:'completed', steps:[] });
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBe('proposal');
    run.steps[0].result.approach = {plan:'none',review:'focused',validation:'developer-checks',checks:['pnpm test'],reason:'Scope updated'};
    run.steps[0].result.outcome='reroute';
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBe('proposal');
    run.proposalAssignments=[{step:0,human:'ProjectOwner',sourceIssue:0}];
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBe('proposal');
    run.steps[0].result.outcome='passed';
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBe('proposal');
    run.status='reconciled';
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBeUndefined();
});

test('a CMS handoff that reroutes before any effects releases eligible work', () => {
    const f = fakeGitHub();
    const run: MaintenanceRun = { id:'weekly', stage:'proposal', status:'queued', requestedAt:'', startedAt:'', endedAt:'', weekly:true,
        error:'', proposalAssignments:[{step:0, sourceIssue:0, human:'Owner'}], steps:[{ role:'developer', stage:'proposal', at:'',
            result:{outcome:'reroute', summary:'Plan first', blocker:'', ledger:'', receipts:[], candidates:[], checks:[],
                approach:{plan:'none',review:'focused',validation:'developer-checks',checks:['pnpm test'],reason:'Scope updated'} } }] };
    f.store.state.maintenance = {runs:[run],lastDaily:'',lastWeekly:'',ledger:''};
    expect(maintenanceIntakeOwner(f.store,'GH-5')).toBeUndefined();
});

test('a pending deterministic CMS create holds intake until its issue is identified, then releases it after the draft link', () => {
    const f = fakeGitHub();
    f.store.project.id = 'cms-field-vocabulary';
    const run = {
        id: 'weekly-versioned', status: 'working', weekly: true, stage: 'vendor-review', steps: [],
        publication: { version: 1, candidates: [{ index: 0, key: 'cms-change', issueDecision: { decision: 'create' } }], evidence: [] },
    } as unknown as MaintenanceRun;
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe(run.id);
    expect(maintenanceIntakeOwner(f.store, 'GH-6')).toBe(run.id);
    const candidate = run.publication!.candidates[0];
    candidate.issue = { number: 5, url: 'https://github.com/JFusco/cms-field-vocabulary/issues/5', nodeId: 'I_5', title: 'Change', effectId: 'create', adopted: false, at: '' };
    run.stage = 'proposal';
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe(run.id);
    expect(maintenanceIntakeOwner(f.store, 'GH-6')).toBeUndefined();
    candidate.link = { effectId: 'verified-link', commentId: 1, url: candidate.issue.url + '#issuecomment-1', at: '' };
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBeUndefined();
});

test.each(['working', 'blocked', 'interrupted'] as const)('automatic Brain intake narrows a %s versioned follow-up to its recorded repair issue', status => {
    const f = fakeGitHub();
    f.store.project.id = 'brain';
    const run: MaintenanceRun = { id: 'nightly', stage: 'brain-maintenance', status: 'reconciled', weekly: false,
        startedAt: '', requestedAt: '', endedAt: '', error: '', steps: [], blockerFollowup: { publicationVersion: 1, detail: '', status } };
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    const context = { store: f.store, state: f.store.state.coordination!, pickup: { enabled: true, status: 'Ready' }, dependencyStores: () => new Map() };
    const admission = (key: string) => admissionBlocker(context, { key, workRequested: 'automatic', prerequisites: [] }, f.store.clock.now());
    expect(admission('GH-6')).toMatchObject({ status: 'held', owner: run.id });
    run.blockerFollowup!.routing = { key: 'brain-defect', issue: { number: 5, nodeId: 'I_5', url: f.issueUrl, adopted: true, effectId: '' } };
    expect(admission('GH-5')).toMatchObject({ status: 'held', owner: run.id });
    expect(admission('GH-6')).toBeUndefined();
});
