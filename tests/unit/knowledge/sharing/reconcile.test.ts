import { expect, test, vi } from 'vitest';
import { GitHubMonitor } from '../../../../server/github/github';
import { digest } from '../../../../server/store/readback-evidence';
import { committedProofs } from '../../../../server/knowledge/sharing/committed-proof';
import { reconcileMethods } from '../../../../server/knowledge/sharing/reconcile';
import { wikiRepair } from '../../../../server/knowledge/sharing/methods';
import { decideOfficeProposal, mirrorOfficeKnowledge, proposeOfficeLessons, retireOfficeLesson, synchronizeMethods } from '../../../../server/knowledge/office-lessons';
import { recordObservedAction } from '../../../../server/knowledge/outcomes/observed';
import { retireLesson } from '../../../../server/knowledge/lesson-commands';
import { selectLessons } from '../../../../server/knowledge/lesson-selection';
import { storeKnowledgeSnapshot } from '../../../../server/knowledge/knowledge-snapshot';
import { officeSearch } from '../../../../server/knowledge/retrieval';
import { assertBriefingScope } from '../../../../server/knowledge/task-briefing';
import type { KnowledgeContext } from '../../../../server/knowledge/context';
import { noOpenPRs } from '../../github/support/pull-fixtures';
import { control, repair } from './fixture';
import { learningLesson } from '../knowledge-fixture';

test('restart between commits and after a mirror failure promotes once and retains the original approvals', async () => {
    const a = repair(41), b = repair(42, { template: 1 }), c = repair(43), office = control();
    const projects = [a.store, b.store, c.store];
    const prior = Array.from({ length: 31 }, (_, i) => learningLesson('original-' + i, {
        scope: 'office', originProjectId: a.store.project.id, sourceRetrospectiveId: 'private-retro',
        evidence: [{ kind: 'learning', ref: 'private-reference', url: '', detail: 'Evidence from original author' }],
    }));
    office.updateKnowledge(k => k.lessons.push(...prior));
    await a.observe();
    synchronizeMethods(office, projects);
    expect(office.knowledge().lessons).toEqual(prior);
    await b.observe();
    const fail = vi.spyOn(office, 'updateKnowledge').mockImplementationOnce(() => { throw Error('control unavailable'); });
    expect(() => synchronizeMethods(office, projects)).toThrow('control unavailable');
    fail.mockRestore();
    expect(office.knowledge().lessons).toHaveLength(31);
    expect(committedProofs(b.store, wikiRepair)).toHaveLength(1);
    expect(reconcileMethods(office, projects)).toBe(true);
    expect(c.local.officeLessons).toHaveLength(31);
    const save = vi.spyOn(c.store, 'save').mockImplementationOnce(() => { throw Error('mirror unavailable'); });
    expect(() => synchronizeMethods(office, projects)).toThrow('mirror unavailable');
    synchronizeMethods(office, projects);
    expect(save).toHaveBeenCalledTimes(2);
    save.mockRestore();
    synchronizeMethods(office, projects);
    expect(office.knowledge().lessons.slice(0, 31)).toEqual(prior);
    expect(office.knowledge().lessons).toHaveLength(32);
    expect(c.local.officeLessons).toHaveLength(32);
    const shared = c.local.officeLessons!.at(-1)!;
    expect(shared.automatic?.proofs).toHaveLength(2);
    expect(shared).not.toHaveProperty('checkedProject');
    expect(office.knowledge().lessons.at(-1)).not.toHaveProperty('checkedProject');
    expect(shared.evidence).toEqual([]);
    expect(a.local.officeLessons![0].evidence).toEqual(prior[0].evidence);
    expect(a.local.officeLessons).toHaveLength(31);
    const foreign = JSON.stringify(c.local.officeLessons);
    for (const privateValue of ['private-reference', 'private-retro', 'private input', a.record.id, b.record.id,
        a.store.project.repository, b.store.project.repository,
        a.run.url, b.run.url, a.merge.head, b.merge.head]) expect(foreign).not.toContain(privateValue);
    expect(a.local.observedActions).toHaveLength(1);
    expect(b.local.observedActions).toHaveLength(1);
});

