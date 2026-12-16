import { expect, test } from 'vitest';
import type { ITState } from '../../../../src/shared';
import { leads, sourceFacts } from '../../../../server/overlord/investigation/sources';
import { coordination } from '../../../../server/scheduling/coordination';
import { stopped } from '../recovery-fixture';

test('unclassified stops, mixed incident-only leads and unavailable ownership all reach the same investigator', () => {
    const { store, blocked, incident } = stopped();
    incident.subjects.push({ ...incident.subjects[0], id: 'novel', kind: 'unknown' },
        { ...incident.subjects[0], projectId: 'other' });
    incident.research.eligible = false;
    const active = leads(store, blocked, [incident], () => 'unknown');
    expect(active.map(l => l.work.id)).toEqual([blocked[0].work.id, 'novel']);
    expect(active[0].signals).toHaveLength(1);
    expect(leads(store, blocked, [], () => 'owned')[0].id).toBe(active[0].id);
    expect(leads(store, blocked, [], () => 'owned')[0].evidence).not.toBe(active[0].evidence);
});

test('maintenance and checkpoint count as two rows of one case only with mutual links', () => {
    const { store, blocked } = stopped('native');
    store.state.coordination = { checkpoints: [{ id: 'companion', runId: 'native' }] } as never;
    blocked.push({ ...blocked[0], work: { ...blocked[0].work, kind: 'checkpoint', id: 'companion' } });
    const read = () => leads(store, blocked, [], () => 'clear');
    expect(read()).toHaveLength(2);
    store.state.maintenance!.runs[0].checkpointId = 'companion';
    expect(read()).toHaveLength(1);
    expect(read()[0].rows).toHaveLength(2);
});

test.each(['approval','pipeline','missing-native-evidence','human-hold','unfamiliar-stop'])('isolated %s needs no action facts', reason => {
    const { store, blocked } = stopped();
    blocked[0].eligibility.reason = reason;
    const first = leads(store, blocked, [], () => 'clear')[0];
    blocked[0].eligibility.reason = 'now waiting for quota';
    const second = leads(store, blocked, [], () => 'clear')[0];
    expect(first.id).toBe(second.id);
    expect(first.episode).not.toBe(second.episode);
});

test('a waiting readiness stop needs an unexplained incident and is retired when work resumes or finishes', () => {
    const { store, blocked, incident } = stopped();
    const row = blocked[0], subject = incident.subjects[0];
    row.work.kind = subject.kind = 'delivery';
    row.eligibility.state = 'waiting';
    expect(leads(store, blocked, [], () => 'unknown')).toHaveLength(0);
    expect(leads(store, blocked, [incident], () => 'unknown')).toHaveLength(1);
    subject.expected = 'prerequisite';
    expect(leads(store, blocked, [incident], () => 'unknown')).toHaveLength(0);
    subject.expected = null;
    for (const state of ['runnable', 'running', 'terminal'] as const) {
        row.eligibility.state = state;
        expect(leads(store, blocked, [incident], () => 'unknown')).toHaveLength(0);
    }
});

test('material incident evidence changes a blocked lead independently of row and observation order', () => {
    const { store, blocked, incident } = stopped();
    const read = (...incidents: typeof incident[]) => leads(store, blocked, incidents, () => 'clear')[0];
    const original = read();
    incident.subjects[0].evidence = 'A missing input';
    const added = read(incident);
    expect(added.episode).toBe(original.episode);
    expect(added.evidence).not.toBe(original.evidence);
    expect(added.signals[0]).toContain('A missing input');
    incident.subjects[0].evidence = 'Another missing input';
    const revised = read(incident);
    expect(revised.evidence).not.toBe(added.evidence);
    const other = { ...incident, id: 'inc-' + 'b'.repeat(16) };
    const ordered = read(incident, other);
    incident.subjects[0].lastObservedAt = '2026-12-04T00:00:00.000Z';
    expect(read(other, incident).evidence).toBe(ordered.evidence);
    incident.subjects[0].status = 'cleared';
    expect(read(incident).evidence).toBe(original.evidence);
});

