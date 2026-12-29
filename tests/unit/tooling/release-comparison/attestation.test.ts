import { generateKeyPairSync, sign, verify } from 'node:crypto';
import { satisfies } from 'semver';
import { expect } from 'vitest';
import { digest, pair } from './pair.ts';

pair('Accessibility Standards #258 binds a signed artifact to the release run', ({ candidate }) => {
  const consumer = '24.14.0', publisher = '26.15.1';
  const engine = candidate ? '^22.22.2 || ^24.15.0 || >=26.0.0' : '^20.17.0 || >=22.9.0';
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const artifact = Buffer.from('local package 1.0.5');
  const envelope = Buffer.from(JSON.stringify({ run: 'release-42', digest: digest(artifact) }));
  const signature = sign(null, envelope, privateKey);

  // Synthetic engine constraints and envelope, real local signature verification.
  function check(runtime: string, run: string, proof: Buffer, artifactBytes: Buffer) {
    if (!satisfies(runtime, engine)) throw new Error('unsupported publisher runtime');
    if (!verify(null, envelope, publicKey, proof)) throw new Error('invalid signature');
    const saved = JSON.parse(envelope.toString());
    if (saved.run !== run) throw new Error('wrong publication run');
    return saved.digest === digest(artifactBytes);
  }
  expect(check(publisher, 'release-42', signature, artifact)).toBe(true);
  expect(check(publisher, 'release-42', signature, Buffer.from('local package 1.0.6'))).toBe(false);
  if (candidate) expect(() => check(consumer, 'release-42', signature, artifact)).toThrow('unsupported publisher runtime');
  else expect(check(consumer, 'release-42', signature, artifact)).toBe(true);
  expect(() => check(publisher, 'release-41', signature, artifact)).toThrow('wrong publication run');
  const altered = Buffer.from(signature);
  altered[0] ^= 1;
  expect(() => check(publisher, 'release-42', altered, artifact)).toThrow('invalid signature');
  return { modeled: { consumer, publisher, engine }, verifier: 'node:crypto', wrongRun: 'rejected', altered: 'rejected', swappedArtifact: 'rejected' };
});
