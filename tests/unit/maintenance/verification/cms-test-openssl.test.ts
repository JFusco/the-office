import { beforeEach, expect, it, vi } from 'vitest';
import { cmsDispatchBase, cmsDispatchInputs } from '../../../../server/maintenance/verification/cms-release-dispatch';
import { cmsTestOpenSslRules, recheckCmsTestOpenSsl } from '../../../../server/maintenance/verification/cms-test-openssl';
import { fixturePolicy } from './cms-aggregate-support';

const host = vi.hoisted(() => ({
    file: '/System/Library/OpenSSL/openssl.cnf',
    reviewed: '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa',
    digest: '', writableParent: false, redirected: false, linked: false,
}));
vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    return { ...fs, realpathSync: (path: string) => host.redirected && path === '/System/Library' ? '/elsewhere' : path,
        lstatSync: (path: string) => ({ isFile: () => path === host.file, isDirectory: () => path !== host.file,
            uid: 0, nlink: host.linked ? 2 : 1, size: 9390,
            mode: path === host.file ? 0o644 : host.writableParent ? 0o775 : 0o755 }) };
});
vi.mock('../../../../server/maintenance/dependencies/protected-files', async importOriginal => ({
    ...await importOriginal<typeof import('../../../../server/maintenance/dependencies/protected-files')>(),
    protectedFileDigest: (path: string, limit: number) => path === host.file && limit === 9390 ? host.digest : '',
}));
beforeEach(() => { Object.assign(host, { digest: host.reviewed, writableParent: false, redirected: false, linked: false }); });
function fixture() {
    const policy = fixturePolicy('verify:ci');
    policy.base = cmsDispatchBase;
    policy.baselineFiles = policy.baselineFiles.filter(p => !Object.hasOwn(cmsDispatchInputs, p.path))
        .concat(Object.entries(cmsDispatchInputs).map(([path, sha256]) => ({ path, sha256 })));
    const test = policy.checks.find(step => step.id === 'test')!;
    const phase = { entrypoint: test.program, args: test.args, stepId: test.id };
    return { policy, phase, pin: { path: host.file as '/System/Library/OpenSSL/openssl.cnf',
        sha256: host.reviewed as '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa',
        node: policy.executables.find(p => p.path === test.program)! } };
}
it('adds only ancestor metadata and exact read data to the selected authored test', () => {
    const { policy, phase, pin } = fixture();
    expect(cmsTestOpenSslRules(policy, phase)).toBe('');
    policy.cmsTestOpenSsl = pin;
    const rule = cmsTestOpenSslRules(policy, phase);
    expect(rule).toContain(`(allow file-read-data (literal "${host.file}"))`);
    expect(rule).toContain('(allow file-read-metadata (literal "/")');
    expect(rule).not.toMatch(/subpath|file-write|process-exec|file-map|network/);
    expect(cmsTestOpenSslRules(policy, { ...phase, stepId: 'validate' })).toBe('');
    expect(() => cmsTestOpenSslRules(policy, { ...phase, args: ['different'] })).toThrow(/exact authored/);
    expect(() => cmsTestOpenSslRules(policy, { ...phase, entrypoint: '/other/node' })).toThrow(/exact authored/);
});
it.each(['digest', 'linked', 'writableParent', 'redirected', 'broad read', 'changed Node'] as const)(
    'refuses a changed host or policy binding at read-back: %s', change => {
        const { policy, pin } = fixture();
        policy.cmsTestOpenSsl = pin;
        if (change === 'digest') host.digest = '0'.repeat(64);
        else if (change === 'broad read') policy.readRoots.push('/System/Library/OpenSSL');
        else if (change === 'changed Node') pin.node = { ...pin.node, sha256: '0'.repeat(64) };
        else host[change] = true;
        expect(() => recheckCmsTestOpenSsl(policy)).toThrow(/Stock OpenSSL/);
    });
