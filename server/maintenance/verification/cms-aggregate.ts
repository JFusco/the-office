import { basename, dirname, resolve } from 'node:path';
import { z } from 'zod';
import { cmsDispatchBase, cmsDispatchInputs } from './cms-release-dispatch';
import type { MaintenanceVerificationPolicy, VerificationCommand } from './policy';

const cmsBase = '6b8d2a45ec07c90ca1233aeb7f4ea00a15b76342';
// The authored release-note assertions are conditional on this checkout basename.
export const cmsCheckoutName = 'cms-field-vocabulary';
export const cmsInputs = {
    'package.json': '9519c0c1200cd0bd3e6b91bf2211031783654a0b93013686a29cf9478234e989',
    'pnpm-workspace.yaml': '2c32cea624f78d9f0e062a993a060cc8047911f269e9fa1fe83fe8d4226ce702',
} as const;
const cmsLeafSources = {
    'eslint.config.js': '175a59013728771567ff1246c5a07c7159f06450c85136dff0477ee041918c47',
    'scripts/build-catalog.mjs': '865bba02d86f9278a18b7e33109c381f86ab072b9af97f6107120c5df19b9a5e',
    'scripts/check-context-budget.mjs': 'abc5e9d4cb3c779991c047bbce92abb4096aefc435e814ac4e091eb81dc0557a',
    'scripts/check-release-commit.cjs': '24ee1b984dbde74f30278ad81ad4757da903e201bf1f22cf10e0a33472aba11f',
    'scripts/validate.mjs': '2ac828b9d2efa3a0ab0666b489fbca36f3b937ca42d4b1d5aea1f54efe4cbe01',
    'scripts/wiki/check.cjs': '9207e674ebff45423a5135efbe98da2a3180e8ea772c0f7f4c4ee530d6c16105',
    'tests/release-policy.test.mjs': 'd84c02a290179044588006547a18557ee3b73cd3a51423512a15a08f9f837039',
    'tsconfig.json': '00eed5156e52319f152d89eb5c11f2ef674f7e46082b0cff5fb9c2fee47d2b59',
} as const;
export const tsupConfigNames = ['ts', 'cts', 'mts', 'js', 'cjs', 'mjs', 'json'].map(ext => `tsup.config.${ext}`);
const pnpmEntryDigest = 'ff3224d46b47fbb24a7e9fe15fededef7e00892d07d4e376b6762d4899906bfd';
const pnpmDistDigest = '5c9072ac7e8f6b464f3dac32ef7105ef90d708f65700d55822301d2fae3e9086';
export const cmsScripts = {
    'verify:ci': 'pnpm run lint && pnpm run release:preflight && pnpm run verify:push',
    'verify:push': 'pnpm run validate && pnpm run catalog:check && pnpm run types:build && pnpm run test && pnpm run context:check && pnpm run wiki:check',
    lint: 'eslint . --max-warnings=0',
    'release:preflight': 'node scripts/check-release-commit.cjs',
    validate: 'node scripts/validate.mjs',
    'catalog:check': 'node scripts/build-catalog.mjs --check',
    'types:build': 'tsup src/index.ts src/definitions.ts --format esm,cjs --dts --clean --out-dir dist',
    test: 'node --test tests/*.test.mjs',
    'context:check': 'node scripts/check-context-budget.mjs',
    'wiki:check': 'node scripts/wiki/check.cjs',
} as const;
const push = ['validate', 'catalog:check', 'types:build', 'test', 'context:check', 'wiki:check'] as const;
export const parents = ['verify:ci', 'verify:push'] as const;
export const CmsAggregate = z.object({
    parent: z.enum(parents),
    leafChecks: z.array(z.string().regex(/^[a-z0-9-]{1,50}$/)).min(push.length).max(push.length + 2),
}).strict();
type Aggregate = z.infer<typeof CmsAggregate>;
type Script = Exclude<keyof typeof cmsScripts, Aggregate['parent']>;
const equal = (a: readonly unknown[], b: readonly unknown[]) => JSON.stringify(a) === JSON.stringify(b);

