import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isBuiltin } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { SANDBOX_RUNTIME } from '../../../server/overseer/worker-sandbox-runtime';
import { runtimeClosure, runtimeSpecifiers } from './import-closure';
import { INSTALLER, LAUNCHER, LAUNCHER_SOURCES } from './launch-world';
import { tempDir } from './runner-world';

const FORBIDDEN = [
    'server/scheduling/offices.ts', 'server/store/control-store.ts', 'server/scheduling/scheduler.ts', 'server/scheduling/engine.ts',
    'server/scheduling/coordinator.ts', 'server/workers/worker-runtime.ts', 'server/index.ts',
];

test('the runner reaches none of the Office service, the control store, the scheduler or the worker runtime', () => {
    const { files } = runtimeClosure(['server/overseer.ts']);
    expect(files).toEqual(expect.arrayContaining(['server/overseer/machine.ts', 'server/overseer/pass.ts', 'server/overseer/office-client.ts', 'server/overseer/office-writer.ts', 'server/overseer/forward-events.ts', 'server/incidents/runner-report.ts']));
    expect(files.filter(file => FORBIDDEN.includes(file))).toEqual([]);
    // Office configuration is reached only through the guarded runner Store, which checks the data root before loading it.
    expect(files).toContain('server/office/config.ts');
    const unguarded = runtimeClosure(['server/overseer.ts'], undefined, ['server/overseer/runner-store.ts']).files;
    expect(unguarded).toContain('server/overseer/runner-store.ts');
    expect(unguarded.filter(file => file === 'server/office/config.ts' || file === 'server/store/store.ts' || file === 'server/store/effects.ts')).toEqual([]);
});

test('the runner Store and the budgeted run reach none of the Office service, the control store, the scheduler or the worker runtime', () => {
    for (const entry of ['server/overseer/runner-store.ts', 'server/overseer/budgeted-run.ts']) {
        const { files } = runtimeClosure([entry]);
        expect(files.filter(file => FORBIDDEN.includes(file)), entry).toEqual([]);
    }
    expect(runtimeClosure(['server/overseer/runner-store.ts']).files).toEqual(expect.arrayContaining(['server/store/store.ts', 'server/store/effects.ts', 'server/office/config.ts']));
});

test('the run folders and the worker environment reach nothing of the Office', () => {
    for (const entry of ['server/overseer/run-directories.ts', 'server/overseer/worker-environment.ts']) {
        const { files } = runtimeClosure([entry]);
        expect(files.filter(file => FORBIDDEN.includes(file)), entry).toEqual([]);
    }
    // Root handling stays on Node built-ins: no package and no Office module.
    const folders = runtimeClosure(['server/overseer/run-directories.ts']);
    expect(folders.files.sort()).toEqual(['server/overseer/config.ts', 'server/overseer/run-directories.ts', 'server/overseer/runner-root.ts']);
    expect(folders.packages).toEqual([]);
    const environment = runtimeClosure(['server/overseer/worker-environment.ts']);
    expect(environment.files).toEqual([...folders.files, 'server/overseer/worker-environment.ts'].sort());
    expect(environment.packages).toEqual([]);
});

const SANDBOX = ['server/overseer/worker-sandbox-policy.ts', 'server/overseer/worker-sandbox-runtime.ts', 'server/overseer/worker-sandbox-run.ts', 'server/overseer/sandbox-qualification.ts'];

test('the worker sandbox reaches nothing of the Office, and no pass reaches the sandbox', () => {
    for (const entry of SANDBOX) {
        const { files, packages } = runtimeClosure([entry]);
        expect(files.filter(file => FORBIDDEN.includes(file)), entry).toEqual([]);
        // No package, and the real command runner only as a type: 7b ships no way to dispatch.
        expect(packages, entry).toEqual([]);
        expect(files, entry).not.toContain('server/workers/process.ts');
        expect(files, entry).not.toContain('server/workers/spawn-command.ts');
    }
    expect(runtimeClosure(['server/overseer/worker-sandbox-policy.ts']).files).toEqual(['server/overseer/config.ts', 'server/overseer/runner-root.ts', 'server/overseer/worker-sandbox-policy.ts']);
    const pass = runtimeClosure(['server/overseer.ts']);
    expect(pass.files.filter(file => SANDBOX.includes(file))).toEqual([]);
    expect(pass.packages, 'runner pass').not.toContain(SANDBOX_RUNTIME.name);
    expect(runtimeClosure(READER).packages, 'reader profiles').not.toContain(SANDBOX_RUNTIME.name);
    expect(runtimeClosure(['server/index.ts']).packages, 'Office service').not.toContain(SANDBOX_RUNTIME.name);
});

