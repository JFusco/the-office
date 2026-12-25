import { describe, expect, it } from 'vitest';
import { discover, type Site } from '../../../../scripts/model-launches/discover.ts';
import { reconcile, type Entry } from '../../../../scripts/model-launches/inventory.ts';
import { production } from '../../../../scripts/model-launches/sources.ts';

function reviewedFixture(sites: Site[]): Entry[] {
    return sites.map(site => ({
        ...site, family: 'fixture', trigger: 'fixture', executable: 'synthetic', profile: 'offline',
    }));
}

describe('unregistered model launches', () => {
    it.each([
        ["import { spawn as start } from 'node:child_process'; start(choice, flags)", 'process'],
        ["function relay(cmd) { execute(cmd, []) } relay(selected)", 'process'],
        ["send('/opt/bin/claude', flags)", 'provider'],
        ["if (false) client.responses.create({input:'private'})", 'provider'],
        ["import Model from '@anthropic-ai/sdk'", 'provider'],
        ["fetch('https://api.openai.com/v1/responses')", 'provider'],
        ["agents.run('developer', 'private', schema, {stage:'plan'})", 'worker'],
        ['new Worker(url)', 'process'],
    ])('rejects %s', (source, kind) => {
        const sites = discover('server/new.ts', source);
        expect(sites.some(site => site.kind === kind)).toBe(true);
        expect(reconcile(sites, []).ok).toBe(false);
        expect(JSON.stringify(sites)).not.toContain('private');
    });
    it('detects an extra caller even with the same registered intermediary', () => {
        const source = 'function invoke(x) { spawn(x) }';
        const [site] = discover('file.js', source);
        const known = { ...site, family: 'support' as const, trigger: 'fixture', executable: 'git', profile: 'local' };
        const result = reconcile(discover('file.js', source + '\ninvoke(program)'), [known]);
        expect(result.unmapped.map(row => row.line)).toEqual([2]);
    });
    it.each([
        ['function relay(cmd) { spawn(cmd) }\nfunction forward(cmd) { relay(cmd) }'],
        ['function forward(cmd) { relay(cmd) }\nfunction relay(cmd) { spawn(cmd) }'],
    ])('detects an unreachable caller through both forwarding functions in %s', source => {
        const intermediaries = discover('server/forward.ts', source);
        expect(intermediaries.map(site => site.kind)).toEqual(['process', 'process']);
        const reviewed = reviewedFixture(intermediaries);
        expect(reconcile(intermediaries, reviewed).ok).toBe(true);

        const result = reconcile(discover('server/forward.ts', source + '\nif (false) forward(selected)'), reviewed);
        expect(result.ok).toBe(false);
        expect(result.stale).toEqual([]);
        expect(result.unmapped).toMatchObject([{ kind: 'process', line: 3 }]);
    });
    it('detects an unreachable caller through a wrapper around a renamed import', () => {
        const source = "import { spawn as start } from 'node:child_process';\nfunction relay(cmd) { start(cmd) }";
        const reviewed = reviewedFixture(discover('server/forward.ts', source));
        expect(reviewed.map(site => site.kind)).toEqual(['transport', 'process']);

        const result = reconcile(discover('server/forward.ts', source + '\nif (false) relay(selected)'), reviewed);
        expect(result.ok).toBe(false);
        expect(result.stale).toEqual([]);
        expect(result.unmapped).toMatchObject([{ kind: 'process', line: 3 }]);
    });
    it('detects a promisified native alias without treating same-name methods as aliases', () => {
        expect(discover('server/forward.ts', 'const launchAsync = promisify(execFile);\nlaunchAsync(selected, flags)'))
            .toMatchObject([{ kind: 'process', line: 2 }]);
        expect(discover('server/forward.ts', "const exec = promisify(execFile);\nexec('git', flags);\n/pattern/.exec(text)"))
            .toMatchObject([{ kind: 'process', line: 2 }]);
    });
    it.each(['scripts/setup.py', 'scripts/onboard.sh', '.github/workflows/run.yml', '.husky/pre-commit', 'nested/package.json'])(
        'covers entire entry %s even when only the command target changes', file => {
            const source = (cmd: string) => file.endsWith('json') ? JSON.stringify({ scripts: { test: cmd } }) : cmd;
            expect(production(file)).toBe(true);
            expect(discover(file, source('git'))).not.toEqual(discover(file, source('codex')));
        });
    it('detects changes to a destination selected before the call', () => {
        const sites = (value: string) => discover('forward.ts', "const dest = " + value + "; spawn(dest, flags)");
        expect(sites("'git'")[0].key).not.toBe(sites('lookup()')[0].key);
    });
    it.each([
        ['server/workers/worker-runtime.ts', 'policy', '// reviewed\nspawn(program)', 'reviewed', 'edited'],
        ['.github/workflows/quality.yml', 'entry', 'uses: actions/checkout@old-pin', 'old-pin', 'new-pin'],
        ['server/features/review-evidence.ts', 'policy',
            "function helperInstallation() { return { python: 'python3', helper: 'review_cli.py' } }\nexecute(install.python, [install.helper])",
            "'python3'", "'alternate-python'"],
        ['server/features/review-run.ts', 'policy',
            'const install = helperInstallation();\nexecute(install.python, [install.helper])',
            'helperInstallation()', 'alternateInstallation()'],
        ['server/github/metered-runner.ts', 'policy',
            'const runner = (raw: Runner) => (program, args, options) => raw(program, args, options);',
            'raw(program, args, options)', 'raw(program, args, replacement)'],
    ])('reports revision drift in %s', (file, kind, source, oldValue, newValue) => {
        const baseline = discover(file, source);
        const reviewed = reviewedFixture(baseline);
        expect(reconcile(baseline, reviewed).ok).toBe(true);

        const result = reconcile(discover(file, source.replace(oldValue, newValue)), reviewed);
        expect(result.ok).toBe(false);
        expect(result.unmapped).toMatchObject([{ file, kind, line: 1 }]);
        expect(result.stale).toMatchObject([{ file, kind }]);
    });
    it('does not silently skip broken sources', () => {
        expect(() => discover('broken.ts', 'const p = spawn(')).toThrow();
        expect(production('tests/unit/fixture.ts')).toBe(false);
        expect(production('.env')).toBe(false);
    });
});
