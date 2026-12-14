import { appendFileSync, renameSync, symlinkSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { displaySpecs } from '../../../server/incidents/display-check';
import { confirmsDisplay, expectedComparison } from '../../../server/incidents/display-release';
import { verifiedDisplayOutcome } from '../../../server/incidents/repair/display-recheck';
import { merge, source } from './display-fixture';
import { ancestry, laterDisplay, tip } from './later-display-fixture';

test.each(displaySpecs.filter(s => s.control).map(s => s.probe))('a later activation can independently verify %s exactly once', async probe => {
    const f = laterDisplay(ancestry, displaySpecs.find(s => s.probe === probe));
    const { spec, release } = f;
    const comparison = expectedComparison(probe);
    expect(confirmsDisplay(f.display(), probe, release)).toBe(true);
    expect(await f.watch.compare()).toMatchObject({ deployed: [f.id] });
    expect(f.github.calls).toEqual([f.call]);
    expect(f.current().fixes?.[0]).toMatchObject({ commit: merge, deployed: { release: { commit: tip } } });
    expect(f.run()).toEqual({ admitted: [spec.subject], refused: [], held: [] });
    const events = f.events();
    expect(events.find(e => e.kind === 'fix-deployed')?.body.independent).toEqual({ ancestor: merge, descendant: tip, comparison });
    expect(verifiedDisplayOutcome(f.current(), events)).toBe(true);
    expect(f.run().admitted).toEqual([]);
    expect((await f.watch.compare())?.deployed).toEqual([]);
    expect(f.events()).toEqual(events);
    expect(f.github.calls).toHaveLength(1);
    for (const [kind, fields] of [
        ['fix-deployed', { independent: { ancestor: source, descendant: tip, comparison } }],
        ['fix-deployed', { independent: undefined }],
        ['resume-outcome', { comparison: { ...comparison, control: null } }],
        ['resume-outcome', { comparison: { ...comparison, regression: spec.after } }],
    ] as const) expect(verifiedDisplayOutcome(f.current(), events.map(e => e.kind === kind
        ? { ...e, body: { ...e.body, ...fields } } : e))).toBe(false);
});

test.each([{ status: 'diverged' }, { status: 'identical' }, { status: 'ahead' }, { base: source },
    { common: source }, { tip: source }, { ahead: 0 }, { behind: 1 }])('a weak or conflicting comparison never marks a release %j', async change => {
    const f = laterDisplay('status' in change ? change : { ...ancestry, ...change });
    expect((await f.watch.compare())?.deployed).toEqual([]);
    expect(f.github.calls).toEqual([f.call]);
    expect(f.current().state).toBe('shipped');
    expect(f.run().admitted).toEqual([]);
});

test.each(['file', 'test'] as const)('both fresh reads require the exact installed %s, even after a deployment mark', async key => {
    const f = laterDisplay(), path = join(f.data, f.spec[key]);
    renameSync(path, path + '.saved');
    symlinkSync(path + '.saved', path);
    expect((await f.watch.compare())?.waiting).toEqual([f.id]);
    expect(f.github.calls).toEqual([]);
    unlinkSync(path);
    renameSync(path + '.saved', path);
    expect((await f.watch.compare())?.deployed).toEqual([f.id]);
    appendFileSync(path, '\n');
    expect(f.run().held).toEqual([f.spec.subject]);
    expect(f.current().state).toBe('deployed');
});

test('a fresh result and its control must belong to the same release, selection and episode', async () => {
    const f = laterDisplay(), reading = f.display()!;
    await f.watch.compare();
    for (const display of [null, { ...reading, comparison: undefined }, { ...reading, result: 'failed' as const, selector: f.spec.before },
        { ...reading, comparison: { ...reading.comparison!, control: undefined } },
        { ...reading, comparison: { ...reading.comparison!, observed: f.spec.observed } },
        { ...reading, release: { ...reading.release, manifestDigest: '1'.repeat(64) } }])
        expect(f.run({ display: () => display }).held).toEqual([f.spec.subject]);
    f.release.operation = 'another-activation';
    expect(f.run().held).toEqual([f.spec.subject]);
    expect(await f.watch.compare()).toMatchObject({ withdrawn: [f.id], deployed: [f.id] });
    expect(f.run({ display: () => reading }).held).toEqual([f.spec.subject]);
    expect(f.run().admitted).toEqual([f.spec.subject]);
    expect(verifiedDisplayOutcome(f.current(), f.events())).toBe(true);
    expect(f.github.calls).toHaveLength(1);
});
