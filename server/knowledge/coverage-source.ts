import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { checkInstructionInventory } from './instruction-coverage';
import type { Lesson } from '../../src/contracts/knowledge';

function read(store: Store, execute: typeof command, resource: string, ...flags: string[]) {
    return execute('gh', ['api', 'repos/' + store.project.repository + '/' + resource, ...flags],
        { cwd: store.project.repo, readOnly: true, timeout: 60000 });
}

export async function coverageHead(store: Store, execute: typeof command) {
    const head = (await read(store, execute, 'commits/' + encodeURIComponent(store.project.target), '--jq', '.sha')).trim();
    if (!/^[a-f0-9]{40}$/.test(head)) throw Error('Could not verify the target revision');
    return head;
}

export async function checkExistingWork(store: Store, execute: typeof command, lesson: Lesson) {
    const pages = JSON.parse(await read(store, execute, 'issues?state=all&per_page=100', '--paginate', '--slurp'));
    if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page))) throw Error('Incomplete issue inventory');
    checkInstructionInventory(store.project.repository, lesson, pages.flat());
}

/** Verify the citation against the provider, never against a worker checkout. Discard the excerpt. */
export async function verifyCitation(store: Store, execute: typeof command, head: string, path: string, line: number, quote: string) {
    if (!/^[\w./-]+$/.test(path) || path.split('/').some(part => !part || part === '.' || part === '..') ||
        !Number.isSafeInteger(line) || line < 1 || quote.trim().length < 12) return false;
    const file = JSON.parse(await read(store, execute, 'contents/' + path + '?ref=' + head));
    if (file.type !== 'file' || file.path !== path || file.encoding !== 'base64' || typeof file.content !== 'string') return false;
    return Buffer.from(file.content, 'base64').toString('utf8').split(/\r?\n/)[line - 1]?.trim() === quote.trim();
}
