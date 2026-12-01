import { closeSync, fsyncSync, lstatSync, mkdirSync, openSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';
import type { Store } from '../../store/store';
import type { SupplyEvidence } from '../dependencies/proposal-supply';
import { digest, objectId, pathInTree, plainPath, privateFile, sha256 } from './policy';

export interface VerificationIdentity { attemptId: string; branch: string; base: string; head: string; policyDigest: string }
export interface VerificationReadback extends VerificationIdentity { artifactSha256: string; runId?: string }
const Supply = z.object({ acceptancePolicyDigest: sha256, policyDigest: sha256, inputsDigest: sha256,
    bundleDigest: sha256, indexDigest: sha256, metadataDigest: sha256, contentDigest: sha256, materializationPolicyDigest: sha256,
    expiresAt: z.string().refine(value => Number.isFinite(Date.parse(value))),
    materializationProof: z.object({ modulesDigest: sha256, outputDigest: sha256, isolationDigest: sha256,
        native: z.object({ key: z.string().min(1).max(256), relativeOutput: z.string().max(1024).refine(pathInTree),
            digest: sha256, outputDigest: sha256, isolationDigest: sha256,
            consumer: z.object({ checkId: z.string().regex(/^[a-z0-9-]{1,50}$/), argument: z.string().min(1).max(1032) }).strict(),
        }).strict().optional(),
    }).strict(),
}).strict();
const Check = z.object({ id: z.string().regex(/^[a-z0-9-]{1,50}$/), outputSha256: sha256 }).strict();
const Receipt = z.object({ version: z.literal(1), outcome: z.literal('passed'),
    runId: z.string().min(1).max(4096), attemptId: z.string().min(1).max(4096), branch: z.string().min(1).max(1024), base: objectId, head: objectId,
    tree: objectId, policyDigest: sha256, messageSha256: sha256, deltaSha256: sha256,
    supply: Supply, checks: z.array(Check).min(3).max(66) }).strict();
export type VerificationCheck = z.infer<typeof Check>;
export type VerificationReceipt = Omit<z.infer<typeof Receipt>, 'supply'> & { supply: SupplyEvidence };
export interface BoundMaintenanceVerification extends VerificationReceipt {
    artifactSha256: string;
    /** Private evidence and Git repository owned by Harness. Product branch handback retains this binding. */
    quarantineGitDir: string;
}
const MAX_RECEIPT = 256 * 1024;
export const MAX_CHECK_OUTPUT = 4 * 1024 * 1024;
export const MAX_TOTAL_OUTPUT = 32 * 1024 * 1024;

function assertOwnerDirectory(path: string): void {
    const stat = lstatSync(path);
    if (!plainPath(path) || !stat.isDirectory() || stat.uid !== process.getuid?.() || (stat.mode & 0o077) !== 0)
        throw new Error('Maintenance quarantine is not a private Harness directory');
}

export function verificationRoot(store: Pick<Store, 'dataRoot'>, create = false): string {
    const root = resolve(realpathSync(store.dataRoot), 'maintenance-v2');
    if (create) mkdirSync(root, { mode: 0o700, recursive: true });
    assertOwnerDirectory(root);
    return root;
}

export function verificationPaths(store: Pick<Store, 'dataRoot'>, identity: VerificationIdentity, create = false) {
    const parent = resolve(verificationRoot(store, create), 'quarantine');
    if (create) mkdirSync(parent, { mode: 0o700, recursive: true });
    assertOwnerDirectory(parent);
    const root = resolve(parent, digest(JSON.stringify([identity.attemptId, identity.head])));
    const layout = { root, repository: resolve(root, 'repository'), receipt: resolve(root, 'receipt.json'),
        checks: resolve(root, 'checks') };
    if (create) {
        mkdirSync(root, { mode: 0o700 });
        mkdirSync(layout.repository, { mode: 0o700 });
        mkdirSync(layout.checks, { mode: 0o700 });
    }
    for (const path of [root, layout.repository, layout.checks]) assertOwnerDirectory(path);
    return layout;
}

export function sealFile(path: string, bytes: Buffer): void {
    const file = openSync(path, 'wx', 0o600);
    try { writeFileSync(file, bytes); fsyncSync(file); }
    finally { closeSync(file); }
}

export function sealVerificationReceipt(path: string, receipt: VerificationReceipt): string {
    Receipt.parse(receipt);
    const bytes = Buffer.from(`${JSON.stringify(receipt)}\n`);
    sealFile(path, bytes);
    return digest(bytes);
}

/** Synchronous, read-only evidence check for the caller's authority guard. It cannot advance a branch. */
export function readBoundVerificationReceipt(store: Pick<Store, 'dataRoot'>,
    expected: VerificationReadback): BoundMaintenanceVerification {
    const layout = verificationPaths(store, expected);
    const bytes = privateFile(layout.receipt, MAX_RECEIPT);
    if (digest(bytes) !== expected.artifactSha256) throw new Error('Maintenance acceptance receipt digest changed');
    const receipt = Receipt.parse(JSON.parse(bytes.toString('utf8')));
    if ((expected.runId !== undefined && receipt.runId !== expected.runId) || receipt.attemptId !== expected.attemptId ||
        receipt.branch !== expected.branch || receipt.base !== expected.base ||
        receipt.head !== expected.head || receipt.policyDigest !== expected.policyDigest || receipt.supply.acceptancePolicyDigest !== expected.policyDigest)
        throw new Error('Maintenance acceptance receipt names a different attempt, proposal or policy');
    const seen = new Set<string>();
    let total = 0;
    for (const check of receipt.checks) {
        if (seen.has(check.id)) throw new Error('Maintenance acceptance has repeated check evidence');
        seen.add(check.id);
        const output = privateFile(resolve(layout.checks, `${check.id}.json`), MAX_CHECK_OUTPUT);
        total += output.length;
        if (total > MAX_TOTAL_OUTPUT || digest(output) !== check.outputSha256)
            throw new Error('Maintenance acceptance check evidence changed');
    }
    return { ...receipt, artifactSha256: expected.artifactSha256, quarantineGitDir: layout.repository };
}
