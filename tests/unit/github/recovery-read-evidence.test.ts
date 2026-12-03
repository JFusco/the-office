import { expect, test } from 'vitest';
import { CallLedger } from '../../../server/github/call-ledger';
import { noCalls } from '../../../server/github/call-outcome';
import { RecoveryReadEvidence } from '../../../server/github/recovery-read-evidence';

const HOUR = 3_600_000;
const pages = { ...noCalls(), invocations: 1, attempts: 2, pages: 2 };

test('the hourly split reconciles with the ledger and shows distinct polls only after their real terminal trace', () => {
    let now = 0;
    const ledger = new CallLedger(() => now), evidence = new RecoveryReadEvidence('selected', () => now);
    const report = () => evidence.report(ledger.report());
    const first = evidence.start(now)!;
    const write = (poll: NonNullable<ReturnType<typeof evidence.start>>, purpose: 'firstLook' | 'preAdoption' | 'postSalvage',
        verdict: 'accepted' | 'rejected' = 'accepted') => {
        const row = evidence.traversal(evidence.visit(poll)!, purpose)!;
        evidence.physical(row, ledger.record('pr-observation', 'pulls', pages, 'selected'), pages);
        evidence.logical(row, verdict);
    };
    now = 10;
    write(first, 'firstLook');
    write(first, 'preAdoption');
    evidence.close(first);
    expect(report()).toMatchObject({ hourly: { firstLook: { physical: { pages: 2 } } },
        repeats: { acceptedFirstLooks: 0 }, polls: [{ endedAt: null, outcome: null, coverage: 'partial' }] });
    now = 20;
    evidence.finish(first, now, 'completed');
    const second = evidence.start(now)!;
    write(second, 'firstLook');
    write(second, 'firstLook');
    write(second, 'postSalvage');
    write(second, 'firstLook', 'rejected');
    evidence.close(second);
    evidence.finish(second, now, 'completed');
    ledger.record('pr-observation', 'pulls', pages, 'selected');
    const snapshot = report();
    expect(snapshot).toMatchObject({
        repeats: { completePolls: 2, acceptedFirstLooks: 3, pollsWithRepeats: 1, firstLooksAfterFirst: 1 },
        hourly: { firstLook: { physical: { pages: 8 }, logical: { accepted: 3, rejected: 1 } },
            preAdoption: { physical: { pages: 2 } }, postSalvage: { physical: { pages: 2 } } },
        unallocated: { pages: 2 }, reconciled: true,
        polls: [{ coverage: 'complete', purposes: { preAdoption: { logical: { accepted: 1 } }, postSalvage: { logical: { accepted: 0 } } } },
            { coverage: 'complete', purposes: { preAdoption: { logical: { accepted: 0 } }, postSalvage: { logical: { accepted: 1 } } } }],
    });
    expect(Object.keys(snapshot.polls[0]!)).toEqual(['startedAt', 'observingAt', 'endedAt', 'outcome', 'coverage', 'purposes']);
});

test('a crossing completion counts once and the exact ledger cutoff expires it', () => {
    let now = 0;
    const ledger = new CallLedger(() => now), evidence = new RecoveryReadEvidence('selected', () => now);
    now = 1;
    const poll = evidence.start(now)!, read = evidence.traversal(evidence.visit(poll)!, 'firstLook')!;
    now = 2;
    expect(evidence.report(ledger.report())).toMatchObject({ diagnostics: { inFlight: 1 }, hourly: { firstLook: { physical: { pages: 0 } } } });
    now = 3;
    evidence.physical(read, ledger.record('pr-observation', 'pulls', pages, 'selected'), pages);
    evidence.logical(read, 'accepted');
    evidence.close(poll);
    evidence.finish(poll, now, 'completed');
    now = HOUR + 2;
    expect(evidence.report(ledger.report())).toMatchObject({ diagnostics: { crossingStarts: 1, edgePolls: 1 },
        hourly: { firstLook: { physical: { pages: 2 } } }, unallocated: { pages: 0 }, repeats: { pollsWithRepeats: 0 } });
    now++;
    expect(evidence.report(ledger.report())).toMatchObject({ polls: [], hourly: { firstLook: { physical: { pages: 0 } } } });
});

test('the shared cap bounds unfinished records and late physical loss follows ledger expiry', () => {
    let now = 0;
    const evidence = new RecoveryReadEvidence('selected', () => now, 3), ledger = new CallLedger(() => now);
    now = 1;
    const old = evidence.start(now)!, visit = evidence.visit(old)!, read = evidence.traversal(visit, 'firstLook')!;
    expect(evidence.traversal(visit, 'firstLook')).toBeUndefined();
    expect(evidence.start(now)).toBeUndefined();
    const gap = { active: false };
    evidence.beginGap(gap);
    evidence.close(old);
    evidence.finish(old, now, 'completed');
    evidence.endGap(gap);
    now = 4;
    const late = ledger.record('pr-observation', 'pulls', pages, 'selected');
    evidence.physical(read, late, pages);
    now = HOUR + 2;
    const fresh = evidence.start(now)!;
    expect(evidence.report(ledger.report())).toMatchObject({ status: 'partial', unallocated: { pages: 2 },
        hourly: { firstLook: { physical: { pages: 0 } } }, polls: [{ startedAt: fresh.startedAt }] });
    now = HOUR + 4;
    expect(evidence.report(ledger.report())).toMatchObject({ status: 'complete', unallocated: { pages: 0 } });
});

test('the exact full-hour lower bound removes a verdict and makes its poll an edge', () => {
    let now = 0;
    const ledger = new CallLedger(() => now), evidence = new RecoveryReadEvidence('selected', () => now);
    const atStartup = evidence.start(now)!;
    evidence.close(atStartup);
    evidence.finish(atStartup, now, 'completed');
    expect(evidence.report(ledger.report())).toMatchObject({ polls: [{ startedAt: 0, coverage: 'complete' }] });

    now = 10;
    const poll = evidence.start(now)!, visit = evidence.visit(poll)!;
    const write = () => {
        const read = evidence.traversal(visit, 'firstLook')!;
        evidence.physical(read, ledger.record('pr-observation', 'pulls', pages, 'selected'), pages);
        evidence.logical(read, 'accepted');
    };
    write();
    now++;
    write();
    evidence.close(poll);
    evidence.finish(poll, now, 'completed');
    now = HOUR + 10;
    expect(evidence.report(ledger.report())).toMatchObject({
        polls: [{ startedAt: 10, coverage: 'edge' }],
        hourly: { firstLook: { physical: { invocations: 1 }, logical: { accepted: 1 } } },
        unallocated: { invocations: 0 }, repeats: { completePolls: 0, acceptedFirstLooks: 0 },
    });
});

test('reconciliation rejects a complete one-minute ledger window even with zero traffic', () => {
    let now = 0;
    const hourly = new CallLedger(() => now), short = new CallLedger(() => now, 60_000);
    const evidence = new RecoveryReadEvidence('selected', () => now);
    now = HOUR + 5;
    expect(short.report().window.complete).toBe(true);
    expect(evidence.report(short.report())).toMatchObject({ reconciled: false, status: 'partial', unallocated: { invocations: 0 } });
    expect(evidence.report(hourly.report())).toMatchObject({ reconciled: true, status: 'complete' });
});