/** Every guest module: its exact transitive files, packages and its own direct built-ins. */
const GUEST_RUN_FOLDERS = ['server/overseer/run-directories.ts', 'server/overseer/runner-root.ts', 'server/overseer/config.ts'];
const GUEST_TRIAGE = ['server/incidents/canonical-json.ts', 'server/incidents/cited-sources.ts', 'server/overseer/budget-policy.ts', 'server/overseer/stages/triage.ts', 'src/contracts/overseer.ts'];
const guest = (name: string) => `server/overseer/guest/${name}`;
const GUEST_CLOSURES: Record<string, { files: string[]; packages: string[]; builtins: string[] }> = {
    [guest('outer-backend.ts')]: { files: [guest('outer-backend.ts')], packages: [], builtins: [] },
    [guest('guest-devices.ts')]: { files: [guest('guest-devices.ts')], packages: [], builtins: [] },
    [guest('guest-identity.ts')]: { files: [guest('guest-devices.ts'), guest('guest-identity.ts')], packages: [], builtins: ['node:path'] },
    [guest('guest-receipt.ts')]: { files: [guest('guest-devices.ts'), guest('guest-identity.ts'), guest('guest-receipt.ts')], packages: [], builtins: ['node:util'] },
    [guest('packet-image.ts')]: { files: [guest('packet-image.ts')], packages: [], builtins: ['node:crypto'] },
    [guest('verdict-frame.ts')]: { files: [guest('verdict-frame.ts')], packages: [], builtins: ['node:crypto'] },
    [guest('packet-contents.ts')]: { files: [guest('packet-contents.ts'), guest('packet-image.ts'), ...GUEST_TRIAGE], packages: ['zod'], builtins: ['node:crypto'] },
    [guest('packet-file.ts')]: {
        files: [guest('packet-file.ts'), guest('packet-image.ts'), 'server/overseer/provider-auth/sign-in-paths.ts', 'server/overseer/run-directories.ts', 'server/overseer/runner-root.ts', 'server/overseer/config.ts'],
        packages: [], builtins: ['node:crypto', 'node:fs', 'node:path'],
    },
    [guest('guest-verdict.ts')]: { files: [guest('guest-verdict.ts'), 'src/contracts/overseer.ts'], packages: ['zod'], builtins: [] },
    [guest('scratch-disk.ts')]: { files: [guest('scratch-disk.ts'), ...GUEST_RUN_FOLDERS], packages: [], builtins: ['node:fs', 'node:path'] },
    [guest('launch-description.ts')]: {
        files: [guest('launch-description.ts'), guest('guest-devices.ts'), guest('guest-identity.ts'), guest('packet-file.ts'), guest('packet-image.ts'), guest('scratch-disk.ts'),
            'server/overseer/provider-auth/sign-in-paths.ts', ...GUEST_RUN_FOLDERS],
        packages: [], builtins: ['node:path'],
    },
    [guest('vm-service.ts')]: { files: [guest('vm-service.ts')], packages: [], builtins: ['node:child_process'] },
    [guest('launcher-run.ts')]: {
        files: [guest('launcher-run.ts'), guest('launch-description.ts'), guest('guest-devices.ts'), guest('guest-identity.ts'), guest('packet-file.ts'), guest('packet-image.ts'),
            guest('scratch-disk.ts'), guest('verdict-frame.ts'), guest('vm-service.ts'), 'server/overseer/provider-auth/sign-in-paths.ts', ...GUEST_RUN_FOLDERS],
        packages: [], builtins: ['node:child_process', 'node:crypto', 'node:fs', 'node:path'],
    },
    [guest('image/gzip-members.ts')]: { files: [guest('image/gzip-members.ts')], packages: [], builtins: ['node:zlib'] },
    [guest('image/tar-entries.ts')]: { files: [guest('image/tar-entries.ts')], packages: [], builtins: [] },
    [guest('image/apk-signature.ts')]: { files: [guest('image/apk-signature.ts'), guest('image/tar-entries.ts')], packages: [], builtins: ['node:crypto'] },
    [guest('image/apk-index.ts')]: {
        files: [guest('image/apk-index.ts'), guest('image/apk-signature.ts'), guest('image/gzip-members.ts'), guest('image/tar-entries.ts')], packages: [], builtins: ['node:crypto'],
    },
    [guest('image/apk-package.ts')]: {
        files: [guest('image/apk-package.ts'), guest('image/apk-signature.ts'), guest('image/gzip-members.ts'), guest('image/tar-entries.ts')], packages: [], builtins: ['node:crypto'],
    },
    [guest('image/cpio-newc.ts')]: { files: [guest('image/cpio-newc.ts')], packages: [], builtins: ['node:crypto'] },
    [guest('image/kernel-image.ts')]: { files: [guest('image/kernel-image.ts')], packages: [], builtins: ['node:crypto', 'node:zlib'] },
    [guest('image/image-tree.ts')]: { files: [guest('image/image-tree.ts')], packages: [], builtins: [] },
    [guest('image/image-inputs.ts')]: { files: [guest('image/image-inputs.ts')], packages: [], builtins: [] },
    [guest('image/admit-inputs.ts')]: {
        files: [guest('image/admit-inputs.ts')],
        packages: [], builtins: ['node:crypto', 'node:fs', 'node:path'],
    },
    [guest('image/alpine-set.ts')]: {
        files: [guest('image/admit-inputs.ts'), guest('image/alpine-set.ts'), guest('image/apk-index.ts'), guest('image/apk-package.ts'), guest('image/apk-signature.ts'), guest('image/gzip-members.ts'), guest('image/image-inputs.ts'), guest('image/tar-entries.ts')],
        packages: [], builtins: ['node:crypto'],
    },
    [guest('image/package-files.ts')]: {
        files: [guest('image/package-files.ts')],
        packages: [], builtins: ['node:crypto', 'node:zlib'],
    },
    [guest('image/builder-layout.ts')]: {
        files: [guest('image/builder-layout.ts'), guest('image/cpio-newc.ts'), guest('image/image-tree.ts'), guest('image/package-files.ts')],
        packages: [], builtins: [],
    },
    [guest('image/reader-layout.ts')]: {
        files: [guest('image/cpio-newc.ts'), guest('image/image-tree.ts'), guest('image/package-files.ts'), guest('image/reader-layout.ts')],
        packages: [], builtins: [],
    },
    [guest('image/builder-recipe.ts')]: {
        files: [guest('image/admit-inputs.ts'), guest('image/build-receipt.ts'), guest('image/builder-recipe.ts'), guest('image/cpio-newc.ts'), guest('image/image-inputs.ts'), guest('image/openpgp-armor.ts'), guest('image/package-files.ts')],
        packages: [], builtins: [],
    },
    [guest('image/openpgp-armor.ts')]: {
        files: [guest('image/openpgp-armor.ts')],
        packages: [], builtins: [],
    },
    [guest('image/codex-archive.ts')]: {
        files: [guest('image/codex-archive.ts'), guest('image/gzip-members.ts'), guest('image/package-files.ts'), guest('image/tar-entries.ts')],
        packages: [], builtins: [],
    },
    [guest('image/build-receipt.ts')]: {
        files: [guest('image/build-receipt.ts')],
        packages: [], builtins: ['node:crypto'],
    },
    [guest('image/build-image.ts')]: {
        files: ['server/overseer/config.ts', guest('guest-devices.ts'), guest('guest-identity.ts'), guest('image/admit-inputs.ts'), guest('image/alpine-set.ts'), guest('image/apk-index.ts'), guest('image/apk-package.ts'), guest('image/apk-signature.ts'), guest('image/build-image.ts'), guest('image/build-receipt.ts'), guest('image/builder-layout.ts'), guest('image/builder-recipe.ts'), guest('image/codex-archive.ts'), guest('image/cpio-newc.ts'), guest('image/gzip-members.ts'), guest('image/image-inputs.ts'), guest('image/image-tree.ts'), guest('image/kernel-image.ts'), guest('image/openpgp-armor.ts'), guest('image/package-files.ts'), guest('image/provider-files.ts'), guest('image/reader-layout.ts'), guest('image/tar-entries.ts'), guest('launch-description.ts'), guest('launcher-run.ts'), guest('packet-file.ts'), guest('packet-image.ts'), guest('scratch-disk.ts'), guest('verdict-frame.ts'), guest('vm-service.ts'), 'server/overseer/provider-auth/sign-in-paths.ts', 'server/overseer/run-directories.ts', 'server/overseer/runner-root.ts'],
        packages: [], builtins: ['node:child_process', 'node:crypto', 'node:fs', 'node:path'],
    },
    [guest('image/reader-recipes.ts')]: {
        files: ['server/incidents/canonical-json.ts', 'server/incidents/cited-sources.ts', 'server/overseer/budget-policy.ts', 'server/overseer/config.ts', guest('image/image-inputs.ts'), guest('image/reader-recipes.ts'), guest('outer-backend.ts'), 'server/overseer/reader-input.ts', 'server/overseer/reader-profiles.ts', 'server/overseer/run-directories.ts', 'server/overseer/runner-root.ts', 'server/overseer/sandbox-qualification.ts', 'server/overseer/stages/triage.ts', 'server/overseer/worker-environment.ts', 'server/overseer/worker-sandbox-policy.ts', 'server/overseer/worker-sandbox-run.ts', 'server/overseer/worker-sandbox-runtime.ts', 'src/contracts/overseer.ts'],
        packages: ['zod'], builtins: ['node:crypto'],
    },
    [guest('image/repository-files.ts')]: {
        files: [guest('image/repository-files.ts')],
        packages: [], builtins: ['node:fs', 'node:path'],
    },
    [guest('image/provider-files.ts')]: {
        files: [guest('image/admit-inputs.ts'), guest('image/codex-archive.ts'), guest('image/gzip-members.ts'), guest('image/image-inputs.ts'), guest('image/package-files.ts'), guest('image/provider-files.ts'), guest('image/tar-entries.ts')],
        packages: [], builtins: [],
    },
    [guest('battery/cases.ts')]: { files: [guest('battery/cases.ts')], packages: [], builtins: [] },
    [guest('battery/row-results.ts')]: { files: [guest('battery/row-results.ts')], packages: [], builtins: ['node:util'] },
    [guest('battery/requirements.ts')]: { files: [guest('battery/requirements.ts')], packages: [], builtins: [] },
    [guest('battery/requirement-results.ts')]: {
        files: [guest('battery/cases.ts'), guest('battery/requirement-results.ts'), guest('battery/requirements.ts'), guest('battery/row-results.ts')],
        packages: [], builtins: [],
    },
    [guest('battery/image-scan.ts')]: { files: [guest('battery/image-scan.ts')], packages: [], builtins: ['node:path'] },
};
const GUEST = Object.keys(GUEST_CLOSURES);

