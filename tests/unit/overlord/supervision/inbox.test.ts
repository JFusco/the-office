import { expect, onTestFinished, test } from 'vitest';
import { stopped } from '../recovery-fixture';
import { coordination } from '../../../../server/scheduling/coordination';
import { leads } from '../../../../server/overlord/investigation/sources';
import { candidates, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { markAwaitingRepair, unmark } from '../../incidents/repair/mark-fixture';
import { repairFreeze } from '../../../../server/incidents/repair/repair-freeze';
import { freezeReads } from '../../../../server/incidents/repair/freeze-reads';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { projectInbox, type Choice } from '../../../../server/overlord/supervision/inbox';
import { intervene } from '../../../../server/overlord/supervision/decision';
import { decision } from '../../../../server/overlord/supervision/contract';
import { reportInvestigations } from '../../../../server/overlord/investigation/report';
import { appendLearningFacts } from '../../../../server/knowledge/learning-facts';
import { retrospectiveFacts } from '../../../../server/knowledge/retrospective-facts';
import { jobSubject } from '../../../../server/knowledge/retrospective-subject';
import { homedir } from 'node:os';

function original() {
    const f = stopped();
    const { store, blocked } = f;
    const state = store.state.coordination = coordination();
    const job = { id: 'original', key: 'GH-11', stage: 'implement', status: 'blocked', steps: [],
        detail: 'Inspect ' + homedir() + '/example', requestedAt: store.clock.now().toISOString(), head: '', pr: 0 };
    state.jobs = [job as never];
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: job.id };
    blocked[0].stage = job.stage;
    store.state.workLog = [{ id: 'original-worker', stage: 'github-implement', requestId: job.id, ticket: job.key,
        quotaWriter: true, status: 'completed', executionStatus: 'completed' } as never];
    const read = (owner = 'clear') => {
        const choices: Choice[] = [];
        const packet = projectInbox(store, leads(store, blocked, [], () => owner), choices);
        return { choices, packet };
    };
    return { ...f, read, job };
}

test('stable view strips home paths and offers no action to a competing or unknown owner', () => {
    const { read, store } = original();
    expect(read().packet).toEqual(read().packet);
    expect(read().packet.pm).toHaveLength(1);
    expect(JSON.stringify(read().packet)).not.toContain(homedir());
    expect(JSON.stringify(read().packet)).not.toContain('original-worker');
    expect(read('unknown').choices).toHaveLength(0);
    expect(read('owned').choices).toHaveLength(0);
    store.state.paused = true;
    expect(read().choices).toHaveLength(0);
});

test('one exact local receipt survives progress and cannot be replayed or self-certified', () => {
    const { store, read, commit, job } = original();
    const { choices } = read();
    const selection = decision.parse({ revision: choices[0].revision, action: 'reconcile', finding: 'Saved checks.', next: 'Verify delivery.' });
    expect(() => decision.parse({ ...selection, worker: 'other' })).toThrow();
    const result = intervene(choices, selection, commit);
    expect(store.state.coordination?.requests).toMatchObject([{ id: result.receipt, head: 'original-worker', action: 'reconcile-implementation' }]);
    expect(reportInvestigations(store)[0]).toMatchObject({ receipt: result.receipt, state: 'waiting' });
    expect(() => intervene(choices, selection, commit)).toThrow();
    expect(read().choices).toHaveLength(0);
    job.status = 'queued';
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('progressing');
    job.status = 'cancelled';
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('unconfirmed');
    expect(store.activeClaims()).toHaveLength(0);
});

test('changed evidence invalidates the selection and a wait never enqueues recovery', () => {
    const { store, read, job, commit } = original();
    const before = read().choices[0];
    job.detail += ' updated';
    const after = read().choices;
    const value = decision.parse({ revision: before.revision, action: 'reconcile', finding: 'Old evidence', next: 'Recheck' });
    expect(() => intervene(after, value, commit)).toThrow();
    intervene(after, { ...value, revision: after[0].revision, action: 'wait' }, commit);
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(read().choices).toHaveLength(0);
});

test('a competing assignment prevents a new intervention', () => {
    const { store, read, job } = original();
    store.state.coordination!.listener.reviews = [{ key: job.key, status: 'working' } as never];
    expect(read().choices).toHaveLength(0);
});

