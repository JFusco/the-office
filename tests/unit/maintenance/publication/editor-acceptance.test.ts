import { expect, test } from 'vitest';
import { acceptedEditorResult } from '../../../../server/maintenance/publication/editor-acceptance';
import type { MaintenancePublicationCandidate, RetainedEvidence } from '../../../../src/shared';

const HEAD = 'a'.repeat(40);
const progress = {
    index: 0, key: 'k', issue: { number: 100, url: '', nodeId: '', title: '', effectId: '', adopted: false, at: '' },
    candidate: { branch: 'codex/100-x', worktree: '/w/real', base: 'b'.repeat(40), gitDir: '/r/.git/worktrees/x', gitCommonDir: '/r/.git', hooks: {} as any, createdBy: 'maintenance', at: '' },
    editor: { root: '/c/e', identity: 'i', worktree: '/c/e/repo', gitDir: '/c/e/repo/.git', branch: 'codex/100-x', base: 'b'.repeat(40), source: { gitCommonDir: '/r/.git', worktree: '/w/real' },
        configSha256: '', hooksSha256: '', verified: true, at: '' },
} as MaintenancePublicationCandidate;
const built = { issue: 100, worktree: '/c/e/repo', branch: 'codex/100-x', head: HEAD, summary: 's', approach: null };
const APPROACH = { plan: 'none', review: 'focused', validation: 'developer-checks', checks: ['pnpm run verify:ci'], reason: 'Bounded.' };
const step = (result: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) => ({ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1,
    result: { outcome: 'passed', summary: 's', ledger: '', blocker: '', receipts: [], checks: [], approach: null, candidates: [built], ...result }, ...extra }) as any;
const receipt = (verified: boolean, uncertain: boolean) => ({ id: 'r', action: 'note', target: '', verified, uncertain, detail: '' });
/** The harness's retention record for the step, as `retainCheckEvidence` writes it even for an empty check list. */
const RETAINED: RetainedEvidence[] = [{ step: 0, stage: 'proposal', workerId: 'w', issue: 100, branch: 'codex/100-x', head: HEAD, checks: [] }];

test('a saved editor result the normal path would hand back is accepted for exactly its head', () => {
    expect(acceptedEditorResult(progress, step(), RETAINED)).toEqual({ head: HEAD });
    expect(acceptedEditorResult(progress, step({ receipts: [receipt(true, false)], approach: APPROACH, candidates: [{ ...built, approach: APPROACH }] }), RETAINED)).toEqual({ head: HEAD });
});

test.each([
    ['a blocked outcome', step({ outcome: 'blocked' }), /outcome is blocked/],
    ['a reroute', step({ outcome: 'reroute' }), /outcome is reroute/],
    ['no receipts array', step({ receipts: undefined }), /incomplete saved result/],
    ['an incomplete approach', step({ approach: { plan: 'none' } }), /invalid approach/],
    ['an incomplete candidate approach', step({ candidates: [{ ...built, approach: { plan: 'none' } }] }), /invalid approach/],
    ['an unverified receipt', step({ receipts: [receipt(false, false)] }), /unverified or uncertain receipt/],
    ['an uncertain receipt', step({ receipts: [receipt(true, true)] }), /unverified or uncertain receipt/],
    ['a receipt whose verified flag is not the boolean true', step({ receipts: [{ ...receipt(true, false), verified: 'false' }] }), /unverified or uncertain receipt/],
    ['a receipt with no uncertain flag', step({ receipts: [{ id: 'r', action: 'note', target: '', verified: true, detail: '' }] }), /unverified or uncertain receipt/],
    ['a null receipt', step({ receipts: [null] }), /unverified or uncertain receipt/],
    ['a null candidate', step({ candidates: [null] }), /incomplete saved result/],
    ['no candidate', step({ candidates: [] }), /returned 0 candidates/],
    ['two candidates', step({ candidates: [built, built] }), /returned 2 candidates/],
    ['another issue', step({ candidates: [{ ...built, issue: 101 }] }), /another issue, branch or worktree/],
    ['another branch', step({ candidates: [{ ...built, branch: 'codex/101-y' }] }), /another issue, branch or worktree/],
    ['the real candidate as its worktree', step({ candidates: [{ ...built, worktree: '/w/real' }] }), /another issue, branch or worktree/],
    ['an empty head', step({ candidates: [{ ...built, head: '' }] }), /no immutable head/],
    ['an abbreviated head', step({ candidates: [{ ...built, head: 'abc1234' }] }), /no immutable head/],
    ['a changed planning approach', step({ approach: { ...APPROACH, plan: 'brief' } }), /planning approach/],
    ['a result saved before #612', step({}, { publicationVersion: undefined }), /not a versioned editor result/],
    ['another stage', step({}, { stage: 'draft-pr' }), /not a versioned editor result/],
] as const)('%s cannot authorize a handback', (_name, saved, reason) => {
    expect(acceptedEditorResult(progress, saved, RETAINED)).toEqual({ refused: expect.stringMatching(reason) });
});

test.each([
    ['no retention record', [] as RetainedEvidence[]],
    ['two retention records', [...RETAINED, ...RETAINED]],
    ['a record for another stage', [{ ...RETAINED[0], stage: 'package-verification' }]],
    ['a record for another issue', [{ ...RETAINED[0], issue: 101 }]],
    ['a record for another branch', [{ ...RETAINED[0], branch: 'codex/101-y' }]],
    ['a record for another head', [{ ...RETAINED[0], head: 'c'.repeat(40) }]],
] as const)('a result with %s for its step was never retained by the harness and cannot authorize a handback', (_name, retained) => {
    expect(acceptedEditorResult(progress, step(), retained)).toEqual({ refused: expect.stringMatching(/never retained its check evidence/) });
});

test('a group without its verified issue, owned candidate or clone accepts nothing', () => {
    for (const missing of ['issue', 'candidate', 'editor'] as const)
        expect(acceptedEditorResult({ ...progress, [missing]: undefined }, step(), RETAINED)).toEqual({ refused: expect.stringMatching(/no verified issue/) });
});