export interface CmsLeaf {
    step: VerificationCommand;
    script: Script;
    rootParent: Aggregate['parent'];
    parents: Aggregate['parent'][];
    ordinal: number;
    count: number;
}

function leafNames(parent: Aggregate['parent']): readonly Script[] {
    return parent === 'verify:ci' ? ['lint', 'release:preflight', ...push] : push;
}

/** The opted-in group consists of existing protected checks. No aggregate subprocess is admitted. */
export function cmsAggregateLeaves(policy: MaintenanceVerificationPolicy): Map<string, CmsLeaf> {
    const aggregate = policy.cmsAggregate;
    const commands = [policy.commitMessage, policy.lintStaged, ...policy.checks];
    const supportedBase = policy.base === cmsBase || policy.base === cmsDispatchBase;
    if (supportedBase && commands.some(step => step.args.some(arg => parents.some(parent => arg.includes(parent)))))
        throw new Error('The pinned CMS aggregate must use declared decomposed leaf checks');
    if (!aggregate) return new Map();
    const sources = policy.base === cmsDispatchBase ? { ...cmsLeafSources, ...cmsDispatchInputs } : cmsLeafSources;
    if (!supportedBase || Object.entries({ ...cmsInputs, ...sources }).some(([path, sha256]) =>
        !policy.baselineFiles.some(pin => pin.path === path && pin.sha256 === sha256)))
        throw new Error('The CMS aggregate lacks its exact baseline script and workspace pins');

    const scripts = leafNames(aggregate.parent);
    const offset = policy.checks.findIndex(step => step.id === aggregate.leafChecks[0]);
    const steps = offset < 0 ? [] : policy.checks.slice(offset, offset + scripts.length);
    if (!equal(steps.map(step => step.id), aggregate.leafChecks) || steps.length !== scripts.length)
        throw new Error('CMS aggregate leaf checks must be contiguous and in authored order');
    const [entry] = steps[0].args, { program } = steps[0];
    const entryMatches = entry && basename(entry) === 'pnpm.mjs' && policy.trustedFiles.some(pin => pin.path === entry && pin.sha256 === pnpmEntryDigest);
    if (!entryMatches || basename(program) !== 'node' ||
        !policy.trustedFiles.some(pin => pin.path === resolve(dirname(entry), '..', 'dist/pnpm.mjs') && pin.sha256 === pnpmDistDigest) ||
        ![program, '/bin/sh', '/bin/bash'].every(path => policy.executables.some(pin => pin.path === path)) ||
        !policy.dependencyExecutables.some(pin => 'kind' in pin && pin.kind === 'pnpm-stock-tsup') ||
        (aggregate.parent === 'verify:ci' && !policy.dependencyExecutables.some(pin => 'kind' in pin && pin.kind === 'pnpm-stock-eslint')))
        throw new Error('The CMS aggregate lacks its exact protected pnpm program or stock shell binding');
    if (steps.some((step, i) => step.program !== program || !equal(step.args, [entry, 'run', scripts[i]]) ||
        step.packedConsumer || step.rejection || !!step.rollupMap !== (scripts[i] === 'types:build') ||
        !equal(step.writablePaths || [], scripts[i] === 'types:build' ? ['dist'] : [])) ||
        policy.checks.some(step => !steps.includes(step) && (step.rollupMap ||
            (step.args[0] === entry && step.args[1] === 'run' && leafNames('verify:ci').some(script => script === step.args[2]) &&
                step.args[2] !== 'release:preflight'))))
        throw new Error('CMS aggregate leaf authority does not match the authored graph');
    return new Map<string, CmsLeaf>(steps.map((step, i) => {
        const script = scripts[i];
        const chain: Aggregate['parent'][] = aggregate.parent === 'verify:ci' && push.some(item => script === item)
            ? [aggregate.parent, 'verify:push'] : [aggregate.parent];
        return [step.id, { step, script, rootParent: aggregate.parent, parents: chain, ordinal: i + 1, count: steps.length }];
    }));
}