test('the guest modules reach exactly their own files, packages and built-ins, and neither a pass nor the Office reaches them', () => {
    for (const [entry, expected] of Object.entries(GUEST_CLOSURES)) {
        expect(runtimeClosure([entry]), entry).toEqual({ files: [...expected.files].sort(), packages: expected.packages });
        const builtins = runtimeSpecifiers(join(process.cwd(), entry)).filter(specifier => specifier.startsWith('node:') || isBuiltin(specifier));
        expect(builtins, entry).toEqual(expected.builtins);
    }
    // Qualification reaches only the selector from the guest domain.
    expect(runtimeClosure(['server/overseer/sandbox-qualification.ts'])).toEqual({
        files: ['budget-policy.ts', 'config.ts', 'guest/outer-backend.ts', 'run-directories.ts', 'runner-root.ts', 'sandbox-qualification.ts', 'worker-environment.ts',
            'worker-sandbox-policy.ts', 'worker-sandbox-run.ts', 'worker-sandbox-runtime.ts'].map(name => `server/overseer/${name}`),
        packages: [],
    });
    expect(runtimeClosure(['server/overseer.ts']).files.filter(file => file.startsWith('server/overseer/guest/'))).toEqual([]);
    expect(runtimeClosure(['server/index.ts']).files.filter(file => file.startsWith('server/overseer/guest/'))).toEqual([]);
    expect(GUEST).toHaveLength(40);
});

