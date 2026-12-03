import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { afterEach, expect, test } from 'vitest';

const execute = promisify(execFile);
const directories: string[] = [];
afterEach(() => { for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true }); });

const cli = new URL('../../../../server/cli.ts', import.meta.url).pathname;
const preload = 'data:text/javascript,' + encodeURIComponent(`
    import { appendFileSync } from 'node:fs';
    globalThis.fetch = async (url, init) => {
        const request = { url: String(url), method: init.method, body: JSON.parse(init.body) };
        appendFileSync(process.env.OFFICE_TEST_FETCH_LOG, JSON.stringify(request) + String.fromCharCode(10));
        return Response.json({ status: 'recorded' });
    };
`);

const valid = ['--project', 'cms-field-vocabulary', '--run', '9007199254740991', '--attempt', '2'];

function cliFixture() {
    const directory = mkdtempSync(join(tmpdir(), 'office-cms-handoff-cli-'));
    directories.push(directory);
    const log = join(directory, 'fetch.jsonl');
    writeFileSync(log, '');
    return {
        request: (...args: string[]) => execute(process.execPath, ['--import', 'tsx', '--import', preload, cli, 'verify-cms-source-handoff', ...args], {
            env: { ...process.env, OFFICE_DATA_ROOT: directory, OFFICE_TEST_FETCH_LOG: log }, encoding: 'utf8', timeout: 20_000,
        }),
        reads: () => readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(line => JSON.parse(line)),
    };
}

test.each([
    ['first CMS then conflicting project', [...valid, '--project', 'brain']],
    ['repeated CMS project', [...valid, '--project', 'cms-field-vocabulary']],
    ['missing project', valid.slice(2)],
    ['combined project spelling', ['--project=cms-field-vocabulary', ...valid.slice(2)]],
    ['unsafe run', ['--project', 'cms-field-vocabulary', '--run', '9007199254740993', '--attempt', '2']],
    ['fractional attempt', [...valid.slice(0, -1), '1.0000000000000001']],
    ['trailing whitespace', [...valid.slice(0, -1), '2\n']],
] as const)('the real CLI refuses %s before fetch', async (_label, args) => {
    const fixture = cliFixture();
    await expect(fixture.request(...args)).rejects.toMatchObject({ code: 2 });
    expect(fixture.reads()).toEqual([]);
});

test('the real CLI posts one explicit project and exact decimal text', async () => {
    const fixture = cliFixture();
    expect(JSON.parse((await fixture.request(...valid)).stdout)).toEqual({ status: 'recorded' });
    const [request, ...extra] = fixture.reads();
    expect(extra).toEqual([]);
    expect(request).toMatchObject({
        method: 'POST', body: { action: 'verify-cms-source-handoff', run: '9007199254740991', attempt: '2' },
    });
    const url = new URL(request.url);
    expect(url.pathname).toBe('/api/commands');
    expect([...url.searchParams]).toEqual([['project', 'cms-field-vocabulary']]);
});
