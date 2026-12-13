import { expect, test } from 'vitest';
import { authorizeRepair as decide, type RepairAdmission } from '../../../server/overlord/authorize-repair';
import { admission, fixing, proof } from './repair-fixture';

function confirm(a: RepairAdmission, operation: string) {
    const action = decide(a);
    expect(action.step).toBe(operation);
    if (!('intent' in action)) throw Error('no intent');
    a.verified = new Map(a.verified).set(action.step, action.intent);
}

test('check all ownership and App gates before a new issue and keep its intent stable', () => {
    const a = admission();
    const next = decide(a);
    expect(next.step).toBe('issue');
    expect(decide(structuredClone(a))).toEqual(next);
    expect(decide({ ...a, verified: new Map([['issue', 'retained']]) }).step).toBe('wait');
    for (const change of [{ fresh: false }, { owns: false }, { held: true }, { paused: true }, { revision: 0 },
        { publication: new Set<never>() }]) expect(decide({ ...a, ...change }).step).toBe('wait');
    for (const change of [{ competingOwner: 'Claude' }, { complete: false }, { repository: 'elsewhere' }])
        expect(decide({ ...a, search: { ...a.search, ...change } }).step).toBe('wait');
    expect(decide({ ...a, availableLabels: new Set(['bug']) }).step).toBe('operator');
    expect(decide({ ...a, paused: true, unsettled: true }).step).toBe('read-back');
    a.search.issue = { number: 38, labels: a.issueLabels };
    expect(decide(a)).toMatchObject({ step: 'start', event: { issue: 38, expectedRevision: a.revision } });
});

test.each(['issue', 'push', 'draft', 'ready', 'merge'] as const)('missing %s blocks every new repair step but not read-back', missing => {
    const a = admission(), publication = new Set(a.publication);
    publication.delete(missing);
    const held = { step: 'wait', reason: 'App route unavailable' };
    expect(decide({ ...a, publication })).toEqual(held);
    a.search.issue = { number: 38, labels: a.issueLabels };
    expect(decide({ ...a, publication })).toEqual(held);
    expect(decide({ ...fixing(), publication })).toEqual(held);
    expect(decide({ ...readyRepair(), publication })).toEqual(held);
    expect(decide({ ...a, publication, unsettled: true })).toEqual({ step: 'read-back' });
});

test('lost receipts and competing heads never start another publication', () => {
    const a = fixing(), { candidate, review, head, branch } = proof(a);
    expect(decide(a)).toMatchObject({ step: 'reproduce', branch });
    a.candidate = candidate;
    expect(decide(a).step).toBe('wait');
    a.review = review;
    confirm(a, 'push');
    a.search.branch = { name: branch, head };
    expect(decide({ ...a, verified: new Map() }).step).toBe('wait');
    expect(decide(a).step).toBe('draft');
    expect(decide({ ...a, unsettled: true }).step).toBe('read-back');
    a.search.branch.head = a.source;
    expect(decide(a).step).toBe('wait');
    a.search.branch.head = head;
    a.candidate.green.testDigest = '0'.repeat(64);
    expect(decide(a).step).toBe('operator');
});

function readyRepair() {
    const a = fixing(), { candidate, review, base, head, branch, tree } = proof(a);
    Object.assign(a, { candidate, review });
    confirm(a, 'push');
    a.search.branch = { name: branch, head };
    confirm(a, 'draft');
    a.search.pull = { number: 59, branch, head, state: 'draft', base: 'main' };
    confirm(a, 'ready');
    a.search.pull.state = 'ready';
    a.checks = { pr: 59, head, base, tree, green: true, mergeable: true };
    return a;
}

test('the approved tree must pass CI and the actual merge must cover each original stop', () => {
    const a = readyRepair(), checks = a.checks!;
    const { pr, head, base, tree } = checks;
    for (const change of [{ green: false }, { head: tree }, { base: head }, { tree: head }, { mergeable: false }])
        expect(decide({ ...a, checks: { ...checks, ...change } }).step).toBe('wait');
    expect(decide({ ...a, search: { ...a.search, main: tree } })).toEqual({ step: 'wait', reason: 'main changed' });
    confirm(a, 'merge');
    const commit = 'd'.repeat(40);
    a.search.pull!.state = 'merged';
    a.search.main = commit;
    a.search.branch = null;
    expect(decide(a).step).toBe('wait');
    a.merge = { pr, head, base, tree, commit, onMain: true };
    expect(decide(a).step).toBe('operator');
    a.bindings = a.incident.repair!.subjects.map(s => ({ ...s, disposition: 'no-route', reason: 'Read only' }));
    const next = decide(a);
    expect(next).toMatchObject({ step: 'bind', event: { reference: commit, bindings: a.bindings } });
    expect(decide(structuredClone(a))).toEqual(next);
    a.search.main = 'e'.repeat(40);
    expect(decide(a)).toEqual(next);
    expect(decide({ ...a, merge: { ...a.merge, onMain: false } })).toEqual({ step: 'wait', reason: 'confirm original merge' });
    if (next.step !== 'bind') throw Error('missing fix');
    a.incident.fixes = [{ event: next.event.eventId, commit, onMain: true, bindings: a.bindings, pullRequest: null, boundAt: a.now.toISOString() }];
    a.incident.state = 'shipped';
    expect(decide(a)).toEqual({ step: 'observe', merge: commit });
    a.incident.state = 'recurred';
    expect(decide(a).step).toBe('operator');
});

test('a ledger binding still in fixing waits for reconciliation after the revision advances', () => {
    const a = readyRepair(), { pr, head, base, tree } = a.checks!;
    confirm(a, 'merge');
    const commit = 'd'.repeat(40);
    a.search.pull!.state = 'merged';
    a.search.main = commit;
    a.merge = { pr, head, base, tree, commit, onMain: true };
    a.bindings = a.incident.repair!.subjects.map(s => ({ ...s, disposition: 'no-route', reason: 'Read only' }));
    const next = decide(a);
    if (next.step !== 'bind') throw Error('missing fix');
    a.incident.fixes = [{ event: next.event.eventId, commit, onMain: false, bindings: a.bindings, pullRequest: null, boundAt: a.now.toISOString() }];
    a.incident.revision = ++a.revision;
    expect(a.incident.state).toBe('fixing');
    expect(decide(a)).toEqual({ step: 'wait', reason: 'reconcile recorded fix binding' });
});