test('a last-minute retirement is checked again under the control lock', async () => {
    const a = repair(44), b = repair(45), office = control();
    await a.observe();
    await b.observe();
    const update = office.updateKnowledge.bind(office);
    vi.spyOn(office, 'updateKnowledge').mockImplementationOnce(change => {
        a.local.lessons[0].status = 'retired';
        a.store.save();
        return update(change);
    });
    expect(reconcileMethods(office, [a.store, b.store])).toBe(false);
    expect(office.knowledge().lessons).toEqual([]);
});

test('a proved shared contradiction stops both workflow variants and a correction requires fresh independent checks', async () => {
    const a = repair(51), b = repair(52, { template: 1 }), broken = repair(53, { template: 1, fault: 'shared' });
    const other = repair(54), office = control(), stores = [a.store, b.store, broken.store, other.store];
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    expect(office.knowledge().lessons).toHaveLength(1);
    await broken.observe();
    synchronizeMethods(office, stores);
    expect(office.knowledge().lessons[0]).toMatchObject({ status: 'retired', automatic: { suspended: 'invalid-check' } });
    expect(other.local.officeLessons).toEqual([]);
    expect(a.local.suspendedMethods).toContain(wikiRepair.registered.family + '@1');
    const corrected = { ...wikiRepair, registered: { ...wikiRepair.registered, version: '2' }, check: 'Use the corrected signed check.' };
    const fresh = (f: typeof a) => {
        const row = f.local.observedActions![0];
        const proof = row.corroboration!, workflow = proof.workflow + 2000;
        const corroboration = { ...proof, ...corrected.registered, workflow };
        const inputSha256 = digest([workflow, proof.head]);
        f.store.transaction(() => recordObservedAction(f.store, corrected, {
            subject: row.subject, eventId: row.eventId + '-new', assignmentId: row.assignmentId + '-new',
            inputSha256,
            resultSha256: row.resultSha256, result: 'confirmed', reason: 'Corrected verification', corroboration,
        }));
    };
    fresh(a);
    expect(reconcileMethods(office, stores, [corrected])).toBe(false);
    fresh(b);
    expect(reconcileMethods(office, stores, [corrected])).toBe(true);
    expect(office.knowledge().lessons.filter(item => item.status === 'active')).toMatchObject([{ check: corrected.check }]);
    retireOfficeLesson(office, office.knowledge().lessons[0].id);
    expect(office.knowledge().lessons[0].retiredBy).toBe('human');
    expect(office.knowledge().lessons.filter(item => item.status === 'active')).toEqual([]);
    expect(reconcileMethods(office, stores, [corrected])).toBe(false);
});

test.each(['control failure', 'transaction deferral'])('a committed shared contradiction takes effect during %s', async interruption => {
    const a = repair(55), b = repair(56), broken = repair(57, { fault: 'shared' }), recipient = repair(58);
    const equivalent = repair(59), office = control(), stores = [a.store, b.store, broken.store, recipient.store, equivalent.store];
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    const { when, statement, check, stage } = wikiRepair;
    const original = learningLesson('ordinary', { when, statement, check, stages: ['any'],
        evidence: [{ kind: 'learning', ref: 'manual', url: 'https://example.com/prior', detail: 'Original approval' }] });
    equivalent.local.lessons.push(original);
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    const shared = selectLessons(recipient.store, { stage }), local = selectLessons(equivalent.store, { stage });
    expect(shared.selected).toMatchObject([{ scope: 'office' }]);
    expect(local.selected).toMatchObject([{ id: original.id, revision: original.revision }]);
    await broken.observe();
    const observations = structuredClone(broken.local.observedActions);
    const update = vi.spyOn(office, 'updateKnowledge');
    if (interruption === 'control failure') {
        update.mockImplementationOnce(() => { throw Error('control unavailable'); });
        expect(() => synchronizeMethods(office, stores)).toThrow('control unavailable');
    } else {
        recipient.store.db.exec('BEGIN');
        try { expect(synchronizeMethods(office, stores)).toBe(false); }
        finally { recipient.store.db.exec('ROLLBACK'); }
        expect(update).not.toHaveBeenCalled();
    }
    expect(office.knowledge().lessons[0].status).toBe('active');
    for (const [entry, briefing] of [[recipient, shared], [equivalent, local]] as const) {
        expect(selectLessons(entry.store, { stage }).selected).toEqual([]);
        expect(() => assertBriefingScope(context, entry.store.project.id, briefing, stage)).toThrow();
        expect(officeSearch(context, entry.store.project.id, 'derived', 5, stage)).toEqual([]);
    }
    const unaffected = 'github-repair', project = equivalent.store.project.id;
    expect(selectLessons(equivalent.store, { stage: unaffected }).selected).toEqual(local.selected);
    expect(officeSearch(context, project, 'derived', 5, unaffected)).toMatchObject([{ citation: original.evidence[0].url }]);
    expect(() => assertBriefingScope(context, project, local, unaffected)).not.toThrow();
    // Refreshing ordinary Office approvals while control is stale must not lift the withdrawal.
    mirrorOfficeKnowledge(office, stores);
    expect(selectLessons(equivalent.store, { stage }).selected).toEqual([]);
    expect(selectLessons(recipient.store, { stage }).selected).toEqual([]);

    retireLesson(broken.store, broken.local.lessons[0].id);
    retireLesson(a.store, a.local.lessons[0].id);
    expect(committedProofs(a.store, wikiRepair)).toEqual([]);
    synchronizeMethods(office, stores);
    synchronizeMethods(office, stores);
    expect(update).toHaveBeenCalledTimes(interruption === 'control failure' ? 2 : 1);
    expect(office.knowledge().lessons[0]).toMatchObject({ status: 'retired', automatic: { suspended: 'invalid-check' } });
    expect(broken.local.lessons[0]).toMatchObject({ status: 'retired', retiredBy: 'human' });
    expect(broken.local.observedActions).toEqual(observations);
    for (const store of stores) {
        expect(store.state.knowledge!.suspendedMethods).toContain(wikiRepair.registered.family + '@1');
        expect(selectLessons(store, { stage: wikiRepair.stage }).selected).toEqual([]);
    }
});