test('the operator commands reach no Office module that reads configuration or opens a store', () => {
    const { files } = runtimeClosure(['server/overseer/commands.ts']);
    expect(files.filter(file => FORBIDDEN.includes(file) || file === 'server/office/config.ts' || file === 'server/store/store.ts')).toEqual([]);
});

test('the walk follows re-exports and dynamic imports, skips erased type imports, and fails on what it cannot resolve', () => {
    const root = tempDir();
    const write = (name: string, text: string) => writeFileSync(join(root, name), text);
    write('entry.ts', "import type { T } from './types-only';\nimport { type U } from './types-only';\nexport { value } from './relay';\nexport type { V } from './types-only';\nawait import('./later');\n");
    write('relay.ts', "export { value } from './forbidden';\n");
    write('forbidden.ts', 'export const value = 1;\n');
    write('later.ts', "import './side-effect';\n");
    write('side-effect.ts', 'export {};\n');
    write('types-only.ts', 'export type T = 1; export type U = 2; export type V = 3;\n');
    expect(runtimeClosure(['entry.ts'], root).files).toEqual(['entry.ts', 'forbidden.ts', 'later.ts', 'relay.ts', 'side-effect.ts']);
    write('broken.ts', "import './missing';\n");
    expect(() => runtimeClosure(['broken.ts'], root)).toThrow('./missing does not resolve');
    write('computed.ts', "const name = './later';\nawait import(name);\n");
    expect(() => runtimeSpecifiers(join(root, 'computed.ts'))).toThrow('not a string literal');
    write('package.ts', "import 'no-such-package-for-overseer';\n");
    expect(() => runtimeClosure(['package.ts'], root)).toThrow();
});

