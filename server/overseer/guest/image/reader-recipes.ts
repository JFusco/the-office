import { createHash } from 'node:crypto';
import { claudeReader, codexReader, type ReaderSelection } from '../../reader-profiles';
import { CODEX_EXECUTABLES, CLAUDE_INPUTS } from './image-inputs';

/**
 * The reader recipes the image binds (#803): `etc/overseer/<provider>.argv`, the NUL-terminated argv
 * from the reviewed `claudeReader()` and `codexReader()` builders, and `etc/overseer/<provider>.json`,
 * which binds the model, effort and deadline to that argv's digest. The guest supervisor
 * (`reader_init.py`) refuses a recipe whose parts disagree.
 */

export interface ReaderChoice { readonly model: string; readonly effort: string; readonly deadlineSeconds: number }
export interface ReaderRecipes { readonly files: ReadonlyMap<string, Uint8Array>; readonly selections: { readonly claude: ReaderSelection; readonly codex: ReaderSelection } }

export const CLAUDE_PROGRAM = Object.freeze({ path: '/opt/claude/claude', version: '2.1.328', sha256: CLAUDE_INPUTS.find(item => item.role === 'claude-binary')!.sha256 });
export const CODEX_PROGRAM = Object.freeze({ path: '/opt/codex/codex', version: '0.167.0-alpha.4.1', sha256: CODEX_EXECUTABLES.codex.sha256 });

function recipe(provider: 'claude' | 'codex', selection: ReaderSelection, choice: ReaderChoice): [string, Uint8Array][] {
    if (!Number.isSafeInteger(choice.deadlineSeconds) || choice.deadlineSeconds < 1 || choice.deadlineSeconds > 3600)
        throw new Error(`the ${provider} deadline must be from 1 to 3600 seconds`);
    if (selection.argv.some(argument => argument === '' || argument.includes('\0'))) throw new Error(`the ${provider} argv has an empty or NUL argument`);
    const argv = Buffer.from(selection.argv.map(argument => `${argument}\0`).join(''), 'utf8');
    const json = { provider, model: selection.model, effort: selection.effort, deadlineSeconds: choice.deadlineSeconds, argvSha256: createHash('sha256').update(argv).digest('hex') };
    return [[`${provider}.argv`, argv], [`${provider}.json`, Buffer.from(`${JSON.stringify(json)}\n`, 'utf8')]];
}

export function readerRecipes(choices: { readonly claude: ReaderChoice; readonly codex: ReaderChoice }, programs = { claude: CLAUDE_PROGRAM, codex: CODEX_PROGRAM }): ReaderRecipes {
    const claude = claudeReader({ ...programs.claude }, choices.claude.model, choices.claude.effort);
    const codex = codexReader({ ...programs.codex }, choices.codex.model, choices.codex.effort);
    return Object.freeze({
        files: new Map([...recipe('claude', claude, choices.claude), ...recipe('codex', codex, choices.codex)]),
        selections: Object.freeze({ claude, codex }),
    });
}
