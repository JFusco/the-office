import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import type { MaintenanceEditorClone } from '../../../src/shared';

/**
 * The editor clone's root identity (#612). The harness names the root, creates it exclusively and writes a random marker
 * in it; the root sits outside the editor's writable roots, so the marker says the path is still this clone's root.
 */
export const identityFile = (editor: Pick<MaintenanceEditorClone, 'root'>) => resolve(editor.root, 'office-editor-clone');

/** The clone root holds this clone's own identity marker, as a regular private file. */
export function ownsRoot(editor: Pick<MaintenanceEditorClone, 'root' | 'identity'>): boolean {
    const stat = lstatSync(identityFile(editor), { throwIfNoEntry: false });
    if (!stat?.isFile() || stat.nlink !== 1) return false;
    try { return readFileSync(identityFile(editor), 'utf8') === editor.identity; } catch { return false; }
}

/** The recorded root is still this clone's: a plain directory at its own physical path that carries its marker. */
export function isRecordedRoot(editor: Pick<MaintenanceEditorClone, 'root' | 'identity'>): boolean {
    const stat = lstatSync(editor.root, { throwIfNoEntry: false });
    let real = '';
    try { real = realpathSync(editor.root); } catch { return false; }
    return !!stat?.isDirectory() && !stat.isSymbolicLink() && real === editor.root && ownsRoot(editor);
}