test('operator retirement persists across later evidence and revised methods', async () => {
    const a = repair(61), b = repair(62), c = repair(63), office = control(), stores = [a.store, b.store, c.store];
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    retireOfficeLesson(office, office.knowledge().lessons[0].id);
    await c.observe();
    synchronizeMethods(office, stores);
    mirrorOfficeKnowledge(office, stores);
    expect(office.knowledge().lessons).toMatchObject([{ status: 'retired', retiredBy: 'human' }]);
    expect(c.local.suspendedMethods).toEqual([wikiRepair.registered.family]);
    expect(c.local.officeLessons).toEqual([]);
});

test('retiring the automatic family keeps separately approved project guidance available', async () => {
    const a = repair(64), b = repair(65), c = repair(66), office = control(), stores = [a.store, b.store, c.store];
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    expect(c.local.officeLessons).toHaveLength(1);
    const { when, statement, check, stage } = wikiRepair;
    const approval = learningLesson('approval', { when, statement, check, stages: ['repair'] });
    c.local.lessons.push(approval);
    retireOfficeLesson(office, office.knowledge().lessons[0].id);
    mirrorOfficeKnowledge(office, stores);
    expect(c.local.officeLessons).toEqual([]);
    expect(selectLessons(c.store, { stage }).selected).toEqual([{ id: approval.id, revision: approval.revision, scope: 'project' }]);
});

test.each(['before', 'after'])('an ordinary Office approval accepted %s reconciliation takes precedence in delivery', async timing => {
    const a = repair(67), b = repair(68), c = repair(69), office = control(), stores = [a.store, b.store, c.store];
    const project = a.store.project.id, { when, statement, check, stage } = wikiRepair;
    const proof = { kind: 'learning' as const, ref: 'approval-evidence', url: 'https://example.com/approval', detail: 'Approved evidence' };
    const [id] = proposeOfficeLessons(office, project, 'retrospective', [
        { kind: 'process', when, statement, check, stages: ['repair'], detail: '', evidence: [proof] },
    ]);
    if (timing === 'before') decideOfficeProposal(office, id, true);
    await a.observe();
    await b.observe();
    synchronizeMethods(office, stores);
    if (timing === 'after') {
        expect(c.local.officeLessons).toMatchObject([{ automatic: {} }]);
        decideOfficeProposal(office, id, true);
        mirrorOfficeKnowledge(office, stores);
    }
    const ref = { id, revision: 1, scope: 'office' };
    const context = { stores: new Map(stores.map(store => [store.project.id, store])) } as KnowledgeContext;
    expect(selectLessons(a.store, { stage }).selected).toEqual([ref]);
    expect(officeSearch(context, project, 'derived', 5, stage)).toMatchObject([{ reference: { lesson: ref }, citation: proof.url }]);
    expect(selectLessons(c.store, { stage }).selected).toEqual([ref]);
    expect(officeSearch(context, c.store.project.id, 'derived', 5, stage)).toMatchObject([{ reference: { lesson: ref }, citation: '' }]);
    expect(c.local.officeLessons?.map(item => item.id)).toEqual([id]);
    expect(office.knowledge().lessons.find(item => item.id === id)?.evidence[0]).toEqual(proof);
    expect(committedProofs(a.store, wikiRepair)).toHaveLength(1);
});

