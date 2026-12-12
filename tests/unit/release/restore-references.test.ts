import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../server/store/store';
import { initializeStoreSchema } from '../../../server/store/store-schema';
import { restoreReferences } from '../../../server/release/restore-references';
import { workKey, type WorkRef } from '../../../src/contracts/work';
import type { TimePublication } from '../../../src/contracts/timing';
import { recoverySet } from './restore-fixture';

test('claim, admission, outbox, lesson and time gaps are all visible', async () => {
    await recoverySet('parts', store => {
        const state = Object.assign(initialSnapshot(), {
            coordination: { time: { entries: [{ id: 'day', sourceIds: ['missing-run'] }] } },
            outbox: [{ id: 'ticket-job:missing-job', status: 'open' }],
            knowledge: { exposures: [{ selected: [{ scope: 'project', id: 'missing-lesson', revision: 2 }] }] },
            workLog: [{ id: 'run', claimId: 'missing-claim' }],
        });
        store.db.exec("INSERT INTO admissions(kind,ref,at) VALUES ('effect','lost-write','2026-11-11')");
        const gaps: string[] = [];
        restoreReferences(store.db, 'sample', state, gaps);
        for (const id of ['missing-run','missing-claim','missing-lesson','missing-job','lost-write']) expect(gaps.join()).toContain(id);
    });
});

test('a delivery Effect owned by an adoption survives independently of any job', async () => {
    await recoverySet('parts', store => {
        const effect = { id: 'write', work: { kind: 'delivery', id: 'adoption', projectId: 'sample' }, status: 'uncertain' };
        store.db.prepare("INSERT INTO effects VALUES ('write','sample:delivery:adoption','uncertain',?)").run(JSON.stringify(effect));
        const state = Object.assign(initialSnapshot(), { coordination: { adoptions: [{ id: 'adoption' }] } });
        const gaps: string[] = [];
        const before = restoreReferences(store.db, 'sample', state, gaps);
        expect(gaps).toEqual([]);
        state.coordination.adoptions.pop();
        restoreReferences(store.db, 'sample', state, gaps);
        expect(gaps.join()).toContain('delivery owner');
        store.db.exec("DELETE FROM effects WHERE id='write'");
        expect(restoreReferences(store.db, 'sample', state, [])).not.toBe(before);
    });
});

test('maintenance, alert, ticket and inline attestation identities are independent owners', async () => {
    await recoverySet('parts', store => {
        const state = Object.assign(initialSnapshot(), {
            coordination: { alertIssues: [{ id: 'alert' }], jobs: [{ id: 'work', attestedMetadataRecheck: { id: 'inline' } }] },
            tickets: [{ key: 'claim' }], maintenance: { runs: [{ id: 'daily' }] },
        });
        store.db.exec("INSERT INTO admissions(kind,ref,at) VALUES ('request','inline','2026-11-11')");
        for (const id of ['alert', 'claim', 'ticket:claim', 'daily']) {
            const effect = { id, work: { kind: 'delivery', id, projectId: 'sample' }, status: 'verified' };
            store.db.prepare("INSERT INTO effects VALUES (?,?,'verified',?)").run(id, 'sample:delivery:' + id, JSON.stringify(effect));
        }
        const gaps: string[] = [];
        restoreReferences(store.db, 'sample', state, gaps);
        expect(gaps).toEqual([]);
    });
});

function withReferenceStore(run: (db: DatabaseSync) => void) {
    const db = new DatabaseSync(':memory:');
    try { initializeStoreSchema(db); run(db); } finally { db.close(); }
}

function saveEffect(db: DatabaseSync, id: string, work: WorkRef, fields: Record<string, unknown>) {
    db.prepare("INSERT INTO effects VALUES (?,?,'uncertain',?)")
        .run(id, workKey(work), JSON.stringify({ id, work, status: 'uncertain', ...fields }));
}

test('redo Effects belong to the saved adoption and conflicted head', () => withReferenceStore(db => {
    const repository = 'example/synthetic', owner = 'sample';
    const adoptions = [1, 2].map(pr => {
        const id = 'adoption-' + pr, sha = String(pr).repeat(40), effectId = `bot-redo:${owner}:${repository}:${pr}:${sha}`;
        const redo = { pr, sha, effectId, issue: 3, bot: 'dependabot' as const, branch: 'bot/branch', route: 'dependabot-rebase' as const };
        const work = { projectId: owner, kind: 'delivery' as const, id };
        saveEffect(db, effectId, work, {
            operation: 'github-pr-comment', payload: { ...redo, project: owner, repository, adoption: id },
        });
        return { id, pr, issue: redo.issue, redos: [redo] };
    });
    const state = Object.assign(initialSnapshot(), { project: { id: owner, repository }, coordination: { adoptions } });
    const gaps: string[] = [];
    restoreReferences(db, owner, state, gaps);
    expect(gaps).toEqual([]);
    const [first, other] = adoptions.map(adoption => adoption.redos[0]);
    const original = { ...first };
    first.effectId = other.effectId;
    restoreReferences(db, owner, state, gaps);
    expect(gaps).toEqual(['sample: missing or inconsistent adoption effect ' + other.effectId]);
    Object.assign(first, original, { sha: other.sha });
    gaps.length = 0;
    restoreReferences(db, owner, state, gaps);
    expect(gaps).toEqual(['sample: missing or inconsistent adoption effect ' + original.effectId]);
}));

