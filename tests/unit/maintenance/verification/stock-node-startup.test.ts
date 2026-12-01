import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { digest, type MaintenanceVerificationPolicy } from '../../../../server/maintenance/verification/policy';
import { hostProfileRules } from '../../../../server/maintenance/verification/host-controls';
import { bindStockNodeStartup } from '../../../../server/maintenance/verification/stock-node-startup';
import { normalizedCmsPackShim } from '../../../../server/maintenance/verification/packed-artifacts';
import { packedPackage } from '../../../../server/maintenance/verification/packed-script';

let root: string;
beforeEach(() => { root = mkdtempSync(resolve(realpathSync(tmpdir()), 'cms-launcher-')); });
afterEach(() => rmSync(root, { force: true, recursive: true }));

function fixture() {
    const cwd = resolve(root, 'consumer'), bin = resolve(root, 'tools');
    const node = resolve(bin, 'node'), pin = { path: node, sha256: digest('inert Node') };
    const policy = { executables: [pin], checks: [], startupDirectoryRead: { tools: [pin], stockNodeWrappers: ['cms-cli'] } } as unknown as MaintenanceVerificationPolicy;
    const packageRoot = resolve(cwd, 'node_modules', packedPackage);
    const executable = resolve(packageRoot, 'bin', packedPackage + '.mjs');
    const wrapper = resolve(cwd, 'node_modules/.bin', packedPackage);
    for (const dir of [dirname(wrapper), bin, dirname(executable)]) mkdirSync(dir, { recursive: true });
    const script = '#!/bin/sh\nexec node "' + executable + '" "$@"\n';
    writeFileSync(node, 'inert Node', { mode: 0o700 });
    writeFileSync(wrapper, script, { mode: 0o700 }); writeFileSync(executable, 'inert target');
    const seal = { packageRoot, executable, shim: wrapper, shimSha256: digest(script), contentSha256: digest('inert inventory') };
    const source = { kind: 'cms-cli' as const, cwd, seal, approvedShim: digest(normalizedCmsPackShim(script, packageRoot, cwd)) };
    const bind = (path = bin, program = wrapper) => bindStockNodeStartup(policy, source, program, node, path);
    return { node, bin, wrapper, policy, script, source, bind };
}

it('adds a literal names-only listing for the bound launcher tree and no execution or child-data grant', () => {
    const f = fixture(), stockStartup = f.bind();
    expect(stockStartup).toMatchObject({ kind: 'cms-cli', node: f.node, wrapper: f.wrapper });
    expect(hostProfileRules(f.policy, { entrypoint: f.wrapper, stockStartup })).toBe('(allow file-read-data (literal "/"))');
    expect(() => hostProfileRules(f.policy, { entrypoint: f.wrapper + '-other', stockStartup })).toThrow();
    delete f.policy.startupDirectoryRead;
    expect(f.bind()).toBeUndefined();
});

it('requires the exact protected interpretation, current wrapper bytes, relocated target and actual Node content', () => {
    const f = fixture();
    expect(() => f.bind(f.bin, f.wrapper + '-adjacent')).toThrow();
    writeFileSync(f.wrapper, f.script + '# altered\n'); expect(() => f.bind()).toThrow();
    // Even a newly measured raw seal cannot authorize a changed literal/expansion.
    const changed = f.script.replace('exec node', 'exec alternate');
    writeFileSync(f.wrapper, changed); f.source.seal.shimSha256 = digest(changed);
    expect(() => f.bind()).toThrow();
    writeFileSync(f.wrapper, f.script); f.source.seal.shimSha256 = digest(f.script);
    writeFileSync(f.node, 'changed fixture Node'); expect(() => f.bind()).toThrow();
});

it('refuses a sibling node or node.exe and an earlier Node on the actual search path', () => {
    const f = fixture();
    for (const name of ['node', 'node.exe']) {
        const neighbor = resolve(dirname(f.wrapper), name);
        writeFileSync(neighbor, 'inert neighbor'); expect(() => f.bind()).toThrow(); rmSync(neighbor);
    }
    const earlier = resolve(root, 'first');
    mkdirSync(earlier); writeFileSync(resolve(earlier, 'node'), 'inert other');
    expect(() => f.bind(earlier + ':' + f.bin)).toThrow();
    expect(() => f.bind(':' + f.bin)).toThrow();
});