test('pending advice survives one guarded request and cannot hide original writer proof', () => {
    const { store, read, commit } = original();
    const first = read().choices[0];
    const entry = reserve({ ...first, read: () => [first.lead] }, commit)!;
    entry.state = 'interrupted';
    entry.pendingAdvice = 'Inspect the saved attribution.';
    record(store, entry);
    store.finishClaim(entry.claim, 'completed');
    const { choices } = read();
    expect(choices).toHaveLength(1);
    expect(choices[0].action).toBe('reconcile');
    intervene(choices, { action: 'reconcile', revision: choices[0].revision, finding: 'Completed worker', next: 'Watch review' }, commit);
    expect(latest(store)[0].pendingAdvice).toBe(entry.pendingAdvice);
    expect(latest(store)[0].pendingAdviceEvidence).toBe(first.lead.evidence);
    expect(read().choices).toHaveLength(0);
    expect(store.state.coordination?.requests).toHaveLength(1);
});

test.each(['same episode', 'new episode'])('a wait on changed evidence leaves pending advice for fresh investigation (%s)', async episode => {
    const { store, read, blocked, commit, job } = original();
    store.state.knowledge!.enabled = true;
    const follow = { id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Inspect original proof', history: [] };
    store.state.knowledge!.followups = [follow as never];
    let owner = 'unknown';
    const readLeads = () => leads(store, blocked, [], () => owner);
    const candidate = candidates(store, readLeads)[0], entry = reserve(candidate, commit)!;
    const answer = { finding: 'Prior advice', next: 'Read old proof', briefTeam: true, revisitMinutes: 0, command: '', read: '' };
    entry.finding = answer.finding;
    entry.next = answer.next;
    await runInvestigation(candidate, entry, () => true, async () => answer);
    const prior = latest(store)[0];
    expect(prior.pendingAdvice).toBe('Prior advice\nRead old proof');
    expect(prior.pendingAdviceEvidence).toBe(prior.evidence);
    expect(store.state.messages.filter(m => m.from === 'knowledge')).toHaveLength(0);

    if (episode === 'new episode') job.detail += ' new stop';
    else follow.nextAction = 'Inspect changed guidance';
    owner = 'clear';
    const { choices } = read(owner);
    expect(choices[0].action).toBe('reconcile');
    expect(choices[0].lead.id).toBe(prior.id);
    expect(choices[0].lead.episode === prior.episode).toBe(episode === 'same episode');
    expect(choices[0].lead.evidence).not.toBe(prior.evidence);
    intervene(choices, { revision: choices[0].revision, action: 'wait', finding: 'Evidence changed', next: 'Reassess' }, commit);
    const reassess = candidates(store, readLeads);
    expect(store.state.messages.filter(m => m.from === 'knowledge')).toHaveLength(0);
    expect(latest(store)[0]).toMatchObject({ pendingAdvice: prior.pendingAdvice, pendingAdviceEvidence: prior.evidence });
    expect(reassess).toHaveLength(1);
    expect(reassess[0].lead.evidence).toBe(choices[0].lead.evidence);
    const fresh = reserve(reassess[0], commit)!;
    expect(fresh).toMatchObject({ pendingAdvice: prior.pendingAdvice, pendingAdviceEvidence: prior.evidence });
    fresh.finding = 'Fresh advice';
    fresh.next = 'Read changed proof';
    await runInvestigation(reassess[0], fresh, () => true, async () => ({ ...answer, finding: fresh.finding, next: fresh.next }));
    expect(store.state.messages.filter(m => m.from === 'knowledge').map(m => m.body)).toEqual([expect.stringContaining('Fresh advice')]);
    expect(latest(store)[0].pendingAdvice).toBeUndefined();
    expect(latest(store)[0].pendingAdviceEvidence).toBeUndefined();
});

test('the resume switch and a repair freeze keep a stopped delivery visible without an action', () => {
    const { store, read, commit, job } = original();
    const { choices } = read();
    const off: Choice[] = [];
    expect(projectInbox(store, [choices[0].lead], off, false).blocked[0].option).toBeUndefined();
    expect(off).toHaveLength(0);
    const now = store.clock.now().toISOString();
    markAwaitingRepair(store.state, store.project.id, { kind: 'delivery', id: job.id }, job.stage, { since: now, progressAt: now });
    expect(read().packet.blocked[0].option).toBeUndefined();
    expect(() => intervene(choices, { action: 'reconcile', revision: choices[0].revision, finding: 'Done', next: 'Verify' }, commit)).toThrow();
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
});

test('an effective Jira ticket repair freeze prevents a wait until the marker is removed', () => {
    const { dir, blocked, commit } = stopped();
    const store = new Store(':memory:', { ...projectById('cec'), repo: dir }, dir);
    onTestFinished(() => store.close());
    store.state.paused = false;
    store.state.coordination = coordination();
    const now = store.clock.now();
    const ticket = { key: 'ABC-10', runId: 'pilot-original', stage: 'qa', pilot: true, activity: 'blocked',
        blocker: 'Read the candidate', commit: '', attempt: 1, results: {}, findings: [], evidence: [],
        stop: { kind: 'unclassified', at: now.toISOString() },
        parked: { marker: 'park-1', reason: 'Read the candidate', stage: 'qa', published: false } };
    store.state.tickets = [ticket as never];
    const work = blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + ticket.key };
    blocked[0].stage = ticket.stage;
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'ticket:' + ticket.runId, source: { kind: 'ticket', id: ticket.runId },
        disposition: 'unresolved', key: ticket.key, nextAction: 'Check the candidate', history: [] } as never];
    const read = () => {
        const choices: Choice[] = [];
        const packet = projectInbox(store, leads(store, blocked, [], () => 'clear'), choices);
        return { choices, packet };
    };
    const { choices } = read();
    expect(choices[0].action).toBe('brief');
    markAwaitingRepair(store.state, store.project.id, work, ticket.stage, { since: now.toISOString(), progressAt: now.toISOString() });
    expect(repairFreeze(store.state, work, now, freezeReads(store, now))).toBeTruthy();
    expect(read().packet.blocked).toMatchObject([{ key: ticket.key, option: undefined }]);
    expect(read().choices).toHaveLength(0);
    expect(() => intervene(choices, { action: 'wait', revision: choices[0].revision, finding: 'Held', next: 'Recheck' }, commit)).toThrow();
    expect(latest(store)).toEqual([]);
    unmark(store.state);
    expect(read().choices[0].revision).toBe(choices[0].revision);
});

