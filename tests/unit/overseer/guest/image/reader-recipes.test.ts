import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { CLAUDE_PROGRAM, CODEX_PROGRAM, readerRecipes } from '../../../../../server/overseer/guest/image/reader-recipes';
import { claudeReader, codexReader } from '../../../../../server/overseer/reader-profiles';

const choice = { model: 'synthetic-evidence-model', effort: 'high', deadlineSeconds: 20 };

test('each provider gets the reviewed argv, NUL-terminated, and a recipe bound to its digest', () => {
    const recipes = readerRecipes({ claude: choice, codex: choice });
    expect([...recipes.files.keys()]).toEqual(['claude.argv', 'claude.json', 'codex.argv', 'codex.json']);
    for (const [provider, reader, program] of [['claude', claudeReader, CLAUDE_PROGRAM], ['codex', codexReader, CODEX_PROGRAM]] as const) {
        const argv = Buffer.from(recipes.files.get(`${provider}.argv`)!);
        const expected = reader({ ...program }, choice.model, choice.effort).argv;
        expect(argv.toString('utf8')).toBe(expected.map(argument => `${argument}\0`).join(''));
        expect(JSON.parse(Buffer.from(recipes.files.get(`${provider}.json`)!).toString('utf8'))).toEqual({
            provider, model: choice.model, effort: choice.effort, deadlineSeconds: 20, argvSha256: createHash('sha256').update(argv).digest('hex'),
        });
    }
    expect(recipes.selections.claude.program).toEqual(CLAUDE_PROGRAM);
    expect(CODEX_PROGRAM).toMatchObject({ path: '/opt/codex/codex', version: '0.167.0-alpha.4.1' });
});

test('the reviewed builders\' own refusals and the deadline bound apply', () => {
    expect(() => readerRecipes({ claude: { ...choice, model: 'bad model' }, codex: choice })).toThrow(/explicit model name/);
    expect(() => readerRecipes({ claude: choice, codex: { ...choice, effort: 'max' } })).toThrow(/codex-reader effort must be one of/);
    for (const deadlineSeconds of [0, 3601, 1.5]) expect(() => readerRecipes({ claude: { ...choice, deadlineSeconds }, codex: choice })).toThrow(/deadline must be from 1 to 3600/);
});