const nodeBuiltin = (specifier: string) => specifier.startsWith('node:') && isBuiltin(specifier);

/** The launcher modules an entry reaches. Anything it imports but a Node built-in or a sibling `.mjs` file fails the walk. */
function launcherClosure(entry: string): string[] {
    const seen = new Set<string>(), pending = [entry];
    while (pending.length) {
        const file = pending.pop()!;
        if (seen.has(file)) continue;
        seen.add(file);
        for (const specifier of runtimeSpecifiers(file)) {
            if (nodeBuiltin(specifier)) continue;
            if (!/^\.\/[a-z-]+\.mjs$/.test(specifier)) throw new Error(`${file}: ${specifier} is neither a Node built-in nor a sibling module`);
            const target = resolve(dirname(file), specifier);
            if (!existsSync(target) || !lstatSync(target).isFile()) throw new Error(`${file}: ${specifier} does not resolve`);
            pending.push(target);
        }
    }
    return [...seen].map(file => relative(dirname(entry), file)).sort();
}

test('the launcher modules import only Node built-ins and each other, the entry reaches every one, and only the entry reads its own URL', () => {
    const inventory = readdirSync(LAUNCHER_SOURCES).filter(name => name.endsWith('.mjs')).sort();
    expect(inventory).toHaveLength(14);
    expect(launcherClosure(join(LAUNCHER_SOURCES, 'launch.mjs'))).toEqual(inventory);
    expect(inventory.filter(name => readFileSync(join(LAUNCHER_SOURCES, name), 'utf8').includes('import.meta'))).toEqual(['launch.mjs']);
});