test('a wait allows new evidence in the same episode and later reservations preserve the receipt', () => {
    const { store, read, job, commit } = original();
    const { choices } = read(), { lead, revision } = choices[0];
    const receipt = intervene(choices, { action: 'wait', revision, finding: 'Missing evidence', next: 'Check later' }, commit);
    expect(read().choices).toHaveLength(0);
    const fresh: Choice[] = [];
    projectInbox(store, [{ ...lead, evidence: 'd'.repeat(64) }], fresh);
    expect(fresh).toHaveLength(1);
    expect(fresh[0].revision).not.toBe(revision);
    job.detail += ' new stop';
    const next = read().choices[0];
    expect(next.lead.episode).not.toBe(lead.episode);
    reserve({ ...next, read: () => [next.lead] }, commit);
    expect(latest(store)[0].intervention).toMatchObject({ episode: lead.episode, receipt: receipt.receipt });
    expect(reportInvestigations(store)[0].receipt).toBe(receipt.receipt);
    expect(read().packet.following[0].receipt).toBe(receipt.receipt);
});

test('owner completion supplies Harper with each distinct intervention across stops', () => {
    const { store, read, job, commit } = original();
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Check the file', history: [] } as never];
    const first = read().choices;
    const waited = intervene(first, { action: 'wait', revision: first[0].revision, finding: 'Missing evidence', next: 'Check later' }, commit);
    job.detail += ' new stop';
    const second = read().choices;
    expect(second[0].lead.episode).not.toBe(first[0].lead.episode);
    const reconciled = intervene(second, { action: 'reconcile', revision: second[0].revision, finding: 'Completed worker', next: 'Watch review' }, commit);
    expect(reconciled.receipt).not.toBe(waited.receipt);
    expect(latest(store)[0].intervention?.receipt).toBe(reconciled.receipt);
    const receipts = () => store.state.knowledge!.pending.flatMap(batch => batch.opportunities || [])
        .filter(o => o.stage === 'recovery').flatMap(o => o.evidence.map(e => JSON.parse(e.detail)));
    job.status = 'queued';
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('progressing');
    expect(receipts()).toEqual([]);
    job.status = 'completed';
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('verified');
    const expected = ([[first[0], waited], [second[0], reconciled]] as const).map(([{ lead, revision }, result]) => {
        return { episode: lead.episode, ownerOutcome: 'verified', intervention: { ...result, episode: lead.episode, evidence: lead.evidence, revision },
            finding: result.action === 'wait' ? 'Missing evidence' : 'Completed worker' };
    });
    expect(receipts()).toEqual(expected);
    observe(store, latest(store), []);
    expect(receipts()).toEqual(expected);
});

