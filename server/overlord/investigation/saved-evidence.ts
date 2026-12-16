import { randomUUID } from 'node:crypto';
import { appendFileSync, closeSync, constants, fstatSync, fsyncSync, ftruncateSync, openSync, readSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { redactEvidence } from '../../incidents/redact-evidence';
import { digest } from '../repair-case';
import { requestedTools } from './read-plan';
import type { Entry } from './journal';

export type Note = Record<string, unknown>;
export const clean = (text: string, data: string) => redactEvidence(text.replaceAll(data, '<office>').replaceAll(homedir(), '<home>'));

/** Stream the log once per wake, holding at most one outstanding row plus the input block. */
function* records(fd: number, length: number) {
    let offset = 0;
    const parts: Buffer[] = [];
    while (offset < length) {
        const chunk = Buffer.alloc(Math.min(length - offset, 65536));
        const read = readSync(fd, chunk, 0, chunk.length, offset);
        if (!read) throw Error('Investigation log changed');
        offset += read;
        let from = 0;
        for (let end = chunk.indexOf(10); end >= 0 && end < read; end = chunk.indexOf(10, from)) {
            parts.push(chunk.subarray(from, end));
            yield { bytes: Buffer.concat(parts), complete: true };
            parts.length = 0;
            from = end + 1;
        }
        if (from < read) parts.push(chunk.subarray(from, read));
    }
    if (parts.length) yield { bytes: Buffer.concat(parts), complete: false };
}

function preserveTail(dir: string, bytes: Buffer) {
    const saved = openSync(join(dir, 'incomplete-' + randomUUID() + '.jsonl'), 'wx', 0o600);
    try {
        writeFileSync(saved, bytes);
        fsyncSync(saved);
    } finally { closeSync(saved); }
    const parent = openSync(dir, 'r');
    try { fsyncSync(parent); }
    finally { closeSync(parent); }
}

/** One append is the complete checkpoint, including any large output. The in-memory index
 * holds byte ranges in the private log for the current evidence scope. */
export function savedEvidence(dir: string, data: string, repository: string, entry: Entry, current = () => false) {
    const scopeFor = (evidence: string) => digest([repository, entry.work, entry.id, entry.episode, evidence, entry.release]);
    const scope = scopeFor(entry.evidence);
    const checkpointScope = scopeFor(entry.turn?.evidence ?? entry.evidence);
    const checkpoint = new Set(entry.turn ? [entry.turn.request, ...Object.values(entry.turn.tools).flatMap(tool =>
        tool.result ? [tool.result] : [])] : []);
    const fd = openSync(join(dir, 'turns.jsonl'), constants.O_RDWR | constants.O_CREAT | constants.O_APPEND | constants.O_NOFOLLOW | constants.O_NONBLOCK, 0o600);
    const index = new Map<string, { start: number; size: number; legacyView?: (row: Note) => Note }>();
    const notes: Note[] = [];
    const snapshots = new Map<unknown, Note>();
    const earlier = new Map<string, { id: unknown; unknown: Set<string> }>();
    const requests = new WeakMap<Note, string>();
    // Only verified rows for this scope reach observe. Legacy requests are associated by position.
    const currentRequests = new Map<unknown, string>();
    const largeResults: { id: unknown; tool: unknown; saved: string; request?: string }[] = [];
    const directory = 'saved:results:' + scope + ':';
    const sanitize = (value: Note): Note => JSON.parse(JSON.stringify(value,
        (_, item) => typeof item === 'string' ? clean(item, data) : item));
    let position = 0;
    function observeWorkspace(note: Note, rowScope: string | undefined) {
        const { name, commit, ref, unavailable, id } = note;
        if (name === 'project' || name === 'office') {
            snapshots.set(name, { name, commit, ref, unavailable, legacy: note.legacy });
        }
        // The private folder is reused for the same episode and release. Carry only
        // identities of outstanding operations from prior evidence scopes.
        if (rowScope === undefined || rowScope === scope) return;
        const key = JSON.stringify([rowScope, id]);
        if (note.kind === 'request') {
            earlier.set(key, { id, unknown: new Set(requestedTools(note)) });
        } else if (note.kind === 'result' && typeof note.tool === 'string') {
            earlier.get(key)?.unknown.delete(note.tool);
        }
    }
    // Read validated historical records in place using references derived from the current scope.
    function historicalRequest(row: Note) {
        const { id, command, read, finding, next, session, model } = row;
        return { kind: 'source', key: 'legacy-request', value: sanitize({ id, command, read, finding, next, session, model, legacy: true }) };
    }
    function historicalResult(row: Note, id: string) {
        return sanitize({ kind: 'result', legacy: true, id, tool: row.tool, output: row.output, error: row.error });
    }
    function observe(note: Note, hash: string, size: number, legacy?: { view: (row: Note) => Note; request?: string }) {
        index.set(hash, { start: position, size, legacyView: legacy?.view });
        observeWorkspace(note, scope);
        if (note.kind === 'source') return;
        const { output, error, stderr, command, read, finding, next, ...rest } = note;
        const ref = { saved: 'saved:' + hash + ':0' };
        const large = (value: unknown): value is string => typeof value === 'string' && Buffer.byteLength(JSON.stringify(value)) > 1600;
        const view = (value: unknown) => large(value)
            ? { ...ref, length: value.length } : value;
        const projected = { ...rest, output: view(output), error: view(error), stderr: view(stderr), command: view(command),
            read: view(read), finding: view(finding), next: view(next) };
        notes.push(projected);
        if (note.kind === 'request') {
            requests.set(projected, ref.saved);
            currentRequests.set(note.id, ref.saved);
        }
        if (note.kind === 'result' && [output, error, stderr].some(large)) {
            largeResults.push({ id: note.id, tool: note.tool, saved: ref.saved, request: legacy ? legacy.request : currentRequests.get(note.id) });
        }
    }
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile() || stat.nlink !== 1 || stat.uid !== process.getuid?.() || stat.mode & 0o077) throw Error('Private log required');
        let tail: Buffer | undefined;
        let legacy: { request: Note; pending: Set<string> } | undefined;
        for (const { bytes, complete } of records(fd, stat.size)) {
            if (!complete) {
                tail = bytes;
                break;
            }
            const row = JSON.parse(bytes.toString('utf8'));
            if (row.scope === undefined) {
                if (['hash', 'note', 'page', 'status', 'saved', 'kind'].some(key => key in row))
                    throw Error('Invalid historical investigation record');
                if (row.tool === 'command' || row.tool === 'read') {
                    if (!legacy?.pending.delete(row.tool) ||
                        typeof row.output !== 'string' && typeof row.error !== 'string' ||
                        [row.output, row.error].some(v => v !== undefined && typeof v !== 'string'))
                        throw Error('Unmatched historical investigation result');
                    const id = String(legacy.request.id);
                    const view = (row: Note) => historicalResult(row, id);
                    const note = view(row);
                    observe(note, digest([scope, note]), bytes.length, { view, request: requestReference(legacy.request) });
                } else if (row.name === 'project' || row.name === 'office') {
                    legacy = undefined;
                    observeWorkspace(sanitize({ name: row.name, commit: row.commit, ref: row.ref,
                        unavailable: row.unavailable, legacy: true }), undefined);
                } else if (typeof row.id === 'string' && typeof row.command === 'string' &&
                    (row.read === undefined || typeof row.read === 'string')) {
                    const source = historicalRequest(row), hash = digest([scope, source]);
                    observe(source, hash, bytes.length, { view: historicalRequest });
                    requests.set(source.value, 'saved:' + hash + ':0');
                    legacy = { request: source.value, pending: new Set(['command', 'read'].filter(key => row[key])) };
                    notes.push(source.value);
                } else throw Error('Invalid historical investigation record');
            } else {
                legacy = undefined;
                if (typeof row.scope !== 'string' || !row.note || typeof row.note !== 'object' ||
                    row.hash !== digest([row.scope, row.note])) throw Error('Investigation evidence changed');
                if (row.scope === checkpointScope) checkpoint.delete('saved:' + row.hash + ':0');
                if (row.scope === scope) observe(row.note, row.hash, bytes.length);
                else observeWorkspace(row.note, row.scope);
            }
            position += bytes.length + 1;
        }
        if (checkpoint.size) throw Error('Missing investigation checkpoint');
        if (tail) {
            if (!position || !current()) throw Error('Incomplete investigation record');
            preserveTail(dir, tail);
            if (!current() || fstatSync(fd).size !== stat.size) throw Error('Investigation log changed');
            ftruncateSync(fd, position);
            fsyncSync(fd);
        }
    } catch (error) {
        closeSync(fd);
        throw error;
    }
    function save(value: Note) {
        const note = sanitize(value), hash = digest([scope, note]);
        if (!index.has(hash)) {
            if (fstatSync(fd).size !== position) throw Error('Investigation log changed');
            const bytes = Buffer.from(JSON.stringify({ scope, hash, note }) + '\n');
            appendFileSync(fd, bytes);
            fsyncSync(fd);
            observe(note, hash, bytes.length - 1);
            position += bytes.length;
        }
        return 'saved:' + hash + ':0';
    }
    function read(query: string) {
        if (query.startsWith(directory)) {
            const cursor = query.slice(directory.length);
            const offset = Number(cursor);
            if (!/^(0|[1-9]\d{0,8})$/.test(cursor) || offset >= largeResults.length) throw Error('Unknown evidence');
            const end = offset + 12;
            return { offset, text: JSON.stringify(largeResults.slice(offset, end)),
                next: end < largeResults.length ? directory + end : null };
        }
        const match = /^saved:([a-f0-9]{64}):(0|[1-9]\d{0,8})$/.exec(query);
        const range = match && index.get(match[1]);
        if (!match || !range) throw Error('Unknown evidence');
        const { size, start } = range, bytes = Buffer.alloc(size);
        if (readSync(fd, bytes, 0, size, start) !== size) throw Error('Missing evidence');
        const row = JSON.parse(bytes.toString('utf8'));
        const note = range.legacyView ? range.legacyView(row) : row.note;
        if (!range.legacyView && (row.scope !== scope || row.hash !== match[1]) ||
            digest([scope, note]) !== match[1]) throw Error('Evidence changed');
        // Only text is paged. The enclosing record is always complete and states where to continue.
        const text = typeof note.output === 'string' && !note.error && !note.stderr ? note.output : JSON.stringify(note);
        const offset = Number(match[2]);
        if (offset >= text.length || /[\uDC00-\uDFFF]/.test(text[offset])) throw Error('Invalid offset');
        let end = Math.min(offset + 2400, text.length);
        if (end < text.length && /[\uDC00-\uDFFF]/.test(text[end])) end--;
        return { offset, text: text.slice(offset, end), next: end < text.length ? 'saved:' + match[1] + ':' + end : null };
    }
    function requestReference(note: Note) {
        return requests.get(note);
    }
    return { started: position > 0, notes, get snapshots() { return [...snapshots.values()]; },
        priorMissing: [...earlier.values()].filter(row => row.unknown.size).map(({ id, unknown }) => ({ id, unknown: [...unknown] })),
        resultDirectory: () => largeResults.length ? directory + '0' : undefined,
        requestReference, save, read, sanitize, close: () => closeSync(fd) };
}

export type EvidenceLog = ReturnType<typeof savedEvidence>;
