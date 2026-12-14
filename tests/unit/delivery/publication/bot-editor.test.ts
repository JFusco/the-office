import { expect, test } from 'vitest';
import type { PatchEdit } from '../../../../src/contracts/pr-metadata';
import { botEditor } from '../../../../server/delivery/publication/bot-editor';

const writer = { botId: 3, login: 'office[bot]' };
const bot = { id: 'BOT', type: 'Bot', databaseId: 3 };

test('the pinned bot matches by numeric id, then by its login in either form', () => {
    expect(botEditor({ ...bot, login: 'office' }, writer)).toBe('match');
    expect(botEditor({ ...bot, login: 'office[bot]' }, writer)).toBe('match');
});

test('another id, login or type is a different editor', () => {
    for (const editor of [
        { ...bot, databaseId: 4, login: 'office' }, { ...bot, login: 'other' }, { ...bot, login: 'office[bot][bot]' }, { ...bot, login: 'Office' },
        { ...bot, type: 'User', login: 'office' }, { ...bot, type: 'Mannequin', login: 'office[bot]' },
    ]) expect(botEditor(editor, writer), JSON.stringify(editor)).toBe('different-editor');
    // The suffix is added to the editor only, never removed from the writer.
    expect(botEditor({ ...bot, login: 'office' }, { botId: 3, login: 'office' })).toBe('different-editor');
});

test('missing or malformed evidence, or a writer without a pinned id, is unavailable', () => {
    for (const editor of [null, undefined, { id: 'BOT', databaseId: 3, login: 'office' }, { ...bot, id: null, login: 'office' },
        { ...bot, login: '' }, { ...bot, databaseId: null, login: 'office' }, { ...bot, databaseId: 0, login: 'office' }] as PatchEdit['editor'][])
        expect(botEditor(editor, writer), JSON.stringify(editor)).toBe('editor-unavailable');
    expect(botEditor({ ...bot, login: 'office' }, { login: 'office[bot]' })).toBe('editor-unavailable');
});