test('a supervision referral records the material for ordinary brief deduplication', () => {
    const { store, read, job, commit } = original();
    store.state.workLog = [];
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Check the file', history: [] } as never];
    const { choices } = read();
    const { receipt } = intervene(choices, { revision: choices[0].revision, action: 'brief', finding: 'Changed', next: 'Verify' }, commit);
    expect(latest(store)[0].referredAdvice).toHaveLength(1);
    expect(store.state.messages.filter(m => m.id === receipt)).toHaveLength(1);
    expect(read().choices).toHaveLength(0);
    const handoff = store.state.messages.find(m => m.id === receipt)!;
    handoff.status = 'answered';
    job.detail += ' new stop';
    store.state.workLog = [{ requestId: handoff.requestId, status: 'running' } as never];
    expect(read().choices).toHaveLength(0);
    store.state.workLog = [];
    const next = read().choices;
    expect(next[0].action).toBe('brief');
    expect(next[0].lead.episode).not.toBe(choices[0].lead.episode);
    expect(() => intervene(next, { revision: next[0].revision, action: 'brief', finding: 'Changed', next: 'Verify' }, commit)).toThrow('This advice already has a receipt');
    expect(store.activeClaims()).toHaveLength(0);
    const second = read().choices;
    const fresh = intervene(second, { revision: second[0].revision, action: 'brief', finding: 'Different evidence', next: 'Verify' }, commit);
    expect(fresh.receipt).not.toBe(receipt);
    expect(latest(store)[0].referredAdvice).toHaveLength(2);
});

test('the project investigation slot suppresses offers only while its own claim is active', () => {
    const { store, read, blocked, commit } = original();
    const initial = read().choices[0];
    const otherProject = stopped('native');
    const otherRead = () => leads(otherProject.store, otherProject.blocked, [], () => 'clear');
    const other = reserve({ store: otherProject.store, lead: otherRead()[0], last: undefined, read: otherRead }, commit)!;
    expect(otherProject.store.activeClaims().map(c => c.id)).toEqual([other.claim]);
    expect(read().choices[0].revision).toBe(initial.revision);
    const otherLead = leads(store, [{
        ...blocked[0], stage: 'conversation:pm',
        work: { projectId: store.project.id, kind: 'conversation', id: store.state.messages[0].id },
    }], [], () => 'clear')[0];
    expect(otherLead.id).not.toBe(initial.lead.id);
    const active = reserve({ store, lead: otherLead, last: undefined, read: () => [otherLead] }, commit)!;
    for (const status of ['running', 'stopping'] as const) {
        store.finishClaim(active.claim, status);
        expect(read().choices).toHaveLength(0);
        expect(read().packet.blocked).toMatchObject([{ id: initial.lead.id, option: undefined }]);
    }
    expect(() => intervene([initial], { revision: initial.revision, action: 'wait', finding: 'Check', next: 'Revisit' }, commit)).toThrow();
    store.finishClaim(active.claim, 'completed');
    expect(read().choices[0].revision).toBe(initial.revision);
    expect(read().choices[0].lead.evidence).toBe(initial.lead.evidence);
});

