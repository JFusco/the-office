import { constants, createCipheriv, createHash, generateKeyPairSync, publicEncrypt, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { crc32, gzipSync } from 'node:zlib';
import { CMS_COVERAGE_SOURCE } from '../../../../src/contracts/cms-source-coverage';
import type { OfficeProject } from '../../../../src/shared';
import { cmsCaptureArtifactName, cmsCaptureEntry } from '../../../../server/maintenance/cms-handoff/archive';
import type { CmsSourceHandoffPolicy } from '../../../../server/maintenance/cms-handoff/policy';
import { cmsCaptureJobName, cmsCaptureStepName, cmsWorkflowPath, type CmsCaptureSelection } from '../../../../server/maintenance/cms-handoff/producer';
import { cmsComparisonUrl, cmsScannerBlob } from '../../../../server/maintenance/cms-handoff/replay';
import { releaseIdentityPattern } from '../../../../server/maintenance/cms-source-coverage-instructions';
import type { command } from '../../../../server/workers/process';

const digest = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');
const fixtureKey = generateKeyPairSync('rsa', { modulusLength: 2048 });
const recipientFingerprint = digest(fixtureKey.publicKey.export({ type: 'spki', format: 'der' }));

function oneMemberZip(memberName: string, body: string) {
    const name = Buffer.from(memberName), value = Buffer.from(body), checksum = crc32(value);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50);
    local.writeUInt16LE(20, 4);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(value.length, 18);
    local.writeUInt32LE(value.length, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(value.length, 20);
    central.writeUInt32LE(value.length, 24);
    central.writeUInt16LE(name.length, 28);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50);
    end.writeUInt16LE(1, 8);
    end.writeUInt16LE(1, 10);
    end.writeUInt32LE(central.length + name.length, 12);
    end.writeUInt32LE(local.length + name.length + value.length, 16);
    return Buffer.concat([local, name, value, central, name, end]);
}

function gitBlob(value: unknown) {
    const bytes = Buffer.from(JSON.stringify(value));
    const sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    return { sha, size: bytes.length, encoding: 'base64', content: bytes.toString('base64') };
}

