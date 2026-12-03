import { lstatSync, realpathSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest, ownedPath } from '../../../store/readback-evidence';
import { offlineNativeEvidence } from '../../../workers/worker-completion';
import { retainedBytes, type RetainedWriter } from './retained-writer';

type EvidenceLevel = 'unavailable' | 'historical-report' | 'sealed-report' | 'terminal-execution';
const bindingShape = z.object({ outputs: z.string(), outputIdentity: z.string() });
const invocation = z.object({ cmd: z.string(), workdir: z.string() });
const terminal = z.object({ exit_code: z.literal(0), session_id: z.null().optional(), output: z.string() });
const textTerminal = /^(?:Chunk ID: [^\n]+\n)?(?:Wall time: [\d.]+ seconds\n)?(?:Process exited with code 0|Exit code: 0)\n(?:Original token count: \d+\n)?(?:Final output|Output):\n([\s\S]*)$/;

function terminalStdout(raw: unknown) {
    let value = raw;
    if (typeof raw === 'string') {
        try { value = JSON.parse(raw); }
        catch { return textTerminal.exec(raw)?.[1]; }
    }
    const parsed = terminal.safeParse(value);
    return parsed.success ? parsed.data.output : undefined;
}

const runnerNames = new Set(['exec_command', 'functions.exec_command']);
const unavailable = { level: 'unavailable' as EvidenceLevel, count: 0, fingerprint: '' };

const pollNames = new Set(['write_stdin', 'functions.write_stdin']);
const sessionId = z.union([z.number().int().nonnegative(), z.string().regex(/^\d+$/)]).transform(String);
const pollInput = z.object({ session_id: sessionId, chars: z.string().default('') });
const running = z.object({ session_id: sessionId, exit_code: z.null().optional(), output: z.string() });
const textRunning = /^(?:Chunk ID: [^\n]+\n)?(?:Wall time: [\d.]+ seconds\n)?Process running with session ID (\d+)\n(?:Original token count: \d+\n)?Output:\n([\s\S]*)$/;
type Native = Pick<ReturnType<typeof offlineNativeEvidence>, 'calls' | 'outputs'>;

function nativeOutput(native: Native, call: Native['calls'][number]) {
    return (native.outputs?.get(call.id) as { output?: unknown } | undefined)?.output;
}

function runningOutput(raw: unknown) {
    let value = raw;
    if (typeof raw === 'string') {
        try { value = JSON.parse(raw); }
        catch {
            const match = textRunning.exec(raw);
            return match && { session_id: match[1], output: match[2] };
        }
    }
    const parsed = running.safeParse(value);
    return parsed.success ? parsed.data : undefined;
}

function polledStdout(native: Native, launch: number, raw: unknown) {
    const started = runningOutput(raw);
    if (!started) return;
    let output = started.output;
    for (let index = launch + 1; index < native.calls.length; index++) {
        const call = native.calls[index], raw = nativeOutput(native, call);
        if (runnerNames.has(call.name) && runningOutput(raw)?.session_id === started.session_id) return;
        if (!pollNames.has(call.name) || typeof call.input !== 'string') continue;
        const poll = pollInput.safeParse(JSON.parse(call.input));
        if (!poll.success || poll.data.session_id !== started.session_id) continue;
        if (poll.data.chars !== '') return;
        const completed = terminalStdout(raw);
        if (completed !== undefined) return output + completed;
        const next = runningOutput(raw);
        if (next?.session_id !== started.session_id) return;
        output += next.output;
    }
}

/** Check the exact command and output. Fresh checks can finish on the launch's own session polls. */
export function terminalCheckCount(
    native: Native, worktree: string, commit: string, files: { path: string; sha256: string }[], commands: string[][],
    allowPolls = false,
) {
    const byPath = new Set<string>();
    for (const [index, call] of native.calls.entries()) {
        if (!runnerNames.has(call.name) || typeof call.input !== 'string') continue;
        try {
            const input = invocation.parse(JSON.parse(call.input));
            if (input.workdir !== worktree) continue;
            const raw = nativeOutput(native, call);
            const output = (terminalStdout(raw) ?? (allowPolls ? polledStdout(native, index, raw) : undefined))?.trim();
            for (const file of files) {
                const quoted = "'" + file.path.replaceAll("'", "'\\''") + "'";
                if (output !== commit + '\n' + file.sha256 + '  -\n' + commit) continue;
                if (commands.some(command => command.length > 0 && command.every(arg => /^[\w./:-]+$/.test(arg)) &&
                    input.cmd === 'git rev-parse HEAD && ' + command.join(' ') + ' > ' + quoted + ' 2>&1 && shasum -a 256 < ' + quoted + ' && git rev-parse HEAD'))
                    byPath.add(file.path);
            }
        } catch { /* Invalid native records do not prove this check. */ }
    }
    return byPath.size;
}

export function historicalChecks(store: Store, job: TicketJob, worker: WorkTime, writer: RetainedWriter | null) {
    const result = writer?.result;
    if (!writer || !result || result.outcome !== 'passed') return unavailable;
    try {
        const evidence = result.evidence.filter(item => item.kind === 'checks' && item.commit === result.commit);
        if (evidence.length === 0 || evidence.length > 32 ||
            new Set(evidence.map(item => item.path)).size !== evidence.length) return unavailable;
        const ticketRoot = resolve(store.dataRoot, 'ticket-work', job.id);
        const binding = bindingShape.safeParse(writer.binding);
        const expectedRoot = worker.writerRouteSha256
            ? resolve(ticketRoot, job.publishedTargets?.length ? 'published-target-' + job.publishedTargets.at(-1)!.id : 'writer-checks-' + worker.id)
            : ticketRoot;
        if (worker.writerRouteSha256) {
            const dir = lstatSync(expectedRoot);
            if (!binding.success || binding.data.outputs !== expectedRoot || !dir.isDirectory() ||
                realpathSync(expectedRoot) !== expectedRoot || dir.uid !== process.getuid?.() || (dir.mode & 0o022) !== 0 ||
                digest(ownedPath(store, expectedRoot)) !== binding.data.outputIdentity) return unavailable;
        }
        const files = evidence.map(item => {
            const suffix = relative(expectedRoot, item.path);
            if (!suffix || suffix === '..' || suffix.startsWith('..' + sep) || resolve(expectedRoot, suffix) !== item.path)
                throw new Error('Check file is outside the bound directory');
            return { kind: item.kind, head: item.commit, file: retainedBytes(store.dataRoot, item.path).file };
        });
        const sealed = !!worker.writerRouteSha256 && isDeepStrictEqual(files, writer.checkSeals);
        if (worker.writerRouteSha256 && !sealed || !sealed && !writer.checkedStep) return unavailable;

        if (sealed && worker.provider === 'codex') {
            try {
                const native = offlineNativeEvidence(store, worker, job.worktree, undefined, true);
                const count = terminalCheckCount(native, job.worktree, result.commit, files.map(item => item.file),
                    store.project.checks?.map(item => item.command) ?? [['pnpm', 'run', 'verify:ci']]);
                if (count > 0) return { level: 'terminal-execution' as EvidenceLevel, count, fingerprint: digest([files, native.file]) };
            } catch { /* Sealed file identity alone remains historical reporting. */ }
        }
        return { level: (sealed ? 'sealed-report' : 'historical-report') as EvidenceLevel, count: files.length, fingerprint: digest(files) };
    } catch {
        return unavailable;
    }
}
