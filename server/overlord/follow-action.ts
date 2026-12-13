import type { RepairAdmission } from './authorize-repair';
import { web } from './trial-github';
import type { Follow } from './follow-repair';
import type { RepairAction } from './repair-action';

/** The model supplies no titles, commands, provider references or public messages. */
export function followAction(row: Follow, step: RepairAction['kind'], admission: Pick<RepairAdmission, 'issueLabels' | 'branchGate'>): RepairAction {
    if (step === 'issue') return {
        kind: 'issue', title: '[Bug] Restore the Office display for ' + row.id, labels: admission.issueLabels,
        body: [
            '## Summary', 'A verified Office incident needs a bounded display correction.',
            '## Context', 'The Overlord observed ' + row.id + ' and checked for an existing owner.',
            '## Details', 'Reproduce the affected display from an isolated fixture. Preserve worker and provider behavior.',
            '## Expected Outcome', 'The display accurately reflects the stopped work.\n\n**Acceptance Criteria**\n\n- Fail on the original revision and pass on the fix.\n- Keep the change in the approved display files.\n- Obtain independent review and passing CI.',
            '## Additional Notes', 'Repair fingerprint `' + row.key + '`. Retain the original incident and receipts.',
        ].join('\n\n'),
    };
    const candidate = row.candidate;
    if (!candidate || !row.issue || !row.review) throw Error('Missing reviewed change');
    const { branch, head } = candidate;
    const proof = admission.branchGate?.proof;
    const evidence = proof ? ' Full [branch Quality](' + web + '/actions/runs/' + proof.run + '/attempts/' + proof.attempt +
        ') passed the build and macOS tests on this exact head before draft creation.' : '';
    if (step === 'push') return { kind: 'push', branch, head, force: false };
    if (step === 'draft') return {
        kind: 'draft', branch, head, base: 'main', draft: true, title: 'fix(ui): restore the incident display',
        body: [
            '## Summary', 'Correct the verified display regression for ' + row.id + '.',
            '## Linked issue', 'Closes #' + row.issue,
            '## Changes', candidate.files.map(f => '- ' + (f.change === 'add' ? 'Add' : 'Update') + ' `' + f.path + '`.').join('\n'),
            '## Verification', 'An independent implementation review approved `' + head + '` with receipt `' + row.review.receipt +
                '`. The isolated regression in `' + candidate.test + '` failed on the original source and passed after the correction. The local type check, build and UI suite passed.' + evidence + ' Hosted PR Quality must verify the full suite on the reviewed tree.',
            '## Risk and rollback', '- Risk: The rendered display can regress for other inputs.\n- Rollback: Revert the reviewed display change and its new regression test together.',
            '## Checklist', [
                '- [x] Scope matches the linked issue.',
                '- [x] Tests and documentation are updated.',
                '- [x] `docs/office-process.md` is updated when stage order, ownership, recovery or publication boundaries change.',
                '- [x] No secrets, generated local artifacts, or unrelated changes are included.',
                proof ? '- [x] `pnpm run verify:ci` passes.' : '- [ ] `pnpm run verify:ci` passes. Pending hosted PR Quality.',
            ].join('\n'),
        ].join('\n\n'),
    };
    if (!row.pr) throw Error('Missing original pull request');
    return step === 'ready' ? { kind: 'ready', head, pr: row.pr, ready: true }
        : { kind: 'merge', head, pr: row.pr, method: 'merge' };
}
