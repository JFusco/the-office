import { lstatSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../../store/store';
import { ProposalVerificationHold, ProposalVerificationRejected } from './disposition';
import { digest, privateFile } from './policy';
import { sealFile, verificationPaths, type VerificationIdentity } from './receipt';

const present = (path: string) => lstatSync(path, { throwIfNoEntry: false }) !== undefined;
const code = (error: unknown) => (error as NodeJS.ErrnoException)?.code;

export function openVerificationAttempt(store: Pick<Store, 'dataRoot'>, identity: VerificationIdentity, runId: string) {
    let quarantine: ReturnType<typeof verificationPaths>, fresh = false;
    try { quarantine = verificationPaths(store, identity, true); fresh = true; }
    catch (error) {
        if (code(error) !== 'EEXIST') throw error;
        try { quarantine = verificationPaths(store, identity); }
        catch (cause) { throw new ProposalVerificationHold('reconcile', 'The incomplete quarantine requires reconciliation', cause); }
    }
    const wait = resolve(quarantine.root, 'supply-wait.json');
    const active = resolve(quarantine.root, 'verification-active');
    const rejected = resolve(quarantine.root, 'rejected.json');
    const exact = JSON.stringify({ ...identity, runId });
    if (present(quarantine.receipt)) {
        try { return { quarantine, fresh: false, completed: digest(privateFile(quarantine.receipt, 256 * 1024)) } as const; }
        catch (cause) { throw new ProposalVerificationHold('reconcile', 'The sealed attempt cannot be read back', cause); }
    }
    if (present(rejected)) {
        const previous = JSON.parse(privateFile(rejected, 16 * 1024).toString('utf8'));
        if (previous.binding !== exact || typeof previous.reason !== 'string')
            throw new ProposalVerificationHold('reconcile', 'The saved verification refusal has another binding');
        throw new ProposalVerificationRejected(previous.reason);
    }
    if (!fresh && (!present(wait) || privateFile(wait, 16 * 1024).toString('utf8') !== exact))
        throw new ProposalVerificationHold('reconcile', 'The incomplete verification has no exact resumable supply wait');
    try { sealFile(active, Buffer.from(exact)); }
    catch (error) {
        if (code(error) !== 'EEXIST') throw error;
        throw new ProposalVerificationHold('reconcile', 'The original maintenance verification may still own this quarantine', error);
    }
    return { quarantine, fresh, completed: undefined,
        suspendForSupply() {
            if (!present(wait)) sealFile(wait, Buffer.from(exact));
            unlinkSync(active);
        },
        reject(reason: string) {
            sealFile(rejected, Buffer.from(JSON.stringify({ binding: exact, reason })));
        },
    } as const;
}