export function cmsCaptureFixture(
    project: OfficeProject, dataRoot: string, now = new Date(), selection: CmsCaptureSelection = { run: 81, attempt: 2 },
    reviewedIdentities = ['November-Known', 'november-example'],
) {
    const time = (offset: number) => new Date(Math.floor(now.getTime() / 1000) * 1000 + offset).toISOString();
    const policy: CmsSourceHandoffPolicy = {
        repositoryId: 845, workflowId: 372, producerCommit: 'a'.repeat(40), issueNumber: 123, issueNode: 'ISSUE_node_123',
    };
    const repo = { id: policy.repositoryId, full_name: project.repository };
    const origin = {
        repository: project.repository, repositoryId: repo.id, workflowId: policy.workflowId,
        workflowRef: project.repository + '/' + cmsWorkflowPath + '@refs/heads/' + project.target,
        workflowSha: policy.producerCommit, scannerCheckout: policy.producerCommit, ...selection, checkRunId: selection.run === 81 ? 600 + selection.attempt : selection.run * 10 + selection.attempt,
    };
    const checkRun = 'https://api.github.com/repos/' + project.repository + '/check-runs/' + origin.checkRunId;
    const name = cmsCaptureArtifactName(origin);
    const runPath = 'actions/runs/' + selection.run;
    const attemptPath = runPath + '/attempts/' + selection.attempt;
    const jobsPath = attemptPath + '/jobs?per_page=100';
    const listPath = runPath + '/artifacts?name=' + name + '&per_page=100';
    const artifactId = selection.run === 81 && selection.attempt === 2 ? 444 : 1000 + selection.run * 10 + selection.attempt;
    const recordPath = 'actions/artifacts/' + artifactId;
    const shape = { kind: 'list', identityPattern: releaseIdentityPattern, identityFlags: 'gi', identityCapture: 1 };
    const registry = { sources: [{
        id: CMS_COVERAGE_SOURCE.id, url: CMS_COVERAGE_SOURCE.url,
        allowedHosts: ['docs.optimizely.com'], role: 'release-index', version: { mode: 'release-index' }, extract: shape,
    }] };
    const lock = { sources: [{
        sourceId: CMS_COVERAGE_SOURCE.id, sourceRole: 'release-index', sourceVersion: { mode: 'release-index' },
        reviewStatus: 'reviewed', extraction: shape, identities: reviewedIdentities,
    }] };
    const registryBlob = gitBlob(registry), lockBlob = gitBlob(lock);
    const rootTree = 'b'.repeat(40), sourcesTree = 'c'.repeat(40), scriptsTree = 'd'.repeat(40);
    const dirEntry = (path: string, sha: string) => ({ path, mode: '040000', type: 'tree', sha });
    const fileEntry = (path: string, sha: string) => ({ path, mode: '100644', type: 'blob', sha });
    const responses = new Map<string, unknown>([
        [attemptPath, {
            id: selection.run, run_attempt: selection.attempt, workflow_id: policy.workflowId,
            path: cmsWorkflowPath + '@refs/heads/' + project.target, event: 'schedule',
            status: 'completed', conclusion: 'success', repository: repo, head_repository: repo,
            head_branch: project.target, head_sha: policy.producerCommit, run_started_at: time(-60_000), updated_at: time(-10_000),
        }],
        [jobsPath, { total_count: 1, jobs: [{
            name: cmsCaptureJobName, check_run_url: checkRun, run_id: selection.run, head_sha: policy.producerCommit,
            status: 'completed', conclusion: 'success', started_at: time(-55_000), completed_at: time(-15_000),
            steps: [{ name: cmsCaptureStepName, status: 'completed', conclusion: 'success', started_at: time(-51_000), completed_at: time(-31_000) }],
        }] }],
        ['git/commits/' + policy.producerCommit, { sha: policy.producerCommit, tree: { sha: rootTree } }],
        ['git/trees/' + rootTree, { sha: rootTree, truncated: false, tree: [
            dirEntry('sources', sourcesTree), dirEntry('scripts', scriptsTree), fileEntry('sources.lock.json', lockBlob.sha),
        ] }],
        ['git/trees/' + sourcesTree, { sha: sourcesTree, truncated: false, tree: [fileEntry('official-sources.json', registryBlob.sha)] }],
        ['git/trees/' + scriptsTree, { sha: scriptsTree, truncated: false, tree: [fileEntry('source-scan.mjs', cmsScannerBlob)] }],
        ['git/blobs/' + registryBlob.sha, registryBlob],
        ['git/blobs/' + lockBlob.sha, lockBlob],
    ]);
    const response = (url: string, html: string) => ({
        requestedUrl: url, effectiveUrl: url, status: 200, redirects: [] as string[], capturedAt: time(-40_000), sha256: digest(html), html,
    });
    const registered = '<h1> CMS <span>version</span>\n support <strong>policy</strong> </h1>' +
        '<!-- <h3 id="november-fake"> --><script><h2 id="november-demo"></script><style><h3 id="november-style"></style>';
    const comparison = '<h1>2026 Optimizely CMS 12 release notes</h1><h2 id="November-Known"><H3 ID="november-example"><h2 id="November-Known">';
    const payload = { origin, registered: response(CMS_COVERAGE_SOURCE.url, registered), comparison: response(cmsComparisonUrl, comparison) };
    const recipientPath = join(dataRoot, 'cms-source-evidence.pem');
    writeFileSync(recipientPath, fixtureKey.privateKey.export({ type: 'pkcs8', format: 'pem' }), { flag: 'wx', mode: 0o600 });

    let sealed = '', zip = Buffer.alloc(0), entries = cmsCaptureEntry + '\n';
    const replaceCapture = (value: typeof payload, aadOverride?: Array<string | number>) => {
        const bound = value.origin;
        const context = aadOverride ?? ['office-cms-source-capture-v1', bound.repository, bound.repositoryId, bound.workflowId,
            bound.workflowRef, bound.workflowSha, bound.scannerCheckout, bound.run, bound.attempt, bound.checkRunId, recipientFingerprint];
        const key = randomBytes(32), nonce = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', key, nonce, { authTagLength: 16 });
        cipher.setAAD(Buffer.from(JSON.stringify(context)));
        const ciphertext = Buffer.concat([cipher.update(gzipSync(JSON.stringify(value))), cipher.final()]);
        sealed = JSON.stringify({
            version: 1, recipient: recipientFingerprint, nonce: nonce.toString('base64'),
            tag: cipher.getAuthTag().toString('base64'), ciphertext: ciphertext.toString('base64'),
            key: publicEncrypt({ key: fixtureKey.publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, key).toString('base64'),
        });
        zip = oneMemberZip(cmsCaptureEntry, sealed);
        const metadata = {
            id: artifactId, name, expired: false, digest: 'sha256:' + digest(zip), size_in_bytes: zip.length,
            created_at: time(-20_000), expires_at: time(60_000), workflow_run: {
                id: selection.run, repository_id: repo.id, head_repository_id: repo.id, head_branch: project.target, head_sha: policy.producerCommit,
            },
        };
        responses.set(recordPath, metadata);
        responses.set(listPath, { total_count: 1, artifacts: [structuredClone(metadata)] });
    };
    replaceCapture(payload);
    const calls: { program: string; args: string[] }[] = [];
    const execute: typeof command = async (program, args, options) => {
        calls.push({ program, args });
        if (!options?.readOnly) throw new Error('Unexpected CMS fixture provider write');
        if (program === 'unzip') {
            const zipPath = args[0] === '-Z' ? args[2] : args[1];
            if (!readFileSync(zipPath).equals(zip)) throw new Error('Unexpected selected archive');
            if (!options.stdoutPath) throw new Error('Unexpected unbounded ZIP command');
            if (args[0] === '-Z' && args[1] === '-1') {
                writeFileSync(options.stdoutPath, entries, { flag: 'wx', mode: 0o600 });
                return '';
            }
            if (args[0] !== '-p' || args[2] !== cmsCaptureEntry) throw new Error('Unexpected ZIP extraction');
            writeFileSync(options.stdoutPath, sealed, { flag: 'wx', mode: 0o600 });
            return '';
        }
        const endpoint = args.find(arg => arg.startsWith('repos/' + project.repository + '/'));
        if (program !== 'gh' || args[0] !== 'api' || !endpoint || args.includes('POST') || args.includes('PATCH'))
            throw new Error('Unexpected CMS fixture command');
        const path = endpoint.slice(('repos/' + project.repository + '/').length);
        if (path === recordPath + '/zip' && options.stdoutPath) {
            writeFileSync(options.stdoutPath, zip, { flag: 'wx', mode: 0o600 });
            return '';
        }
        if (!responses.has(path)) throw new Error('Unrecognized synthetic provider path: ' + path);
        return JSON.stringify(responses.get(path));
    };

    return {
        policy, selection, execute, responses, calls, origin, payload, replaceCapture, recipientPath, time, attemptPath, jobsPath, listPath,
        recordPath, rootTree, sourcesTree, scriptsTree, registryBlob, lockBlob,
        setEntries(value: string) { entries = value; },
    };
}
