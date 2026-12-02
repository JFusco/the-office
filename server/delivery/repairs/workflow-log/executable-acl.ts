import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

type Inode = { path: string; dev: number; ino: number };
const reader = fileURLToPath(new URL('./executable-acl.rb', import.meta.url));

function readSystemAcls(nodes: Inode[]) {
    const args = ['--disable-gems', reader, ...nodes.flatMap(n => [n.path, String(n.dev), String(n.ino)])];
    const r = spawnSync('/usr/bin/ruby', args, { cwd: '/', env: { LC_ALL: 'C' }, shell: false,
        timeout: 2000, killSignal: 'SIGKILL', maxBuffer: 512 * 1024, encoding: 'utf8' });
    if (r.error || r.status !== 0 || r.signal || r.stderr) throw new Error('System ACL unavailable');
    return r.stdout;
}

/** Darwin kauth_filesec, exported by acl_copy_ext_native. A deny-only ACL cannot grant replacement. */
function noGrants(record: string) {
    if (record === 'absent') return true;
    if (!/^(?:[a-f0-9]{2})+$/.test(record) || record.length > 2 * (44 + 128 * 24)) return false;
    const bytes = Buffer.from(record, 'hex');
    if (bytes.length < 44 || bytes.readUInt32LE(0) !== 0x012cc16d) return false;
    const count = bytes.readUInt32LE(36);
    if (count > 128 || bytes.length !== 44 + 24 * count) return false;
    for (let i = 0; i < count; i++) {
        const flags = bytes.readUInt32LE(44 + 24 * i + 16);
        // Recognized inheritance flags and KAUTH_ACE_DENY only (Darwin sys/kauth.h).
        if ((flags & ~0x1f0) !== 2) return false;
    }
    return true;
}
export function executableAclsExcludeGrants(nodes: Inode[], read = readSystemAcls, platform = process.platform) {
    if (platform !== 'darwin' || !nodes.length || nodes.length > 64) return false;
    try {
        const text = read(nodes);
        if (!text.endsWith('\n')) return false;
        const records = text.slice(0, -1).split('\n');
        return records.length === nodes.length && records.every(noGrants);
    } catch { return false; }
}
