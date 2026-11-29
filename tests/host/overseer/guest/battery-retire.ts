// Retirement of one battery allocation (#808, TDN-SCRATCH). A fixture-owned control holds both exact
// disk files, so a listing that sees it on both proves the listing can see a holder. A bounded
// `lsof -a -u <uid>` on the two files must then show no other holder. Only after a safe settlement
// is the fixture's own runner folder removed, and both files and the run folder must be gone. An
// unresolved settlement keeps the allocation for inspection.
import { execFile, spawn } from 'node:child_process';
import { closeSync, constants, lstatSync, openSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { assertOwnedDirectory, runnerUid } from '../../../../server/overseer/run-directories';
import type { FileIdentity } from './battery-observe';

export const LSOF = '/usr/sbin/lsof';
export const LISTING_TIMEOUT_MS = 10_000;

export interface RetireInput {
    readonly runner: string;
    readonly runRoot: string;
    readonly packet: { readonly path: string; readonly identity: FileIdentity };
    readonly scratch: { readonly path: string; readonly identity: FileIdentity };
    /** False when the teardown left a survivor or an unconfirmed exit: keep the allocation. */
    readonly settled: boolean;
}

export interface RetireResult {
    readonly listing: 'ok' | 'failed';
    readonly controlSeesBoth: boolean;
    readonly others: number;
    readonly identities: boolean;
    readonly removalDone: boolean;
    readonly absent: boolean | null;
    readonly detail: string | null;
}

/** `lsof -F pn` output as the PIDs holding each named file. */
export function holders(output: string): Map<number, Set<string>> {
    const found = new Map<number, Set<string>>();
    let pid: number | null = null;
    for (const line of output.split('\n')) {
        if (line.startsWith('p')) { pid = Number(line.slice(1)); if (Number.isSafeInteger(pid)) found.set(pid, found.get(pid) ?? new Set()); else pid = null; }
        else if (line.startsWith('n') && pid !== null) found.get(pid)!.add(line.slice(1));
    }
    return found;
}

const list = (files: readonly string[]) => new Promise<{ ok: boolean; stdout: string }>(done => {
    execFile(LSOF, ['-a', '-u', String(process.geteuid!()), '-Fpn', '--', ...files], { timeout: LISTING_TIMEOUT_MS, maxBuffer: 1 << 20, env: { LC_ALL: 'C' } },
        (error, stdout) => done({ ok: !error, stdout: String(stdout) }));
});

const sameIdentity = (path: string, expected: FileIdentity, uid: number, stat: typeof lstatSync) => {
    try {
        const info = stat(path);
        return info.isFile() && info.uid === uid && info.dev === expected.dev && info.ino === expected.ino && info.nlink === 1;
    } catch { return false; }
};

export async function retireAllocation(input: RetireInput, listing: (files: readonly string[], controlPid: number) => ReturnType<typeof list> = list, stat = lstatSync, remove = rmSync): Promise<RetireResult> {
    const { runner, runRoot, packet, scratch } = input;
    const files = [packet.path, scratch.path], uid = runnerUid({ uid: process.geteuid?.() });
    const disksMatch = () => sameIdentity(packet.path, packet.identity, uid, stat) && sameIdentity(scratch.path, scratch.identity, uid, stat);
    const identities = disksMatch();
    const base = { listing: 'failed' as const, controlSeesBoth: false, others: 0, identities, removalDone: false, absent: null };
    if (!input.settled) return { ...base, detail: 'the service settlement is unresolved' };
    if (!identities || dirname(runRoot) !== join(runner, 'runs') || packet.path !== join(runRoot, 'packet.img') || scratch.path !== join(runRoot, 'scratch.img'))
        return { ...base, detail: 'a disk file is no longer the allocation' };
    const checkOwner = () => {
        assertOwnedDirectory(runner, uid, 'not-writable');
        assertOwnedDirectory(dirname(runRoot), uid, 'private');
        assertOwnedDirectory(runRoot, uid, '0700');
    };
    const fds: number[] = [];
    let control;
    try {
        checkOwner();
        for (const path of files) fds.push(openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW));
        control = spawn('/bin/sleep', ['30'], { stdio: ['ignore', 'ignore', 'ignore', ...fds], env: {} });
    } catch (error) { return { ...base, detail: (error as Error).message }; }
    finally { fds.forEach(fd => closeSync(fd)); }
    const exited = new Promise<void>(done => control.once('exit', () => done()));
    let result: { ok: boolean; stdout: string };
    try {
        await new Promise<void>((done, fail) => { control.once('spawn', () => done()); control.once('error', fail); });
        result = await listing(files, control.pid!);
    } catch (error) { return { ...base, detail: (error as Error).message }; }
    finally {
        if (control.pid && control.exitCode === null && control.signalCode === null) {
            control.kill('SIGTERM');
            let timer: ReturnType<typeof setTimeout> | undefined;
            await Promise.race([exited, new Promise<void>(done => { timer = setTimeout(done, 5000); })]);
            clearTimeout(timer);
        }
    }
    const held = holders(result.stdout);
    const controlSeesBoth = files.every(path => held.get(control.pid!)?.has(path) === true);
    const others = [...held].filter(([pid, names]) => pid !== control.pid && files.some(path => names.has(path))).length;
    const listed = { ...base, listing: result.ok ? 'ok' as const : 'failed' as const, controlSeesBoth, others };
    if (control.exitCode === null && control.signalCode === null) return { ...listed, listing: 'failed', detail: 'the control did not exit' };
    if (!result.ok || !controlSeesBoth || others > 0) return { ...listed, detail: 'the allocation is kept: its retirement is not safe' };
    try {
        checkOwner();
        if (!disksMatch()) return { ...listed, identities: false, detail: 'a disk file changed owner or identity before removal' };
        remove(runner, { recursive: true, force: false });
    } catch (error) { return { ...listed, detail: (error as Error).message }; }
    let absent: boolean | null = true;
    const faults: string[] = [];
    for (const path of [...files, runRoot]) {
        try { stat(path); absent = false; faults.push(`${path} still exists`); }
        catch (error) {
            const code = (error as NodeJS.ErrnoException).code;
            if (code !== 'ENOENT') {
                if (absent !== false) absent = null;
                faults.push(`cannot verify ${path}: ${code ?? 'unknown error'}`);
            }
        }
    }
    return { ...listed, removalDone: true, absent, detail: faults.length ? faults.join(', ') : null };
}
