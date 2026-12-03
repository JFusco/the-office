import { spawnSync } from 'node:child_process';
import { accessSync, constants, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function qualify() {
    if (process.env.OFFICE_SYNTHETIC_CODEX_DIAGNOSTIC !== '1') throw new Error('Set OFFICE_SYNTHETIC_CODEX_DIAGNOSTIC=1 to run the local synthetic diagnostic');
    if (process.platform !== 'darwin') throw new Error('The installed diagnostic requires macOS');
    const receiptRoot = mkdtempSync(join(tmpdir(), 'office-source-review-receipt-'));
    const receipt = join(receiptRoot, 'source-review-qualification.json');
    const isolated = realpathSync(mkdtempSync(join(tmpdir(), 'office-source-review-home-')));
    let closeFixture: (() => void) | undefined;
    try {
        const candidates = (process.env.PATH || '').split(delimiter).filter(isAbsolute).map(path => join(path, 'codex'));
        const entry = candidates.find(path => {
            try { accessSync(path, constants.X_OK); return true; } catch { return false; }
        });
        if (!entry || !realpathSync(entry).endsWith('/@openai/codex/bin/codex.js'))
            throw new Error('The first codex on PATH is not the expected npm entrypoint');
        // Load Office only after excluding the service configuration and auth state.
        process.env.NODE_ENV = 'production';
        process.env.HOME = isolated;
        process.env.CODEX_HOME = join(isolated, 'codex');
        process.env.OFFICE_DATA_ROOT = isolated;
        mkdirSync(process.env.CODEX_HOME, { mode: 0o700 });
        mkdirSync(join(isolated, 'tmp'), { mode: 0o700 });
        writeFileSync(join(isolated, 'office-config.json'), JSON.stringify({
            models: { pm: { model: 'fixture-model', effort: 'high' } },
        }), { mode: 0o600 });
        const { SourceReviewSchema } = await import('../server/maintenance/maintenance');
        const { captureSourceReview, createSourceReviewFixture, QualifiedSourceReviewAgents } =
            await import('../tests/unit/workers/source-review-fixture');
        const fixture = createSourceReviewFixture(2, isolated);
        closeFixture = fixture.close;
        const captures: import('../tests/unit/workers/source-review-fixture').SourceReviewCapture[] = [];
        const agents = new QualifiedSourceReviewAgents(fixture.store, captureSourceReview(captures));
        agents.qualification = fixture.decision;
        await agents.run('pm', fixture.task(), SourceReviewSchema, fixture.options);
        if (captures.length !== 1 || captures[0].program !== 'codex' || !captures[0].readOnly
            || captures[0].args[captures[0].args.indexOf('--model') + 1] !== 'fixture-model')
            throw new Error('Expected exactly one qualified read-only capture');
        const revision = spawnSync('git', ['rev-parse', 'HEAD'], {
            cwd: fileURLToPath(new URL('../', import.meta.url)), encoding: 'utf8',
        });
        if (revision.status !== 0) throw new Error('Cannot resolve candidate revision');
        const input = join(isolated, 'fixture.json');
        writeFileSync(input, JSON.stringify({
            entry, revision: revision.stdout.trim(), capture: captures[0], protectedFile: fixture.protectedFile, alias: fixture.alias,
            files: [join(fixture.options.cwd, 'AGENTS.md'), fixture.decision.wiki, fixture.input.path, fixture.decision.inventory],
            binding: { repository: fixture.store.project.repository, observations: fixture.input.observations, path: fixture.input.path },
        }), { mode: 0o600 });
        const runner = fileURLToPath(new URL('./qualify-source-review.py', import.meta.url));
        const verified = spawnSync('/usr/bin/python3', ['-I', '-S', '-B', runner, input], {
            cwd: isolated, env: { HOME: isolated, PATH: '/usr/local/bin:/usr/bin:/bin', LANG: 'C' },
            encoding: 'utf8', timeout: 60_000, maxBuffer: 1024 * 1024,
        });
        if (!verified.stdout) throw new Error(verified.error?.message || 'The native diagnostic returned no receipt');
        const output = JSON.parse(verified.stdout);
        writeFileSync(receipt, JSON.stringify(output, null, 2) + '\n', { mode: 0o600 });
        if (verified.status !== 0 || output.status !== 'passed') throw new Error(`Installed profile unqualified. See ${receipt}`);
        console.log(receipt);
    } catch (error) {
        try { writeFileSync(receipt, JSON.stringify({ status: 'unqualified', reason: (error as Error).message }, null, 2), { flag: 'wx', mode: 0o600 }); }
        catch (writeError) { if ((writeError as NodeJS.ErrnoException).code !== 'EEXIST') throw writeError; }
        console.error(receipt);
        throw error;
    } finally {
        closeFixture?.();
        rmSync(isolated, { recursive: true, force: true });
    }
}

qualify().catch(error => { console.error((error as Error).message); process.exitCode = 1; });
