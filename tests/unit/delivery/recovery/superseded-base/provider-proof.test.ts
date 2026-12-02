import { expect, test } from 'vitest';
import { inspectSupersededBase } from '../../../../../server/delivery/recovery/superseded-base/assess';
import { inspectionReads } from '../../../../../server/delivery/recovery/superseded-base/provider-transport';
import { fixture, reads, refs } from './fixture';

test('binds positive native link proof to the exact PR before skipping pagination', async () => {
    const f = fixture(), reader = reads(f);
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(await run()).toMatchObject({ provider: { link: true } });
    expect(reader.calls.filter(([, args]) => args[0] === 'pr' && args.includes('closingIssuesReferences,number,url'))).toHaveLength(2);
    expect(reader.calls.some(([, args]) => args.includes('graphql'))).toBe(false);

    reader.state.incompleteLink = true;
    reader.state.linkPrNumber = 62;
    expect(await run()).toMatchObject({ provider: { link: null } });
    reader.state.linkPrNumber = 321;
    reader.state.linkPrUrl = 'https://github.com/different/fixture/pull/321';
    expect(await run()).toMatchObject({ provider: { link: null } });
});

test('requires both PR source bindings to distinguish unavailable publication from a changed SHA', async () => {
    const f = fixture(), reader = reads(f);
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    reader.state.prSourceRepo = 'different/fixture';
    expect(await run()).toMatchObject({
        provider: { publishedReadback: 'unavailable', source: refs.accepted, pr: { number: 321, sourceBound: false } },
        target: { tip: refs.current },
    });

    reader.state.prSourceRepo = f.project.repository;
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/pulls/321'))) {
            reader.state.prSourceRef = ++passes === 2 ? f.job.branch.toLowerCase() : f.job.branch;
        }
    };
    expect(await run()).toMatchObject({
        provider: {
            publishedReadback: 'unavailable', source: refs.accepted,
            pr: { number: 321, head: refs.accepted, base: refs.checked, state: 'open', draft: false,
                sourceBound: false, targetBound: true, currentConflict: null },
        },
        target: { tip: refs.current, relationship: 'advanced' },
    });

    reader.state.onRead = () => {};
    reader.state.prSourceRef = f.job.branch;
    reader.state.prSource = refs.other;
    expect(await run()).toMatchObject({
        provider: { publishedReadback: 'changed', pr: { number: 321, sourceBound: true, head: refs.other } },
        target: { tip: refs.current },
    });
});

test('requires an agreeing PR head to classify published readback', async () => {
    const f = fixture(), reader = reads(f);
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/pulls/321')) && ++passes === 2) reader.state.prSource = refs.other;
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        published: refs.accepted,
        provider: { source: refs.accepted, publishedReadback: 'unavailable', pr: { head: null, sourceBound: true } },
    });
});

test('preserves the canonical PR snapshot when the second read has a null head repository', async () => {
    const f = fixture(), reader = reads(f);
    reader.state.prBase = refs.current;
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/pulls/321')) && ++passes === 2) reader.state.prSourceRepo = null;
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        provider: {
            source: refs.accepted, publishedReadback: 'unavailable',
            pr: { number: 321, head: refs.accepted, base: refs.current, state: 'open', draft: false,
                sourceBound: false, targetBound: true, snapshotConflict: true, currentConflict: null },
        },
        target: { tip: refs.current, relationship: 'advanced' },
    });
});

test('locks provider calls to the canonical repository and pins the host on the complete native-link fallback', async () => {
    const f = fixture(), reader = reads(f);
    reader.state.fallback = true;
    reader.state.prBase = refs.current;
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(await run()).toMatchObject({ provider: { publishedReadback: 'matching', pr: { currentConflict: true } } });
    const providerCalls = reader.calls.filter(([program, args]) => program === 'gh' && args[0] !== '--version');
    expect(providerCalls.every(([, args]) => args.includes('github.com') || args.includes('github.com/Example/Fixture'))).toBe(true);
    expect(providerCalls.filter(([, args]) => args.includes('repos/Example/Fixture/git/ref/heads/codex%2Ffixture%2FChange'))).toHaveLength(2);
    expect(providerCalls.filter(([, args]) => args.includes('--paginate'))).toHaveLength(2);

    reader.state.badTargetRepo = true;
    expect(await run()).toMatchObject({ target: { tip: null, relationship: 'indeterminate' }, provider: { pr: { currentConflict: null } } });

    reader.state.badTargetRepo = false;
    reader.state.prTarget = 'other';
    reader.calls.length = 0;
    expect(await run()).toMatchObject({ target: { tip: refs.current, relationship: 'advanced' },
        provider: { pr: { targetBound: false, currentConflict: null } } });
    expect(reader.calls.filter(([, args]) => args.some(arg => arg.endsWith('/git/ref/heads/main')))).toHaveLength(2);
    expect(reader.calls.some(([, args]) => args.some(arg => arg.endsWith('/git/ref/heads/other')))).toBe(false);
});

