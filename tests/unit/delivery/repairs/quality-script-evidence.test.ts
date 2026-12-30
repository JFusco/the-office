import { expect, test } from 'vitest';
import { verifiedCIRetry } from '../../../../server/delivery/repairs/verified-ci-retry';
import { ciFixture, newHead } from '../../../fixtures/ci-repair';
import { qualityScript } from '../../../fixtures/quality-script';

function setup() {
    const f = ciFixture();
    f.job.mergeCommit = newHead;
    f.job.ciDiagnosticInput = { version: 1, state: 'complete', receiptSha256: 'a'.repeat(64), disposition: 'unknown',
        owner: { repository: f.store.project.repository, project: f.store.project.id, job: f.job.id,
            merge: newHead, run: 123, attempt: 1, invocation: crypto.randomUUID() } };
    return { ...f, ...qualityScript(f), verify: () => verifiedCIRetry(f.delivery, f.job) };
}

test('proves a script-based retry using only merge-pinned GETs and matching current coverage', async () => {
    const f = setup();
    const proof = await f.verify();
    expect(proof).toMatchObject({ failure: f.failure, runs: [f.current], publication: {
        readOnlyBlob: f.file.sha, tree: f.listing.sha, script: f.script.path, scriptBlob: f.script.sha,
        inputs: [{ path: 'package.json', blob: f.files[2].sha }],
    } });
    await expect(f.verify()).resolves.toEqual(proof);
    expect(f.calls.filter(path => path === 'branches/main')).toHaveLength(4);
    expect(f.calls.filter(path => path.startsWith('contents/')).every(path => path.endsWith('?ref=' + newHead))).toBe(true);
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['digest', 'workflow digest', 'oversized workflow', 'oversized script', 'workflow drift', 'script drift', 'publish', 'credentials', 'setup', 'install', 'secret', 'downstream',
    'input', 'directory', 'tree', 'truncated', 'duplicate', 'link', 'attributes', 'commit', 'inactive', 'other workflow', 'wrong id',
    'wrong default', 'late change', 'extra run', 'late extra run', 'unreadable', 'publisher', 'missing proof'])('blocks %s', async mode => {
    const f = setup();
    const other = 'f'.repeat(40);
    if (mode === 'digest') f.script.content = 'YQ==';
    if (mode === 'workflow digest') f.file.sha = other;
    if (mode === 'oversized workflow') f.update(f.file, f.workflow + '# ' + 'a'.repeat(50 * 1024));
    if (mode === 'oversized script') f.update(f.script, 'set -eu\ntest -f ' + 'a'.repeat(50 * 1024));
    if (mode === 'workflow drift') f.files[0].sha = other;
    if (mode === 'script drift') f.files[1].sha = other;
    if (mode === 'publish') f.update(f.script, 'set -eu\nnpm publish');
    if (mode === 'credentials') f.update(f.file, f.workflow.replace('false', 'true'));
    if (mode === 'setup') f.update(f.file, f.workflow.replace('actions/checkout', 'actions/setup-node'));
    if (mode === 'install') f.update(f.file, f.workflow.replace('bash', 'npm ci && bash'));
    if (mode === 'secret') f.update(f.file, f.workflow + 'env: {TOKEN: "$' + '{{ secrets.KEY }}"}');
    if (mode === 'downstream') f.files.push({ ...f.files[0], path: '.github/workflows/publish.yaml' });
    if (mode === 'input') f.files.splice(2, 1);
    if (mode === 'directory') f.files.splice(3, 1);
    if (mode === 'tree') f.listing.sha = other;
    if (mode === 'truncated') f.listing.truncated = true;
    if (mode === 'duplicate') f.files.push(f.files[1]);
    if (mode === 'link') f.files[1].mode = '120000';
    if (mode === 'attributes') f.files.push({ ...f.files[2], path: 'scripts/.gitattributes' });
    if (mode === 'commit') f.commit.sha = other;
    if (mode === 'inactive') f.workflows.workflows[0].state = 'disabled';
    if (mode === 'other workflow') f.workflows.total_count++;
    if (mode === 'wrong id') f.workflows.workflows[0].id++;
    if (mode === 'wrong default') f.project.default_branch = 'different';
    if (mode === 'late change') f.delivery.verifyPR = async () => { f.branch.commit.sha = other; return f.pr; };
    const addRun = () => {
        f.page.total_count++;
        f.page.workflow_runs.push({ ...f.current, id: 456, event: 'workflow_dispatch' });
    };
    if (mode === 'extra run') addRun();
    if (mode === 'late extra run') f.delivery.verifyPR = async () => { addRun(); return f.pr; };
    if (mode === 'unreadable') f.delivery.api = async () => { throw Error('unavailable'); };
    if (mode === 'publisher') f.update(f.file, f.workflow + '      - run: npm publish\n');
    if (mode === 'missing proof') f.script.encoding = 'none';
    const reasons: Record<string, string> = {
        digest: 'Quality script blob changed',
        'workflow digest': 'Quality workflow blob changed',
        'oversized workflow': 'Quality source ' + f.file.path + ' exceeds the 65,536-character base64 limit',
        'oversized script': 'Quality source ' + f.script.path + ' exceeds the 65,536-character base64 limit',
        'missing proof': 'Quality script source unavailable',
        'extra run': 'Verify additional merge workflows before closeout',
        'late extra run': 'Verify additional merge workflows before closeout',
    };
    await expect(f.verify()).rejects.toThrow(reasons[mode]);
    expect(f.execute).not.toHaveBeenCalled();
});
