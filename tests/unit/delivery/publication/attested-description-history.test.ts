import { describe, expect, test } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { descriptionRevision, type DescriptionHistory } from '../../../../server/delivery/publication/description-history';
import { matchesAttestedRevision, matchesAttestedWrite } from '../../../../server/delivery/publication/attested-description-history';
import type { AttestedMetadataRecheck, PRMetadataRepair } from '../../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../../src/contracts/write-identity';

const old = { title: 'fix(delivery): describe verified work', body: 'Old checks' };
const selected = { ...old, body: 'New checks' };
const at = '2026-12-04T20:00:17Z', dispatched = '2026-12-04T20:30:20.100Z';
const editor = { login: 'operator', id: 'operator-id' };
const operator = { principal: 'operator' as const, login: editor.login };
const app = { principal: 'app' as const, login: 'office[bot]', botId: 3 };
const bot = { login: 'office', id: 'BOT', type: 'Bot', databaseId: 3 };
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
        expect(matchesAttestedWrite(shape(selected, [initial, final]), binding, selected, operator, dispatched)).toBe(true);
    });

    test('credits an App edit by its pinned bot in either login form, and refuses another bot or a user', () => {
        const by = (editor: DescriptionHistory['edits'][number]['editor'], writer: Pick<EffectWriter, 'principal' | 'login' | 'botId'> = app) =>
            matchesAttestedWrite(shape(selected, [initial, { ...final, editor }]), binding, selected, writer, dispatched);
        // GraphQL gives the bot's login bare; the pinned writer carries the REST `[bot]` form.
        expect(by(bot)).toBe(true);
        expect(by({ ...bot, login: 'office[bot]' })).toBe(true);
        for (const editor of [
            { ...bot, databaseId: 4 }, { ...bot, login: 'other' }, { ...bot, login: 'Office' },
            { ...bot, type: 'User' }, { ...bot, type: 'User', login: 'office[bot]' },
            { login: 'office[bot]', id: 'BOT' }, { ...bot, databaseId: null }, null,
        ]) expect(by(editor), JSON.stringify(editor)).toBe(false);
        // An App writer with no pinned id never matches, even where the old literal comparison would have.
        expect(by({ ...bot, login: 'office[bot]' }, { principal: 'app', login: 'office[bot]' })).toBe(false);
        // The operator keeps its literal comparison, which does not add the bot suffix to an editor login.
        expect(by(bot, { principal: 'operator', login: 'office[bot]' })).toBe(false);
    });

    test.each([
        ['an extra interleaved edit', [initial, event('concurrent', '2026-12-04T20:30:19Z'), final]],
        ['a human editor', [initial, { ...final, editor: { login: 'other', id: 'another-id' } }]],
        ['an event from before dispatch', [initial, event(final.id, '2026-12-04T20:30:19Z')]],
        ['an altered earlier edit', [{ ...initial, createdAt: '2026-12-04T20:00:16Z' }, final]],
        ['a deleted edit', [{ ...initial, deletedAt: '2026-12-04T20:30:19Z' }, final]],
    ] as const)('refuses %s even when the live body matches the proposal', (_kind, edits) => {
        expect(matchesAttestedWrite(shape(selected, [...edits]), binding, selected, operator, dispatched)).toBe(false);
    });
});
