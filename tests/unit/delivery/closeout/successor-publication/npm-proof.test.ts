import { createHash } from 'node:crypto';
import { expect, test, vi } from 'vitest';
import { verifyNpmPublication } from '../../../../../server/delivery/closeout/successor-publication/npm-proof';

const expected = {
    name: 'fixture-package', version: '1.2.3', commit: 'a'.repeat(40), source: 'b'.repeat(40),
    repository: 'fixture/fixture-package', branch: 'main', run: 12, attempt: 1,
};
const repository = 'https://github.com/' + expected.repository;
const identity = repository + '/.github/workflows/release.yml@refs/heads/main';
const issuer = 'https://token.actions.githubusercontent.com';
const registry = 'https://registry.npmjs.org/';

function fixture() {
    const archive = 'test archive';
    const digest = createHash('sha512').update(archive).digest();
    const integrity = 'sha512-' + digest.toString('base64');
    const manifest = {
        name: expected.name, version: expected.version, repository: { url: 'git+' + repository + '.git' },
        gitHead: expected.commit, dist: { tarball: registry + expected.name + '/-/' + expected.name + '-' + expected.version + '.tgz', integrity },
    };
    const statement = {
        _type: 'https://in-toto.io/Statement/v1', predicateType: 'https://slsa.dev/provenance/v1',
        subject: [{ name: 'pkg:npm/' + expected.name + '@' + expected.version, digest: { sha512: digest.toString('hex') } }],
        predicate: {
            runDetails: { metadata: { invocationId: repository + '/actions/runs/12/attempts/1' } },
            buildDefinition: { resolvedDependencies: [{ uri: 'git+' + repository + '@refs/heads/main', digest: { gitCommit: expected.source } }] },
        },
    };
    const certificate = { subjectAlternativeName: identity, extensions: { issuer } };
    const verify = vi.fn(async () => ({ identity: certificate })) as never;
    let payload = archive;
    const read = vi.fn(async (input: URL | RequestInfo) => {
        const path = String(input);
        if (path === manifest.dist.tarball) return new Response(payload);
        if (path === registry + expected.name + '/' + expected.version) return Response.json(manifest);
        if (path === registry + '-/npm/v1/attestations/' + expected.name + '@' + expected.version) {
            return Response.json({ attestations: [{ predicateType: statement.predicateType, bundle: { dsseEnvelope: {
                payload: Buffer.from(JSON.stringify(statement)).toString('base64'),
            } } }] });
        }
        throw new Error('Unexpected registry read: ' + path);
    });
    return { read, verify, statement, manifest, certificate, integrity, corrupt: () => { payload += ' changed'; } };
}
test('accepts only the expected package digest and bound signature', async () => {
    const x = fixture();
    await expect(verifyNpmPublication(expected, x.read, x.verify)).resolves.toBe(x.integrity);
    expect(x.verify).toHaveBeenCalledOnce();
    expect(x.verify).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
        certificateIssuer: issuer, certificateIdentityURI: identity,
    }));
});
test.each(['unrelated run', 'unrelated source', 'wrong signer', 'changed archive', 'foreign registry'])(
    'refuses %s', async condition => {
        const x = fixture();
        if (condition === 'unrelated run') x.statement.predicate.runDetails.metadata.invocationId = repository + '/actions/runs/15/attempts/1';
        if (condition === 'unrelated source') x.statement.predicate.buildDefinition.resolvedDependencies[0].digest.gitCommit = 'd'.repeat(40);
        if (condition === 'wrong signer') x.certificate.subjectAlternativeName = repository;
        if (condition === 'changed archive') x.corrupt();
        if (condition === 'foreign registry') x.manifest.dist.tarball = 'https://example.com/archive.tgz';
        await expect(verifyNpmPublication(expected, x.read, x.verify)).rejects.toThrow();
        expect(x.read.mock.calls.every(([path]) => String(path).startsWith(registry))).toBe(true);
    },
);