test.each(['job', 'checkpoint', 'conversation'])('a late IT recovery for the exact %s wakes the unresolved case', kind => {
    const { store, blocked } = stopped(kind === 'checkpoint' ? 'native' : 'conversation');
    store.state.coordination = coordination();
    const work = blocked[0].work;
    let id = 'conversation:' + work.id, unrelated = 'conversation:other';
    if (kind === 'job') {
        work.kind = 'delivery';
        store.state.coordination!.jobs = [{ id: work.id, status: 'blocked' }, { id: 'other' }] as never;
        id = 'validation:' + work.id;
        unrelated = 'validation:other';
    } else if (kind === 'checkpoint') {
        store.state.maintenance!.runs[0].checkpointId = 'companion';
        store.state.coordination!.checkpoints = [{ id: 'companion', runId: work.id }] as never;
        id = 'checkpoint-readback:companion';
        unrelated = 'checkpoint-readback:other';
    } else {
        store.state.messages[0].from = 'human';
    }
    const read = () => leads(store, blocked, [], () => 'unknown')[0];
    const original = read();
    const recovery = { status: 'needs-human' as const, requestId: 'check', detail: 'Native evidence missing', attempts: 1, nextAt: '' };
    const recoveries: ITState['recoveries'] = { [unrelated]: recovery };
    store.state.it = { recoveries } as never;
    expect(read().evidence).toBe(original.evidence);
    recoveries[id] = recovery;
    const added = read();
    expect(added.evidence).not.toBe(original.evidence);
    expect(sourceFacts(store, work, added).recoveries).toEqual([{ id, requestId: 'check', status: 'needs-human', detail: recovery.detail }]);
    recoveries[id] = { ...recovery, status: 'resolved' };
    expect(read().evidence).not.toBe(added.evidence);
    expect(sourceFacts(store, work, added).verified).toBeFalsy();
});

test('only a diagnosis for the recorded job changes its evidence', () => {
    const { store, blocked } = stopped();
    const work = blocked[0].work;
    work.kind = 'delivery';
    store.state.coordination = { ...coordination(), jobs: [{ id: work.id, status: 'blocked' }, { id: 'other' }] as never };
    const read = () => leads(store, blocked, [], () => 'clear')[0];
    const original = read();
    const report = { summary: 'A local input is missing', cause: 'process', recommendation: 'Check the input', blocker: '', evidence: [] };
    const diagnosis = { id: 'worker-diagnosis', updatedAt: '2026-12-02', status: 'diagnosed',
        source: { kind: 'worker', requestId: work.id }, report };
    const investigations = [{ ...diagnosis, id: 'unrelated', updatedAt: '2026-12-03',
        source: { ...diagnosis.source, requestId: 'other' } }];
    store.state.it = { investigations } as never;
    expect(read().evidence).toBe(original.evidence);
    investigations.push(diagnosis);
    const first = read();
    expect(first.evidence).not.toBe(original.evidence);
    expect(sourceFacts(store, work, first).diagnosis).toMatchObject({ id: diagnosis.id, status: 'diagnosed', summary: report.summary });
    report.summary = 'The input exists but has the wrong units';
    expect(read().evidence).not.toBe(first.evidence);
    expect(sourceFacts(store, work, first).verified).toBe(false);
});

test('a correction beyond the old text window, an early unsettled PM receipt and the incident revision all change evidence', () => {
    const { store, blocked, incident } = stopped();
    const item = { id: 'message:' + blocked[0].work.id, handoffId: 'request' };
    store.state.knowledge!.followups = [item] as never;
    const receipt = { id: 'early', verified: false, uncertain: true, detail: 'Check the original write' };
    const reply = { id: 'answer', requestId: 'request', to: 'pm', from: 'pm', status: 'answered',
        body: 'A'.repeat(3500) + ' correction', receipts: [receipt, ...Array(8).fill({ verified: true, uncertain: false })] };
    store.state.messages.push({ id: 'request', requestId: 'request', to: 'pm' } as never, reply as never);
    const read = () => leads(store, blocked, [incident], () => 'clear')[0];
    const first = read();
    expect(sourceFacts(store, first.work, first).reply?.receipts?.[0].id).toBe('early');
    receipt.detail = 'A different original write';
    const changed = read();
    expect(changed.evidence).not.toBe(first.evidence);
    reply.body += ' revised';
    const revised = read();
    expect(revised.evidence).not.toBe(changed.evidence);
    incident.revision++;
    expect(read().evidence).not.toBe(revised.evidence);
});