test('requires complete exact compare evidence and distinguishes unchanged from divergent', async () => {
    const f = fixture(), reader = reads(f);
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    reader.state.compareStatus = 'diverged';
    expect(await run()).toMatchObject({ target: { relationship: 'non-descendant' } });
    reader.state.incompleteCompare = true;
    expect(await run()).toMatchObject({ target: { relationship: 'indeterminate' } });
    reader.state.tip = refs.checked;
    expect(await run()).toMatchObject({ target: { tip: refs.checked, relationship: 'unchanged' } });
});

test('accepts capped comparisons only when counts and the retained tip prove coverage', async () => {
    const f = fixture(), reader = reads(f);
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    reader.state.compareCounts = { ahead: 300, total: 300, returned: 250 };
    expect(await run()).toMatchObject({ target: { relationship: 'advanced' } });
    reader.state.compareTip = refs.other;
    expect(await run()).toMatchObject({ target: { relationship: 'indeterminate' } });
    reader.state.compareTip = undefined;
    reader.state.compareCounts.ahead++;
    expect(await run()).toMatchObject({ target: { relationship: 'indeterminate' } });
});

test('checks a distinct saved publication SHA when the native link read fails', async () => {
    const f = fixture(), reader = reads(f);
    const published = f.job.steps[0].result;
    published.commit = published.evidence[0].commit = reader.state.source = reader.state.prSource = refs.other;
    published.receipts[0].detail = 'PR #321 head ' + refs.other + ' read back';
    reader.state.refuseLink = true;
    const result = await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    expect(result).toMatchObject({
        accepted: refs.accepted, published: refs.other,
        provider: { publishedReadback: 'matching', link: null, gaps: { link: 'provider-read-unavailable' } },
    });
});

test.each([null, true])('keeps stable PR fields when mergeability changes to %s', async mergeable => {
    const f = fixture(), reader = reads(f);
    reader.state.prBase = refs.current;
    let passes = 0;
    reader.state.onRead = args => {
        if (args.some(arg => arg.endsWith('/pulls/321')) && ++passes === 2) reader.state.mergeable = mergeable;
    };
    expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute)).toMatchObject({
        provider: { publishedReadback: 'matching', pr: { head: refs.accepted, base: refs.current,
            sourceBound: true, targetBound: true, snapshotConflict: null, currentConflict: null } },
    });
});

test.each(['example/fixture/pull/62', 'different/fixture/pull/321'])('requires the saved PR URL to bind (%s)', async suffix => {
    const f = fixture(), reader = reads(f);
    const run = () => inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute);
    f.job.prUrl = f.job.steps[0].result.receipts[0].target = 'https://github.com/' + suffix;
    expect(await run()).toMatchObject({
        published: null, provider: { pr: null, publishedReadback: 'unavailable', source: refs.accepted, ownership: 'matching' },
        historical: { merge: { head: refs.merge } }, target: { tip: refs.current },
    });
    f.job.prUrl = f.job.steps[0].result.receipts[0].target = 'https://github.com/eXAMPLE/fIXTURE/pull/321';
    expect(await run()).toMatchObject({ published: refs.accepted, provider: { pr: { number: 321 }, publishedReadback: 'matching' } });
});

test('separates issue revisions and missing coverage from a verified ownership change', async () => {
    const f = fixture(), reader = reads(f);
    const outcome = async (secondPass: () => void, expected: string) => {
        let passes = 0;
        reader.state.onRead = args => {
            if (args.some(arg => arg.endsWith('/issues/123')) && ++passes === 2) secondPass();
        };
        expect(await inspectSupersededBase(f.store, f.job.key, f.packet, reader.execute))
            .toMatchObject({ provider: { ownership: expected } });
    };
    await outcome(() => { reader.state.issueUpdatedAt = '2026-01-13T10:00:00Z'; }, 'matching');
    await outcome(() => { reader.state.assignees = 'missing'; }, 'unavailable');
    await outcome(() => { reader.state.assignees = 'valid'; }, 'unavailable');
    await outcome(() => { reader.state.assignees = 'malformed'; }, 'unavailable');
    reader.state.assignees = 'valid';
    await outcome(() => { reader.state.owner = 'replacement'; }, 'changed');
    reader.state.owner = 'owner';
    await outcome(() => { reader.state.issueState = 'closed'; }, 'changed');
});

test('uses bounded provider reads and fails closed on an unusable CLI configuration', async () => {
    const f = fixture(), reader = reads(f);
    const blocked = await inspectionReads(reader.execute, f.project.repo, () => false);
    expect(await blocked(['api', '--hostname', 'github.com'])).toEqual({ reason: 'provider-transport-unavailable' });
    expect(reader.calls).toEqual([]);
    reader.state.stopProvider = true;
    const permitted = await inspectionReads(reader.execute, f.project.repo, () => true);
    expect(await permitted(['api', '--hostname', 'github.com'])).toEqual({ reason: 'provider-read-unavailable' });
    for (const [, , options] of reader.calls) {
        expect(options).toMatchObject({ readOnly: true, env: { GH_PROMPT_DISABLED: '1', GH_HOST: 'github.com' } });
        expect(options!.timeout).toBeGreaterThan(0);
        expect(options!.timeout).toBeLessThanOrEqual(15_000);
    }
});
