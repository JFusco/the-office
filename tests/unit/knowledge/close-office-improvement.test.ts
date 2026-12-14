import { expect, onTestFinished, test } from 'vitest';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { commandRoute } from '../../../server/office/http/commands';
import { closeOfficeImprovement } from '../../../server/knowledge/close-office-improvement';
import { proposeImprovements } from '../../../server/knowledge/propose-improvements';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { teamFor } from '../../../server/initiative/records';
import { trial } from '../../../server/initiative/trial';
import { compareCall, fakeGitHub, historyCall, pull, pullCall, SHA } from '../incidents/github-fake';
import { job, knowledgeStore, maintenanceRun } from './knowledge-fixture';

function fixture(kind: 'job' | 'maintenance' = 'job') {
    const { store, close } = knowledgeStore();
    onTestFinished(close);
    const id = crypto.randomUUID(), completion = kind === 'job' ? SHA('c') : crypto.randomUUID();
    const { coordination, knowledge } = store.state;
    const repository = store.project.repository;
    if (kind === 'job') coordination!.jobs!.push(job({ id, status: 'completed', stage: 'closeout', pr: 8,
        prUrl: 'https://github.com/' + repository + '/pull/8', mergeCommit: completion }));
    else {
        const run = maintenanceRun({ id, status: 'reconciled', checkpointId: completion });
        store.state.maintenance = { runs: [run], ledger: '', lastDaily: '', lastWeekly: '' };
        coordination!.checkpoints.push({ id: completion, runId: id, status: 'completed', date: '2026-11-06',
            dueAt: '', requestedAt: '', startedAt: '', endedAt: '', detail: 'Verified completion' });
    }
    proposeImprovements(store, { kind, id }, [{ destination: 'office', cause: 'Stale result', change: 'Check the result',
        regression: 'A stale observation', acceptance: ['Read back the result'], evidenceIds: ['one'] }],
        { one: { kind: 'learning', ref: kind + ':' + id, url: '', detail: 'Source observation' } });
    const item = knowledge!.improvements![0];
    reconcileBlockerFollowups(store);
    const followup = knowledge!.followups!.find(f => f.improvementId === item.id)!;
    for (const message of store.state.messages) message.status = 'answered';
    store.save();
    const input = { id: item.id, repository, incident: kind + ':' + id, completion, digest: item.digest,
        pullRequest: 3, commit: SHA('a'), reason: 'Verified by the stale observation regression check.' };
    const release = { status: 'verified' as const, commit: SHA('b'), operation: 'active', hash: 'hash', activatedAt: '', manifestDigest: 'manifest' };
    const answers = { [pullCall(3)]: pull(3, { state: 'MERGED', mergeCommit: { oid: input.commit } }),
        [compareCall(input.commit)]: { status: 'ahead' }, [historyCall(input.commit, release.commit)]: { status: 'ahead' } };
    return { store, input, item, followup, release, answers, ...fakeGitHub(answers) };
}

test.each(['maintenance', 'job'] as const)('records coverage once for completed %s and confirms only its follow-up', async kind => {
    const { store, input, item, followup, release, execute, calls } = fixture(kind);
    const original = structuredClone(item), first = structuredClone(followup.history[0]);
    const before = structuredClone([store.state.maintenance, store.state.coordination, store.state.knowledge!.pending]);
    const reasons = () => trial(store, teamFor(store)).reasons;
    const hold = 'Resolve outstanding publication or authority questions.';
    const other = reasons().filter(r => r !== hold);
    expect(reasons()).toContain(hold);
    await closeOfficeImprovement(store, input, execute, () => release);
    reconcileBlockerFollowups(store);
    reconcileBlockerFollowups(store);
    expect(item).toMatchObject({ ...original, status: 'closed', detail: expect.stringContaining(input.reason),
        officeResolution: { release: release.commit, commit: input.commit, previousDetail: original.detail } });
    expect(followup.history).toEqual([first, expect.objectContaining({ disposition: 'confirmed', ownerStatus: 'resolved' })]);
    expect([store.state.maintenance, store.state.coordination, store.state.knowledge!.pending]).toEqual(before);
    const saved = JSON.parse(savedText(readSaved(store.db))!);
    expect(saved.knowledge.improvements[0].officeResolution).toMatchObject({ ...item.officeResolution, fixRepository: 'JFusco/the-office' });
    expect(reasons()).toEqual(other);
    await expect(closeOfficeImprovement(store, input, execute, () => release)).rejects.toThrow('unchanged Office');
    expect(calls).toHaveLength(3);
    expect(store.db.prepare('SELECT count(*) AS n FROM effects').get()).toEqual({ n: 0 });
});

test('refuses incomplete reconciliation, stale proof, wrong project and saved publication attempts before reading GitHub', async () => {
    const { store, input, item, execute, release, calls } = fixture('maintenance');
    const close = (patch = {}) => closeOfficeImprovement(store, { ...input, ...patch }, execute, () => release);
    await expect(close({ repository: 'another/repo' })).rejects.toThrow('unchanged Office');
    await expect(close({ completion: 'different' })).rejects.toThrow('Original work');
    await expect(close({ digest: 'a'.repeat(64) })).rejects.toThrow('unchanged Office');
    const checkpoint = store.state.coordination!.checkpoints[0];
    checkpoint.status = 'blocked';
    await expect(close()).rejects.toThrow('Original work');
    checkpoint.status = 'completed';
    item.effectIds.push('prior');
    await expect(close()).rejects.toThrow('Original work');
    item.effectIds = [];
    store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('write', store.project.id + ':issue:' + item.id, 'uncertain', '{}');
    await expect(close()).rejects.toThrow('Original work');
    expect(calls).toEqual([]);
    expect(item.status).toBe('needs-input');
});

