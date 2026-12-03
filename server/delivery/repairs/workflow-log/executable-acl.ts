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

/** Darwin kauth_filesec, exported by acl_copy_ext_native. */
function aclRecordHasGrant(record: string) {
    if (record === 'absent') return false;
    if (record.length > 2 * (44 + 128 * 24) || !/^(?:[a-f0-9]{2})+$/.test(record))
        throw new Error('Invalid system ACL observation');
    const bytes = Buffer.from(record, 'hex');
    if (bytes.length < 44 || bytes.readUInt32LE(0) !== 0x012cc16d) throw new Error('Invalid system ACL observation');
    const count = bytes.readUInt32LE(36);
    if (count > 128 || bytes.length !== 44 + 24 * count) throw new Error('Invalid system ACL observation');
    let grant = false;
    for (let i = 0; i < count; i++) {
        // Mask the recognized inheritance flags, leaving KAUTH_ACE_PERMIT or KAUTH_ACE_DENY.
        const tag = bytes.readUInt32LE(44 + 24 * i + 16) & ~0x1f0;
        if (tag !== 1 && tag !== 2) throw new Error('Invalid system ACL observation');
        if (tag === 1) grant = true;
    }
    return grant;
}

/** Report grants only after validating the entire ACL observation. */
export function hasAclGrants(nodes: Inode[], read = readSystemAcls, platform = process.platform) {
    if (platform !== 'darwin' || !nodes.length || nodes.length > 64) throw new Error('System ACL unavailable');
    const records = read(nodes).split('\n');
    if (records.length !== nodes.length + 1 || records.pop() !== '') throw new Error('Invalid system ACL observation');
    return records.map(aclRecordHasGrant).includes(true);
}

export function executableAclsExcludeGrants(nodes: Inode[], read?: typeof readSystemAcls, platform?: NodeJS.Platform) {
    try { return !hasAclGrants(nodes, read, platform); }
    catch { return false; }
}
