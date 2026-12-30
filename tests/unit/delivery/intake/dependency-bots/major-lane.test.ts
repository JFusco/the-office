import { afterEach, expect, test } from 'vitest';
import { admitMajor, majorBranch, majorIdentityRefusal, majorTurn } from '../../../../../server/delivery/intake/dependency-bots/major-lane';
import { majorOwner } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import type { DependabotAdoption, TicketJob } from '../../../../../src/shared';

const branch = 'renovate/office-major-vite-10.x', head = { ref: branch, sha: 'a'.repeat(40) };
const signed = { sha: head.sha, commit: { message: 'chore(deps): bump vite\n\nOffice-Update-Type: major' } };
const earlier: DependabotAdoption = { id: 'first', pr: 3, issue: 5, title: '', url: '', bot: 'pin-courier',
    status: 'adopted', majorBranch: branch, detail: '', at: '' };

test('a major requires both signals on its exact verified head', () => {
    expect(majorBranch(branch)).toBe(true);
    expect(majorIdentityRefusal({ head }, [signed])).toBe('');
    expect(majorIdentityRefusal({ head }, [{ ...signed, sha: 'old' }])).toBeTruthy();
    expect(majorIdentityRefusal({ head }, [signed, { sha: head.sha }])).toBeTruthy();
    const ordinary = { head: { ...head, ref: 'renovate/npm-maintenance' } };
    expect(majorIdentityRefusal(ordinary, [signed])).toBeTruthy();
    expect(majorIdentityRefusal(ordinary, [{ commit: { message: 'chore(deps): bump foo' } }])).toBe('');
});

test('an earlier admission holds later majors through postmerge failure, recovery and exact closeout', () => {
    const allowed = (job?: Partial<TicketJob>) => majorTurn([earlier], job ? [{ pr: 3, key: 'GH-5', steps: [], ...job } as TicketJob] : [], 9);
    expect(allowed()).toBe(false);
    expect(allowed({ status: 'watching', mergeCommit: 'merged' })).toBe(false);
    expect(allowed({ status: 'blocked', stage: 'ci-recovery', mergeCommit: 'merged' })).toBe(false);
    expect(allowed({ status: 'completed', mergeCommit: 'merged' })).toBe(false);
    const steps = [{ stage: 'closeout', result: { outcome: 'passed', commit: 'merged' } }] as TicketJob['steps'];
    expect(allowed({ status: 'completed', steps, mergeCommit: 'different' })).toBe(false);
    expect(allowed({ status: 'completed', steps, mergeCommit: 'merged' })).toBe(true);
    expect(majorTurn([earlier], [], 3)).toBe(true);
    expect(majorTurn([{ ...earlier, status: 'withdrawn' }], [], 9)).toBe(true);
    expect(majorTurn([{ ...earlier, majorBranch: undefined }], [], 9)).toBe(true);
});

afterEach(cleanupFakes);
test('all callers use the same historical order even when Dependabot records come first', () => {
    const { delivery, store } = fakeGitHub();
    const first = { ...earlier, status: 'blocked' as const };
    const later = { ...earlier, id: 'next', pr: 9, issue: 8, majorBranch: 'renovate/office-major-next',
        url: `https://github.com/${store.project.repository}/pull/9` };
    const all: DependabotAdoption[] = [
        { ...earlier, id: 'dependabot-a', pr: 21, bot: undefined, majorBranch: undefined },
        { ...earlier, id: 'dependabot-b', pr: 22, bot: undefined, majorBranch: undefined },
        first, later,
    ];
    const courier = [first, later];
    admitMajor(courier, later);
    for (const records of [all, courier]) {
        expect(majorTurn(records, [], first.pr)).toBe(true);
        expect(majorTurn(records, [], later.pr)).toBe(false);
    }
    store.state.coordination!.adoptions = all;
    delivery.enqueue('GH-8', later.pr);
    const job = delivery.jobs[0];
    job.head = head.sha;
    job.branch = later.majorBranch;
    const pr = { number: later.pr, head: { sha: head.sha, ref: later.majorBranch } };
    expect(() => majorOwner(delivery, job, pr, 'pin-courier')).toThrow();
    Object.assign(first, { status: 'withdrawn' });
    expect(majorOwner(delivery, job, pr, 'pin-courier')).toBe(later);
});
