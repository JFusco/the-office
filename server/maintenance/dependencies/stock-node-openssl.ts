import { lstatSync, realpathSync } from 'node:fs';
import { supplyWait } from './dependency-policy';
import { protectedFileDigest } from './protected-files';

export const stockNodeOpenSslConfig = {
    path: '/System/Library/OpenSSL/openssl.cnf',
    sha256: '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa',
} as const;
export const stockOpenSslParents = ['/', '/System', '/System/Library', '/System/Library/OpenSSL'] as const;

export function verifyStockNodeOpenSslFile(role: 'materializer' | 'native-lifecycle') {
    for (const parent of stockOpenSslParents) {
        const st = lstatSync(parent, { throwIfNoEntry: false });
        if (!st?.isDirectory() || realpathSync(parent) !== parent || st.uid !== 0 || (st.mode & 0o022))
            return supplyWait('policy', 'An OpenSSL configuration ancestor is not a trusted physical directory');
    }
    const { path, sha256 } = stockNodeOpenSslConfig;
    const st = lstatSync(path, { throwIfNoEntry: false });
    if (!st?.isFile() || st.uid !== 0 || st.nlink !== 1 || (st.mode & 0o7777) !== 0o644 || st.size !== 9390 ||
        protectedFileDigest(path, 9390) !== sha256)
        return supplyWait('policy', `The stock OpenSSL configuration differs from its exact ${role} pin`);
}
