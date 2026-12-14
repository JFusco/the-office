import type { PatchEdit } from '../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../src/contracts/write-identity';
import { restLogin } from '../../github/pr-observation-shape';

/**
 * Whether a description edit's editor is the pinned App bot. An editor of a type other than `Bot` is a different editor.
 * No editor, one with no type, a bot without a node id, a login or a positive numeric id, or a writer with no pinned id
 * is unavailable. Only then is the numeric id compared and, last, the login: GraphQL gives a bot's login bare and REST
 * adds `[bot]`, and the pinned writer login is the REST form, so the suffix is added to the editor once, never removed.
 */
export function botEditor(editor: PatchEdit['editor'], writer: Pick<EffectWriter, 'botId' | 'login'>): 'match' | 'different-editor' | 'editor-unavailable' {
    if (editor?.type && editor.type !== 'Bot') return 'different-editor';
    if (!writer.botId || !editor?.type || typeof editor.id !== 'string' || !editor.id || typeof editor.login !== 'string' || !editor.login ||
        !(typeof editor.databaseId === 'number' && editor.databaseId > 0)) return 'editor-unavailable';
    if (editor.databaseId !== writer.botId || restLogin({ __typename: editor.type, login: editor.login }, 'description editor') !== writer.login)
        return 'different-editor';
    return 'match';
}
