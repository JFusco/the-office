import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { verify } from 'sigstore';
import { z } from 'zod';

const registry = 'https://registry.npmjs.org/';
const issuer = 'https://token.actions.githubusercontent.com';
const provenance = 'https://slsa.dev/provenance/v1';
const statementSchema = z.object({
    _type: z.literal('https://in-toto.io/Statement/v1'),
    predicateType: z.literal(provenance),
    subject: z.array(z.object({ name: z.string(), digest: z.object({ sha512: z.string() }) })).length(1),
    predicate: z.object({
        runDetails: z.object({ metadata: z.object({ invocationId: z.string() }) }),
        buildDefinition: z.object({ resolvedDependencies: z.array(z.object({
            uri: z.string(), digest: z.object({ gitCommit: z.string().optional() }).optional(),
        })) }),
    }),
});
type Fetch = typeof fetch;

async function bytes(read: Fetch, path: string, limit: number) {
    const response = await read(registry + path, { redirect: 'error', signal: AbortSignal.timeout(30_000) });
    if (!response.ok || !response.body) throw new Error('npm publication evidence is unavailable');
    const reader = response.body.getReader();
    const parts: Uint8Array[] = [];
    let total = 0;
    try {
        for (;;) {
            const chunk = await reader.read();
            if (chunk.done) return Buffer.concat(parts, total);
            total += chunk.value.length;
            if (total > limit) throw new Error('npm publication evidence exceeds the read limit');
            parts.push(chunk.value);
        }
    } finally { await reader.cancel().catch(() => {}); }
}

export type NpmPublication = {
    name: string; version: string; commit: string; repository: string; branch: string;
    run: number; attempt: number; source: string;
};

export async function verifyNpmPublication(expected: NpmPublication, read: Fetch = fetch, verifyBundle = verify) {
    const { name, version, commit, repository, branch, run, attempt, source } = expected;
    if (!/^(?:@[a-z0-9][a-z0-9_.-]*\/)?[a-z0-9][a-z0-9_.-]*$/.test(name) || name.includes('..') ||
        !/^\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(version) || !/^[\w.-]+\/[\w.-]+$/.test(repository))
        throw new Error('Invalid published package identity');
    const packageKey = encodeURIComponent(name), suffix = name.split('/').at(-1);
    const tarballPath = name + '/-/' + suffix + '-' + version + '.tgz';
    const manifest = z.object({
        name: z.literal(name), version: z.literal(version), gitHead: z.literal(commit),
        repository: z.object({ url: z.string() }),
        dist: z.object({ tarball: z.literal(registry + tarballPath), integrity: z.string().regex(/^sha512-[A-Za-z0-9+/]{86}==$/) }),
    }).parse(JSON.parse((await bytes(read, packageKey + '/' + version, 512 * 1024)).toString()));
    const repo = 'https://github.com/' + repository;
    if (manifest.repository.url.replace(/^git\+/, '').replace(/\.git$/, '') !== repo)
        throw new Error('npm package repository does not match the merged pull request');
    const archive = await bytes(read, tarballPath, 16 * 1024 ** 2);
    const digest = createHash('sha512').update(archive).digest();
    if ('sha512-' + digest.toString('base64') !== manifest.dist.integrity)
        throw new Error('npm archive digest does not match its registry metadata');
    const entries = z.object({ attestations: z.array(z.object({
        predicateType: z.string(), bundle: z.object({ dsseEnvelope: z.object({ payload: z.string() }).passthrough() }).passthrough(),
    })).max(30) }).parse(JSON.parse((await bytes(read, '-/npm/v1/attestations/' + packageKey + '@' + version, 1024 * 1024)).toString()));
    const signed = entries.attestations.filter(entry => entry.predicateType === provenance);
    if (signed.length !== 1) throw new Error('An exact signed npm build provenance statement is required');
    const bundle = signed[0].bundle;
    const identity = repo + '/.github/workflows/release.yml@refs/heads/' + branch;
    const cache = await mkdtemp(join(tmpdir(), 'office-publisher-verification-'));
    const signer = await verifyBundle(bundle as Parameters<typeof verify>[0], {
        certificateIssuer: issuer, certificateIdentityURI: identity, tufCachePath: cache, ctLogThreshold: 1, tlogThreshold: 1, timeout: 8000, retry: 1,
    }).finally(() => rm(cache, { recursive: true, force: true }));
    if (signer.identity?.subjectAlternativeName !== identity || signer.identity.extensions?.issuer !== issuer)
        throw new Error('The npm provenance certificate does not match the configured publisher');
    const attested = statementSchema.parse(JSON.parse(Buffer.from(bundle.dsseEnvelope.payload, 'base64').toString()));
    const [subject] = attested.subject;
    const purl = 'pkg:npm/' + name.replace(/^@/, '%40') + '@' + version;
    const dependency = attested.predicate.buildDefinition.resolvedDependencies.filter(item =>
        item.uri === 'git+' + repo + '@refs/heads/' + branch);
    if (subject.name !== purl || subject.digest.sha512 !== digest.toString('hex') ||
        attested.predicate.runDetails.metadata.invocationId !== repo + '/actions/runs/' + run + '/attempts/' + attempt ||
        dependency.length !== 1 || dependency[0].digest?.gitCommit !== source)
        throw new Error('npm provenance does not bind the archive to the exact successor workflow attempt and source');
    return manifest.dist.integrity;
}
