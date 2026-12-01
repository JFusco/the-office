import { beforeEach, expect, it, vi } from 'vitest';
import { cmsDispatchBase, cmsDispatchInputs } from '../../../../server/maintenance/verification/cms-release-dispatch';
import { CmsTestShellSelector, cmsTestShellSelectorRules, recheckCmsTestShellSelector } from '../../../../server/maintenance/verification/cms-test-shell-selector';
import { fixturePolicy } from './cms-aggregate-support';

const host = vi.hoisted(() => ({
    link: '/private/var/select/sh', target: '/bin/bash', altered: '', writableParent: false, linked: false,
    shellSha256: '523408f21ffe09778e70c2b6dce65904cde0d326bfb5bd4134a382fcd425c274',
    targetSha256: '0a04cf6417c3e21bd3a8e98430ae4ee658e23ec5f2724119a0ca25f5ba41e3be',
}));
vi.mock('node:fs', async orig => ({
    ...await orig<typeof import('node:fs')>(),
    realpathSync: (path: string) => path === host.link ? host.target : path,
    readlinkSync: () => host.target,
    lstatSync: (path: string) => ({
        isDirectory: () => ![host.link, '/bin/sh', '/bin/bash'].includes(path),
        isSymbolicLink: () => path === host.link, uid: 0, mode: host.writableParent && path === '/private/var' ? 0o775 : 0o755,
        nlink: host.linked && path === host.link ? 2 : 1,
    }),
}));
vi.mock('../../../../server/maintenance/dependencies/protected-files', async orig => ({
    ...await orig<typeof import('../../../../server/maintenance/dependencies/protected-files')>(),
    protectedFileDigest: (path: string) => path === host.altered ? '' : path === '/bin/sh' ? host.shellSha256 : host.targetSha256,
}));
beforeEach(() => { Object.assign(host, { target: '/bin/bash', altered: '', writableParent: false, linked: false }); });
function fixture() {
    const policy = fixturePolicy('verify:ci');
    policy.base = cmsDispatchBase;
    policy.baselineFiles = policy.baselineFiles.filter(p => !Object.hasOwn(cmsDispatchInputs, p.path))
        .concat(Object.entries(cmsDispatchInputs).map(([path, sha256]) => ({ path, sha256 })));
    for (const pin of policy.executables) {
        if (pin.path === '/bin/sh') pin.sha256 = host.shellSha256;
        if (pin.path === '/bin/bash') pin.sha256 = host.targetSha256;
    }
    const pin = CmsTestShellSelector.parse({ path: host.link, target: '/bin/bash',
        shellSha256: host.shellSha256, targetSha256: host.targetSha256 });
    const step = policy.checks.find(s => s.id === 'test')!;
    return { policy, pin, phase: { entrypoint: step.program, args: step.args, stepId: step.id } };
}
it('grants the selected read only for the exact CMS command and adds no executable or subtree', () => {
    const { policy, phase, pin } = fixture();
    expect(cmsTestShellSelectorRules(policy, phase)).toBe('');
    policy.cmsTestShellSelector = pin;
    const rule = cmsTestShellSelectorRules(policy, phase);
    expect(rule).toContain('(allow file-read-data (literal "/private/var/select/sh"))');
    expect(rule).not.toMatch(/subpath|allow process|file-write|file-map|network/);
    expect(cmsTestShellSelectorRules(policy, { ...phase, stepId: 'validate' })).toBe('');
    expect(() => cmsTestShellSelectorRules(policy, { ...phase, args: [] })).toThrow(/exact authored/);
});
it.each(['target', 'parent', 'alias', 'shell', 'bash', 'executable grant', 'overlap'] as const)(
    'refuses a changed binding at read-back: %s', change => {
        const { policy, pin } = fixture();
        policy.cmsTestShellSelector = pin;
        if (change === 'target') host.target = '/other/shell';
        if (change === 'parent') host.writableParent = true;
        if (change === 'alias') host.linked = true;
        if (change === 'shell') host.altered = '/bin/sh';
        if (change === 'bash') host.altered = '/bin/bash';
        if (change === 'executable grant') policy.executables.find(p => p.path === '/bin/bash')!.sha256 = '0'.repeat(64);
        if (change === 'overlap') policy.readRoots.push('/private/var');
        expect(() => recheckCmsTestShellSelector(policy)).toThrow(/shell/i);
    });
