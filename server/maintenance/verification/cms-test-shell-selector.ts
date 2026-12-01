import { lstatSync, readlinkSync, realpathSync } from 'node:fs';
import { z } from 'zod';
import { protectedFileDigest } from '../dependencies/protected-files';
import { cmsAggregateLeaves } from './cms-aggregate';
import { cmsDispatchInputsForBase } from './cms-release-dispatch';
import type { HostProfilePhase } from './host-controls';
import type { MaintenanceVerificationPolicy } from './policy';

const selector = '/private/var/select/sh';
const shell = '/bin/sh';
const target = '/bin/bash';
const parents = ['/', '/private', '/private/var', '/private/var/select'];
export const CmsTestShellSelector = z.object({
    path: z.literal(selector), target: z.literal(target),
    shellSha256: z.literal('523408f21ffe09778e70c2b6dce65904cde0d326bfb5bd4134a382fcd425c274'),
    targetSha256: z.literal('0a04cf6417c3e21bd3a8e98430ae4ee658e23ec5f2724119a0ca25f5ba41e3be'),
}).strict();

/** Both executables already belong to the baseline. This selector adds one symlink read. */
export function recheckCmsTestShellSelector(policy: MaintenanceVerificationPolicy) {
    const pin = policy.cmsTestShellSelector;
    if (!pin) return;
    const leaf = [...cmsAggregateLeaves(policy).values()].find(item => item.script === 'test');
    if (!CmsTestShellSelector.safeParse(pin).success || !cmsDispatchInputsForBase(policy.base) || !leaf ||
        policy.readRoots.some(root => root === '/' || selector === root || selector.startsWith(root + '/')) ||
        [...policy.executables, ...policy.trustedFiles].some(p => p.path === selector))
        throw new Error('Shell selector requires the landed CMS test and a phase-only read');
    for (const path of [...parents, '/bin']) {
        const stat = lstatSync(path);
        if (realpathSync(path) !== path || !stat.isDirectory() || stat.uid !== 0 || (stat.mode & 0o022))
            throw new Error('CMS shell selector has an untrusted ancestor');
    }
    const link = lstatSync(selector);
    if (!link.isSymbolicLink() || link.uid !== 0 || link.nlink !== 1 || readlinkSync(selector) !== target ||
        realpathSync(selector) !== target)
        throw new Error('CMS shell selector no longer identifies the approved shell');
    for (const [path, sha256] of [[shell, pin.shellSha256], [target, pin.targetSha256]]) {
        const stat = lstatSync(path);
        if (!policy.executables.some(p => p.path === path && p.sha256 === sha256) || stat.uid !== 0 ||
            !(stat.mode & 0o100) || (stat.mode & 0o7022) || protectedFileDigest(path, 32 * 1024 * 1024) !== sha256)
            throw new Error('CMS shell executable differs from its existing protected pin');
    }
    return leaf.step;
}

export function cmsTestShellSelectorRules(policy: MaintenanceVerificationPolicy, phase?: HostProfilePhase) {
    if (!policy.cmsTestShellSelector || !phase?.stepId || cmsAggregateLeaves(policy).get(phase.stepId)?.script !== 'test') return '';
    const step = recheckCmsTestShellSelector(policy);
    if (!step || phase.entrypoint !== step.program || JSON.stringify(phase.args) !== JSON.stringify(step.args))
        throw new Error('CMS shell selector requires the exact authored test command');
    const metadata = [...parents, selector].map(path => `(literal ${JSON.stringify(path)})`).join(' ');
    return `(allow file-read-metadata ${metadata})(allow file-read-data (literal ${JSON.stringify(selector)}))`;
}
