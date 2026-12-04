import { describe, expect, test } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { descriptionRevision, type DescriptionHistory } from '../../../../server/delivery/publication/description-history';
import { matchesAttestedRevision, matchesAttestedWrite } from '../../../../server/delivery/publication/attested-description-history';
import type { AttestedMetadataRecheck, PRMetadataRepair } from '../../../../src/contracts/pr-metadata';

const old = { title: 'fix(delivery): describe verified work', body: 'Old checks' };
const selected = { ...old, body: 'New checks' };
const at = '2026-12-04T20:00:17Z', dispatched = '2026-12-04T20:30:20.100Z';
const editor = { login: 'operator', id: 'operator-id' };
const event = (id: string, time: string, by = editor): DescriptionHistory['edits'][number] => ({ id, createdAt: time, editedAt: time, deletedAt: null, editor: by });
const initial = event('original-accepted-edit', at), final = event('new-body-edit', '2026-12-04T20:30:20Z');
const target = { repository: 'owner/repo', number: 255, url: 'https://github.com/owner/repo/pull/255', state: 'OPEN',
    base: 'main', branch: 'codex/246-repair', head: 'd'.repeat(40) };
function shape(content = old, edits = [initial], lastEditedAt = edits.at(-1)!.editedAt): DescriptionHistory {
    const history = { ...target, ...content, createdAt: '2026-12-04T18:00:00Z', includesCreatedEdit: true, edits, lastEditedAt };
    return { ...history, revision: descriptionRevision(history) };
}
const initialHistory = shape();
const binding: PRMetadataRepair['binding'] = { ...target, projectId: 'project', jobId: 'job', key: 'GH-246', worktree: '/owned/worktree',
    inputSha256: digest(null), findingIds: ['pr-metadata'], pr: target.number, before: old, beforeSha256: digest(old),
    staleDescription: { route: 'stale-own-description', head: 'a'.repeat(40), source: { kind: 'effect', effectId: 'prior',
        operation: 'github-pr-metadata' }, contentSha256: digest(old), revision: initialHistory.revision } };
const attestation = { repository: target.repository, branch: target.branch, base: target.base, selection: {
    pr: target.number, head: target.head, titleBodySha256: digest(old), revisionSha256: initialHistory.revision.sha256, editId: initial.id, editedAt: at,
} } as AttestedMetadataRecheck;

describe('exact operator-approved description revision', () => {
    test('binds title, body, head, native edit ID and complete revision', () => {
        expect(matchesAttestedRevision(initialHistory, attestation)).toBe(true);
        expect(matchesAttestedRevision(shape(old, [initial, final]), attestation)).toBe(false);
        expect(matchesAttestedRevision(shape(selected), attestation)).toBe(false);
        expect(matchesAttestedRevision({ ...initialHistory, head: 'e'.repeat(40) }, attestation)).toBe(false);
    });

    test('credits one selected edit under the dispatch writer', () => {
        expect(matchesAttestedWrite(shape(selected, [initial, final]), binding, selected, editor.login, dispatched)).toBe(true);
    });

    test.each([
        ['an extra interleaved edit', [initial, event('concurrent', '2026-12-04T20:30:19Z'), final]],
        ['a human editor', [initial, { ...final, editor: { login: 'other', id: 'another-id' } }]],
        ['an event from before dispatch', [initial, event(final.id, '2026-12-04T20:30:19Z')]],
        ['an altered earlier edit', [{ ...initial, createdAt: '2026-12-04T20:00:16Z' }, final]],
        ['a deleted edit', [{ ...initial, deletedAt: '2026-12-04T20:30:19Z' }, final]],
    ] as const)('refuses %s even when the live body matches the proposal', (_kind, edits) => {
        expect(matchesAttestedWrite(shape(selected, [...edits]), binding, selected, editor.login, dispatched)).toBe(false);
    });
});