test('the committed bundle imports only Node built-ins, and the installer only those and the maintained launcher modules', () => {
    const bundle = runtimeSpecifiers(LAUNCHER);
    expect(bundle.length).toBeGreaterThan(0);
    expect(bundle.filter(specifier => !nodeBuiltin(specifier))).toEqual([]);
    const installer = runtimeSpecifiers(INSTALLER);
    const modules = installer.filter(specifier => !nodeBuiltin(specifier));
    expect(modules.length).toBeGreaterThan(0);
    for (const specifier of modules) {
        expect(specifier).toMatch(/^\.\/overseer-launcher\/[a-z-]+\.mjs$/);
        expect(existsSync(resolve(dirname(INSTALLER), specifier)), specifier).toBe(true);
    }
});

test('the launcher walk refuses a node: name that is not a built-in, a package, a missing sibling and a computed target', () => {
    const cases: [string, string, string][] = [
        ['not a built-in', "import 'node:no-such-builtin-for-overseer';\n", 'neither a Node built-in'],
        ['a package', "import { build } from 'vite';\n", 'neither a Node built-in'],
        ['a bare built-in name', "import 'fs';\n", 'neither a Node built-in'],
        ['a missing sibling', "import './missing.mjs';\n", 'does not resolve'],
        ['a computed target', "const name = './other.mjs';\nawait import(name);\n", 'not a string literal'],
    ];
    for (const [name, text, error] of cases) {
        const root = join(tempDir(), 'overseer-launcher');
        mkdirSync(root);
        writeFileSync(join(root, 'launch.mjs'), text);
        expect(() => launcherClosure(join(root, 'launch.mjs')), name).toThrow(error);
    }
    expect(isBuiltin('node:no-such-builtin-for-overseer')).toBe(false);
});

const TRIAGE = ['server/overseer/stages/triage.ts', 'server/overseer/stages/second-opinion.ts', 'server/overseer/agreement.ts', 'server/overseer/corroborate.ts', 'src/contracts/overseer.ts'];
const HASHING_FILES = new Set(['server/incidents/cited-sources.ts', 'server/incidents/subject-digest.ts', 'server/overseer/stages/triage.ts']);

test('triage and corroboration reach exactly their own sources, and no pass reaches them', () => {
    const triageFiles = ['server/incidents/canonical-json.ts', 'server/incidents/cited-sources.ts', 'server/overseer/budget-policy.ts', 'server/overseer/stages/triage.ts', 'src/contracts/overseer.ts'];
    const [triage, blind, agreement, corroborate, contract] = TRIAGE.map(entry => runtimeClosure([entry]));
    expect(triage).toEqual({ files: triageFiles, packages: ['zod'] });
    expect(blind).toEqual({ files: [...triageFiles, 'server/overseer/stages/second-opinion.ts'].sort(), packages: ['zod'] });
    expect(agreement).toEqual({ files: ['server/overseer/agreement.ts'], packages: [] });
    expect(corroborate).toEqual({ files: [...triageFiles, 'server/incidents/subject-digest.ts', 'server/overseer/agreement.ts', 'server/overseer/corroborate.ts', 'src/contracts/incidents.ts'].sort(), packages: ['zod'] });
    expect(contract).toEqual({ files: ['src/contracts/overseer.ts'], packages: ['zod'] });
    for (const file of new Set([triage, blind, agreement, corroborate, contract].flatMap(closure => closure.files))) {
        const builtins = runtimeSpecifiers(join(process.cwd(), file)).filter(specifier => specifier.startsWith('node:') || isBuiltin(specifier));
        expect(builtins, file).toEqual(HASHING_FILES.has(file) ? ['node:crypto'] : []);
    }
    expect(runtimeClosure(['server/overseer.ts']).files.filter(file => TRIAGE.includes(file))).toEqual([]);
});