test('Jira Effects bind the ticket and covered revision, with a distinct pre-intent state', () => withReferenceStore(db => {
    const publications = ['GH-1', 'GH-2', 'GH-3', 'GH-4'].map((key, revision) => {
        const id = String(revision), effectId = 'jira-worklog:sample:' + id;
        const covered = [{ id: 'day', revision: revision + 1, seconds: 600 }];
        if (revision < 2) saveEffect(db, effectId, { projectId: 'sample', kind: 'reconciliation', id: 'time:' + key }, {
            operation: 'jira-worklog-add', target: key, expectedState: { covered },
        });
        return { id, key, projectId: 'sample', provider: 'jira', status: revision === 2 ? 'prepared' : 'uncertain', covered,
            effectId: revision === 3 ? undefined : effectId } satisfies Partial<TimePublication>;
    });
    const state = Object.assign(initialSnapshot(), {
        coordination: { time: { entries: [{ id: 'day', sourceIds: [] }], publications } },
    });
    const gaps: string[] = [];
    restoreReferences(db, 'sample', state, gaps);
    expect(gaps).toEqual([]);
    const [first, second, prepared] = publications;
    [first.effectId, second.effectId] = [second.effectId, first.effectId];
    restoreReferences(db, 'sample', state, gaps);
    expect(gaps).toEqual([first, second].map(write => 'sample: missing or inconsistent time effect ' + write.effectId));
    [first.effectId, second.effectId] = [second.effectId, first.effectId];
    first.covered[0].revision++;
    prepared.status = 'uncertain';
    gaps.length = 0;
    restoreReferences(db, 'sample', state, gaps);
    expect(gaps).toEqual([first, prepared].map(write => 'sample: missing or inconsistent time effect ' + write.effectId));
}));

test('served lookup and accepted outcome lesson references survive the restart comparison', () => withReferenceStore(db => {
    const ref = { scope: 'project' as const, id: 'retained', revision: 1 };
    const state = Object.assign(initialSnapshot(), {
        knowledge: {
            lessons: [ref, { ...ref, id: 'another' }],
            lookups: [{ id: 'assignment', records: [{ assignment: 'assignment', outcome: 'served',
                selected: [{ reference: { kind: 'lesson', lesson: { ...ref, id: 'lookup-missing' } } }] }] }],
            outcomes: [{ id: 'accepted', assignmentId: 'assignment', lessons: [{ ...ref, revision: 2 }],
                citations: [{ reference: 'lesson:project:retained:1', reason: 'Used the saved guidance' }] }],
        },
    });
    const gaps: string[] = [];
    restoreReferences(db, 'sample', state, gaps);
    expect(gaps).toEqual([
        'sample: missing or inconsistent lesson citation lookup-missing',
        'sample: missing or inconsistent lesson citation retained',
    ]);
    const [lookup] = state.knowledge.lookups, [outcome] = state.knowledge.outcomes;
    lookup.records[0].selected[0].reference.lesson = ref;
    outcome.lessons[0] = ref;
    const valid: string[] = [];
    const before = restoreReferences(db, 'sample', state, valid);
    expect(valid).toEqual([]);
    outcome.citations[0].reference = 'lesson:project:another:1';
    expect(restoreReferences(db, 'sample', state, [])).not.toBe(before);
    outcome.citations.pop();
    const history = { id: outcome.id, assignmentId: outcome.assignmentId, lessons: outcome.lessons };
    Object.assign(state.knowledge, { outcomes: [history] });
    expect(restoreReferences(db, 'sample', state, valid)).not.toBe(before);
    expect(valid).toEqual([]);
}));

test('open Slack outbox items resolve to their ordinary message or notice-backed request', () => withReferenceStore(db => {
    const state = Object.assign(initialSnapshot(), {
        outbox: ['message:notice:uncertain', 'merge-notice:notice:blocked', 'message:ordinary',
            'merge-notice:missing', 'message:missing', 'message:notice:blocked', 'message:lost-notice']
            .map(id => ({ id, status: 'open' as const })),
        messages: [{ id: 'ordinary' }],
        coordination: { notices: { entries: [{ id: 'notice:uncertain' }, { id: 'notice:blocked' }] } },
        slackDeliveries: [
            { id: 'uncertain', requestId: 'notice:uncertain', status: 'uncertain' },
            { id: 'unbound', requestId: 'lost-notice', status: 'uncertain' },
        ],
    });
    const gaps: string[] = [];
    restoreReferences(db, 'sample', state, gaps);
    expect(gaps).toEqual(['merge-notice:missing', 'message:missing', 'message:notice:blocked', 'message:lost-notice']
        .map(id => 'sample: missing or inconsistent outbox source ' + id));
}));