test.each(['queued', 'failed', 'superseded run'])('a %s successor cannot promote the first project’s old success', async mode => {
    const a = repair(71), b = repair(72), office = control();
    await a.observe();
    const history = structuredClone(a.local.observedActions);
    const successor = { ...a.run, attempt: 2, status: 'queued', conclusion: '' };
    if (mode === 'failed') Object.assign(successor, { status: 'completed', conclusion: 'failure' });
    if (mode === 'superseded run') Object.assign(successor, { id: a.run.id + 100, attempt: 1 });
    const runs = a.store.state.github!.runs;
    runs.push(successor);
    if (mode === 'failed') {
        a.store.save();
        runs.pop(); // A stale in-memory snapshot cannot restore a success the durable read has overtaken.
    }
    await b.observe();
    expect(reconcileMethods(office, [a.store, b.store])).toBe(false);
    expect(office.knowledge().lessons).toEqual([]);
    expect(office.knowledge().suspendedMethods ?? []).toEqual([]);
    expect(a.local.observedActions).toEqual(history);
    expect(committedProofs(a.store, wikiRepair)).toEqual([]);
});

test('the control transaction rechecks a late provider attempt before sharing', async () => {
    const a = repair(73), b = repair(74), office = control();
    await a.observe();
    await b.observe();
    const update = office.updateKnowledge.bind(office);
    vi.spyOn(office, 'updateKnowledge').mockImplementationOnce(change => {
        a.store.state.github!.runs = [{ ...a.run, attempt: 2, status: 'completed', conclusion: 'failure' }];
        return update(change);
    });
    expect(reconcileMethods(office, [a.store, b.store])).toBe(false);
    expect(office.updateKnowledge).toHaveBeenCalledTimes(1);
    expect(office.knowledge().lessons).toEqual([]);
});

test('a provider successor permanently revokes a positive proof after the run inventory rolls over', async () => {
    const a = repair(77), b = repair(78), office = control();
    await a.observe();
    const history = structuredClone(a.local.observedActions);
    expect(committedProofs(a.store, wikiRepair)).toHaveLength(1);
    const { id, workflowId, head } = a.run;
    let run = { id, workflow_id: workflowId, head_sha: head, run_attempt: 2, status: 'completed', conclusion: 'failure' };
    const monitor = new GitHubMonitor(a.store, async (_program, args) => {
        if (args[1] === 'graphql') return noOpenPRs(a.store.project.repository);
        if (args[1].endsWith('/actions/runs?per_page=100')) return JSON.stringify({ workflow_runs: [run] });
        if (args[1].endsWith('/issues?state=open&per_page=100')) return '[[]]';
        throw Error('Unexpected provider request');
    });
    vi.spyOn(monitor, 'board').mockResolvedValue(undefined);
    await monitor.poll();
    expect(a.store.state.github!.runs).toMatchObject([{ id, attempt: 2, conclusion: 'failure' }]);
    expect(committedProofs(a.store, wikiRepair)).toEqual([]);
    run = { ...run, id: id + 100, head_sha: b.run.head, run_attempt: 1, conclusion: 'success' };
    await monitor.poll();
    expect(a.store.state.github!.runs).toMatchObject([{ id: run.id, head: b.run.head }]);
    expect(a.local.supersededProofs).toEqual([history![0].id]);
    expect(a.local.observedActions).toEqual(history);
    expect(storeKnowledgeSnapshot(a.store.project.id, a.store)).not.toHaveProperty('supersededProofs');
    delete a.local.supersededProofs; // The committed decision suffices even if memory has an older view.
    await b.observe();
    expect(committedProofs(a.store, wikiRepair)).toEqual([]);
    expect(reconcileMethods(office, [a.store, b.store])).toBe(false);
    expect(office.knowledge().lessons).toEqual([]);
});