test.each([
    { name: 'same episode', newStop: false, separate: false, decisionFinding: 'Missing evidence', diagnosis: 'Investigator follow-up' },
    { name: 'later episode', newStop: true, separate: true, decisionFinding: 'Missing evidence', diagnosis: 'Investigator follow-up' },
    { name: 'combined evidence exceeds the catalog limit', newStop: false, separate: true,
        decisionFinding: ' decision end'.padStart(480, 'd'), diagnosis: ' diagnosis end'.padStart(600, 'i') },
    { name: 'serialized evidence includes escapes', newStop: false, separate: true,
        decisionFinding: ' decision end'.padStart(480, 'd'), diagnosis: ' diagnosis end'.padStart(390, '"') },
    { name: 'maximum-length findings', newStop: false, separate: true,
        decisionFinding: ' decision end'.padStart(480, 'd'), diagnosis: ' diagnosis end'.padStart(1200, 'i') },
])('Harper gets the later investigation finding without duplicating the wait receipt ($name)', async ({ newStop, separate, decisionFinding, diagnosis }) => {
    const { store, read, blocked, job, commit } = original();
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Inspect original proof', history: [] } as never];
    const { choices } = read(), originalLead = choices[0].lead;
    const waited = intervene(choices, decision.parse({ revision: choices[0].revision, action: 'wait', finding: decisionFinding, next: 'Check later' }), commit);
    if (newStop) job.detail += ' new stop';
    const readLeads = () => leads(store, blocked, [], () => 'clear');
    const [lead] = readLeads();
    expect(lead.id).toBe(originalLead.id);
    expect(lead.episode === originalLead.episode).toBe(!newStop);
    const candidate = { store, lead, last: latest(store)[0], read: readLeads };
    const entry = reserve(candidate, commit)!;
    await runInvestigation(candidate, entry, () => true, async () => {
        entry.finding = diagnosis;
        return { finding: entry.finding, next: entry.next, briefTeam: false, revisitMinutes: 5, command: '', read: '' };
    });
    expect(latest(store)[0].finding).toBe(diagnosis);
    job.status = 'completed';
    const recovery = () => store.state.knowledge!.pending.flatMap(batch => batch.opportunities || []).filter(o => o.stage === 'recovery');
    const beforeCompletion = latest(store);
    observe(store, beforeCompletion, []);
    const expected = [{ episode: originalLead.episode, ownerOutcome: 'verified',
        intervention: { ...waited, episode: originalLead.episode, evidence: originalLead.evidence, revision: choices[0].revision },
        finding: separate ? decisionFinding : diagnosis + '\nEarlier decision: ' + decisionFinding }];
    const expectedResults = separate ? [...expected, { episode: lead.episode, ownerOutcome: 'verified', finding: diagnosis }] : expected;
    const opportunities = structuredClone(recovery());
    expect(opportunities).toHaveLength(expectedResults.length);
    expect(opportunities.map(o => JSON.parse(o.evidence[0].detail))).toEqual(expectedResults);
    expect(opportunities.map(o => o.summary)).toEqual(expectedResults.map(result => expect.stringContaining(result.finding)));

    const batch = store.state.knowledge!.pending.find(b => b.opportunities?.some(o => o.stage === 'recovery'))!;
    const packet = appendLearningFacts(retrospectiveFacts(store, jobSubject(store, store.state.coordination!.jobs![0]), batch), batch);
    const details = opportunities.map(o => packet.catalog[o.evidence[0].ref].detail);
    expect(details.map(detail => JSON.parse(detail.slice(detail.indexOf('\n') + 1)))).toEqual(expectedResults);
    observe(store, latest(store), []);
    expect(recovery()).toEqual(opportunities);
    observe(store, beforeCompletion, []);
    expect(recovery()).toEqual(opportunities);

    // A later diagnosis on the same stopped work must not emit the original receipt again.
    job.status = 'blocked';
    const revisit = candidates(store, readLeads)[0], fresh = reserve(revisit, commit)!;
    await runInvestigation(revisit, fresh, () => true, async () => {
        fresh.finding = 'Reconsidered diagnosis';
        return { finding: fresh.finding, next: fresh.next, briefTeam: false, revisitMinutes: 5, command: '', read: '' };
    });
    job.status = 'completed';
    observe(store, latest(store), []);
    expect(recovery()).toEqual(opportunities);
});
