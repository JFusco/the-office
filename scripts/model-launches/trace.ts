import { execFileSync } from 'node:child_process';
import { copyFileSync, linkSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import type { Boundary } from '../../server/telemetry/subscription/boundary.ts';

// Only the two inert stubs and this copy of Node may execute. No inherited
// login, provider binary, project config, service socket or network permission.
export function trace() {
    if (process.platform !== 'darwin') throw Error('Incomplete trace: requires the macOS sandbox');
    const root = realpathSync(mkdtempSync('/private/tmp/office-launch-'));
    try {
        const node = join(root, 'node');
        copyFileSync(process.execPath, node);
        const project = join(root, 'fixture');
        for (const dir of ['fixture', 'home', 'office', 'brain', 'workers', 'telemetry', 'telemetry/subscription']) mkdirSync(join(root, dir));
        for (const name of ['codex','claude']) linkSync(node, join(root, name));
        const env = {
            HOME: join(root, 'home'), BRAIN_DATA_ROOT: join(root, 'brain'), PATH: root, TMPDIR: root, OFFICE_DATA_ROOT: join(root, 'office'),
            CODEX_HOME: join(root, 'home'), CLAUDE_CONFIG_DIR: join(root, 'home'),
        };
        execFileSync('/usr/bin/git', ['init', '--quiet', '--template=', project], {
            cwd: root, env: { ...env, GIT_CONFIG_NOSYSTEM: '1' }, stdio: 'ignore',
        });
        writeFileSync(join(root, "package.json"), '{"type":"commonjs"}');
        const policy = `(version 1)(deny default)
            (allow process-fork sysctl-read)
            (allow file-read-metadata (require-any (literal "/private") (literal "/private/tmp")))
            (allow file-read* (literal "/") (literal "/dev/null") (literal "/dev/urandom")
                (subpath "/System/Library") (subpath "/usr/lib") (subpath (param "ROOT")))
            (allow process-exec (literal (param "NODE")) (literal (param "CODEX")) (literal (param "CLAUDE")))`;
        const run = (file: string) => execFileSync('/usr/bin/sandbox-exec', [
            '-D', 'ROOT=' + root, '-D', 'NODE=' + node, '-D', 'CODEX=' + join(root,'codex'),
            '-D', 'CLAUDE=' + join(root,'claude'), '-p', policy, node, '--no-addons', ...(file === 'exercise.cjs' ? ['--require', join(root, 'observe.cjs')] : []), join(root,file),
        ], { cwd: project, env, encoding: 'utf8', timeout: 15000, stdio: ['ignore','pipe','pipe'], maxBuffer: 8192 });
        const fixture = (file: string) => copyFileSync(join(import.meta.dirname, file), join(root,file));
        fixture('isolation.cjs');
        if (run('isolation.cjs').trim() !== 'denied') throw Error('Missing denial evidence');
        // Copy only pure adapters. Never import the Office service or a real store.
        for (const file of ['workers/worker-profiles','workers/codex','workers/claude','workers/bound-codex',
            'workers/slack-desktop-tools','workers/codex-notify','telemetry/model-routes','telemetry/price-table',
            'telemetry/subscription/boundary']) {
            const source = readFileSync(join(import.meta.dirname, '../../server', file + '.ts'), 'utf8');
            writeFileSync(join(root,file + '.js'), ts.transpileModule(source, {
                compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
            }).outputText);
        }
        fixture('exercise.cjs');
        fixture('observe.cjs');
        fixture('stub.cjs');
        const [calls, observed, ...extra] = run('exercise.cjs').trim().split('\n');
        if (extra.length || !observed) throw Error('Unexpected trace output');
        const { events, boundaries } = JSON.parse(observed) as { events: string[]; boundaries: Boundary[] };
        if (!Array.isArray(events) || !Array.isArray(boundaries) || events.length !== boundaries.length ||
            boundaries.some((row, i) => row.matches !== true || row.provider !== events[i])) throw Error('Incomplete launch comparison');
        return { calls: JSON.parse(calls) as string[], observed: events, boundaries };
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
}