test('the playbook modules reach exactly their own files and the lesson selector, only the loader touches the file system, and no pass reaches them', () => {
    const [entry, load, select] = ['entry', 'load', 'select'].map(name => runtimeClosure([`server/overseer/playbook/${name}.ts`]));
    expect(entry).toEqual({ files: ['server/overseer/playbook/entry.ts'], packages: ['yaml', 'zod'] });
    expect(load).toEqual({ files: ['server/overseer/playbook/entry.ts', 'server/overseer/playbook/load.ts'], packages: ['yaml', 'zod'] });
    expect(select).toEqual({ files: ['server/knowledge/lesson-for-project.ts', 'server/knowledge/lesson-procedures.ts', 'server/knowledge/lesson-selection.ts', 'server/knowledge/outcomes/citation.ts', 'server/overseer/playbook/select.ts'], packages: [] });
    for (const file of new Set([entry, load, select].flatMap(closure => closure.files))) {
        const builtins = runtimeSpecifiers(join(process.cwd(), file)).filter(specifier => specifier.startsWith('node:') || isBuiltin(specifier));
        expect(builtins, file).toEqual(file === 'server/overseer/playbook/load.ts' ? ['node:fs', 'node:path'] : []);
    }
    expect(runtimeClosure(['server/overseer.ts']).files.filter(file => file.startsWith('server/overseer/playbook/'))).toEqual([]);
});

const READER = ['server/overseer/run-model.ts', 'server/overseer/reader-result.ts', 'server/overseer/reader-input.ts', 'server/overseer/reader-profiles.ts',
    'server/overseer/provider-auth/sign-in-paths.ts', 'server/overseer/provider-auth/claude-handoff.ts', 'server/overseer/provider-auth/codex-handoff.ts', 'server/overseer/provider-auth/profile-status.ts'];

test('no pass reaches the reader and sign-in modules, and they reach no Office service, store, scheduler or shared command at run time', () => {
    const pass = runtimeClosure(['server/overseer.ts']).files;
    expect(pass.filter(file => READER.includes(file) || file.startsWith('server/overseer/provider-auth/'))).toEqual([]);
    const reader = runtimeClosure(READER).files;
    expect(reader.filter(file => FORBIDDEN.includes(file))).toEqual([]);
    for (const shared of ['server/workers/process.ts', 'server/workers/spawn-command.ts', 'server/store/store.ts', 'server/store/effects.ts', 'server/office/config.ts'])
        expect(reader, shared).not.toContain(shared);
    // The stages stay free of I/O: hashing is their only built-in.
    for (const stage of ['server/overseer/stages/triage.ts', 'server/overseer/stages/second-opinion.ts'])
        expect(runtimeSpecifiers(join(process.cwd(), stage)).filter(specifier => specifier.startsWith('node:') || isBuiltin(specifier)), stage).toEqual(stage.endsWith('triage.ts') ? ['node:crypto'] : []);
});

test('the stale-state stage reaches only its contract, the corroborator and triage; no live runner entry reaches it, the Office settlement writer or a reader launch', () => {
    const stage = runtimeClosure(['server/overseer/stages/stale-state.ts']);
    expect(stage.files).toEqual([...new Set([...runtimeClosure(['server/overseer/corroborate.ts']).files, 'server/overseer/stages/stale-state.ts', 'src/contracts/stale-state.ts'])].sort());
    expect(stage.packages).toEqual(['zod']);
    for (const entry of ['server/overseer.ts', 'server/overseer/pass.ts', 'server/overseer/machine.ts']) {
        const { files } = runtimeClosure([entry]);
        expect(files.filter(file => file === 'server/overseer/stages/stale-state.ts' || file === 'server/incidents/settle-stale-state.ts' || file.startsWith('server/incidents/settlement/') || file === 'server/overseer/run-model.ts'), entry).toEqual([]);
    }
    for (const file of ['server/overseer/office-writer.ts', 'server/overseer/office-client.ts']) expect(readFileSync(file, 'utf8'), file).not.toMatch(/settlement/i);
});