test('an unshipped fix or changing release cannot clear the hold', async () => {
    const { store, input, item, answers, execute, release } = fixture();
    await expect(closeOfficeImprovement(store, input, execute, () => null)).rejects.toThrow('verified release');
    await expect(closeOfficeImprovement(store, { ...input, commit: SHA('b') }, execute, () => release)).rejects.toThrow('merge commit');
    answers[historyCall(input.commit, release.commit)] = { status: 'diverged' };
    await expect(closeOfficeImprovement(store, input, execute, () => release)).rejects.toThrow('merge commit');
    answers[historyCall(input.commit, release.commit)] = { status: 'ahead' };
    let checks = 0;
    await expect(closeOfficeImprovement(store, input, execute, () => checks++ ? null : release)).rejects.toThrow('Serving release');
    expect(item.status).toBe('needs-input');
});

test('late evidence or a pending write during the provider read prevents closure', async () => {
    const { store, input, item, execute, release } = fixture();
    const run = () => closeOfficeImprovement(store, input, execute, () => release);
    const changed = run();
    item.evidence[0].detail = 'Updated after review';
    await expect(changed).rejects.toThrow('unchanged Office');
    item.evidence[0].detail = 'Source observation';
    const writing = run();
    store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('pending', store.project.id + ':delivery:' + input.incident.split(':')[1], 'dispatching', '{}');
    await expect(writing).rejects.toThrow('Original work');
    expect(item.status).toBe('needs-input');
    expect(item.officeResolution).toBeUndefined();
});

test('closing one record leaves another publication hold and its trial gate intact', async () => {
    const { store, input, execute, release } = fixture();
    const items = store.state.knowledge!.improvements!;
    const other = { ...structuredClone(items[0]), id: crypto.randomUUID(), status: 'uncertain' as const, effectIds: ['unconfirmed'] };
    items.push(structuredClone(other));
    await closeOfficeImprovement(store, input, execute, () => release);
    reconcileBlockerFollowups(store);
    expect(items[1]).toEqual(other);
    expect(trial(store, teamFor(store)).reasons).toContain('Resolve outstanding publication or authority questions.');
    expect(store.state.knowledge!.followups!.find(f => f.improvementId === other.id)?.disposition).toBe('needs-input');
});

test.each(['same job, new evidence', 'another job'])('repeat observations respect the original closure and flag %s', async variant => {
    const { store, input, execute, release, item, followup } = fixture();
    await closeOfficeImprovement(store, input, execute, () => release);
    reconcileBlockerFollowups(store);
    const saved = structuredClone(item);
    const original = input.incident.split(':')[1];
    const repeat = (id: string, detail: string) => proposeImprovements(store, { kind: 'job', id },
        [{ ...item, destination: 'office', evidenceIds: ['proof'] }], { proof: { ...item.evidence[0], detail } });
    repeat(original, item.evidence[0].detail);
    const items = store.state.knowledge!.improvements!;
    expect(items).toHaveLength(1);
    const id = variant === 'another job' ? crypto.randomUUID() : original;
    if (id !== original) store.state.coordination!.jobs!.push(job({ id, key: 'GH-13' }));
    const detail = id === original ? 'New observation' : item.evidence[0].detail;
    repeat(id, detail);
    repeat(id, detail);
    reconcileBlockerFollowups(store);
    expect(items).toHaveLength(2);
    expect(item).toEqual(saved);
    expect(followup.disposition).toBe('confirmed');
    expect(items[1]).toMatchObject({ status: 'needs-input', incidents: ['job:' + id] });
    expect(store.state.knowledge!.followups!.find(f => f.improvementId === items[1].id)?.disposition).toBe('needs-input');
    expect(trial(store, teamFor(store)).reasons).toContain('Resolve outstanding publication or authority questions.');
});

test('cannot close a job with an altered PR link, a wrong merge or an unfinished handoff', async () => {
    const { store, input, execute, release, calls } = fixture();
    const delivery = store.state.coordination!.jobs![0];
    const check = () => closeOfficeImprovement(store, input, execute, () => release);
    const url = delivery.prUrl;
    delivery.prUrl = 'https://github.com/other/project/pull/8';
    await expect(check()).rejects.toThrow('Original work');
    delivery.prUrl = url;
    delivery.mergeCommit = SHA('d');
    await expect(check()).rejects.toThrow('Original work');
    delivery.mergeCommit = input.completion;
    store.state.messages[0].status = 'queued';
    await expect(check()).rejects.toThrow('active diagnosis');
    expect(calls).toEqual([]);
});

test('the operator command requires explicit project scope and an open fence', async () => {
    const { store, input } = fixture();
    const call = (query: string) => {
        const url = new URL('http://localhost/api/commands' + query);
        const request = new Request(url, { method: 'POST', body: JSON.stringify({ action: 'close-office-improvement', resolution: input }) });
        return commandRoute(request, url, { store, offices: { fenced: () => true } } as never);
    };
    expect((await call(''))?.status).toBe(400);
    await expect(call('?project=' + store.project.id)).rejects.toThrow('verified release');
});
