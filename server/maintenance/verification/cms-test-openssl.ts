import { lstatSync, realpathSync } from 'node:fs';
import { z } from 'zod';
import { protectedFileDigest } from '../dependencies/protected-files';
import { cmsAggregateLeaves } from './cms-aggregate';
import { cmsDispatchInputsForBase } from './cms-release-dispatch';
import type { MaintenanceVerificationPolicy } from './policy';

const file = '/System/Library/OpenSSL/openssl.cnf';
const sha256 = '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa';
const parents = ['/', '/System', '/System/Library', '/System/Library/OpenSSL'];
export const CmsTestOpenSsl = z.object({
    path: z.literal(file), sha256: z.literal(sha256),
    node: z.object({ path: z.string(), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).strict(),
}).strict();

/** This host file is part of the qualified process environment solely during the landed CMS test. */
export function recheckCmsTestOpenSsl(policy: MaintenanceVerificationPolicy) {
    const pin = policy.cmsTestOpenSsl;
    if (!pin) return;
    const leaf = [...cmsAggregateLeaves(policy).values()].find(item => item.script === 'test');
    if (!CmsTestOpenSsl.safeParse(pin).success || !cmsDispatchInputsForBase(policy.base) || !leaf ||
        leaf.step.program !== pin.node.path || !policy.executables.some(p => p.path === pin.node.path && p.sha256 === pin.node.sha256) ||
        policy.readRoots.some(root => root === '/' || file === root || file.startsWith(root + '/')) ||
        [...policy.trustedFiles, ...policy.executables].some(p => p.path === file))
        throw new Error('Stock OpenSSL configuration requires the exact CMS test and its phase-only read');
    for (const parent of parents) {
        const st = lstatSync(parent);
        if (realpathSync(parent) !== parent || !st.isDirectory() || st.uid !== 0 || (st.mode & 0o022))
            throw new Error('Stock OpenSSL configuration has an untrusted ancestor');
    }
    const st = lstatSync(file);
    if (!st.isFile() || st.uid !== 0 || st.nlink !== 1 || (st.mode & 0o7777) !== 0o644 || st.size !== 9390 ||
        protectedFileDigest(file, 9390) !== pin.sha256)
        throw new Error('Stock OpenSSL configuration differs from its approved identity');
    return leaf.step;
}

export function cmsTestOpenSslRules(policy: MaintenanceVerificationPolicy,
    phase?: { entrypoint: string; stepId?: string; args?: readonly string[] }): string {
    if (!policy.cmsTestOpenSsl || !phase?.stepId) return '';
    const leaf = cmsAggregateLeaves(policy).get(phase.stepId);
    if (leaf?.script !== 'test') return '';
    const step = recheckCmsTestOpenSsl(policy);
    if (!step || phase.entrypoint !== step.program || JSON.stringify(phase.args) !== JSON.stringify(step.args))
        throw new Error('Stock OpenSSL configuration requires the exact authored CMS test command');
    const metadata = parents.concat(file).map(path => `(literal ${JSON.stringify(path)})`).join(' ');
    return `(allow file-read-metadata ${metadata})(allow file-read-data (literal ${JSON.stringify(file)}))`;
}
