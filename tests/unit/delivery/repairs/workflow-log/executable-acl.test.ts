import { execFileSync } from 'node:child_process';
import { lstatSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { executableAclsExcludeGrants } from '../../../../../server/delivery/repairs/workflow-log/executable-acl';

const nodes = [{path:'/fixture',dev:1,ino:2},{path:'/fixture/gh',dev:1,ino:3}];
function acl(...tags: number[]) {
    const bytes = Buffer.alloc(44 + tags.length * 24);
    bytes.writeUInt32LE(0x012cc16d); bytes.writeUInt32LE(tags.length,36);
    tags.forEach((tag,i) => { bytes.writeUInt32LE(tag,44+24*i+16); bytes.writeUInt32LE(0xffffffff,44+24*i+20); });
    return bytes.toString('hex');
}
test('requires one positive supported ACL observation per inode: absent, empty or deny-only', () => {
    for (const records of [['absent',acl()], [acl(2),acl(0x12,2)]])
        expect(executableAclsExcludeGrants(nodes, () => records.join('\n')+'\n','darwin')).toBe(true);
    for (const records of [[acl(1),'absent'],['absent',acl(2,1)],['absent',acl(3)],['absent','unreadable'],['absent'],['absent',acl().slice(2)]])
        expect(executableAclsExcludeGrants(nodes, () => records.join('\n')+'\n','darwin')).toBe(false);
    expect(executableAclsExcludeGrants(nodes, () => { throw new Error('unavailable'); },'darwin')).toBe(false);
    expect(executableAclsExcludeGrants(nodes, () => 'absent\nabsent\n','linux')).toBe(false);
});

test.skipIf(process.platform !== 'darwin')('the system ACL reader binds the actual fixture inode and rejects an explicit write grant', () => {
    const root = mkdtempSync(join(tmpdir(), 'office-acl-fixture-')), path = join(root, 'image');
    const inode = () => { const { dev, ino } = lstatSync(path); return { path, dev, ino }; };
    try {
        writeFileSync(path, 'first synthetic image', { mode: 0o600 });
        const original = inode();
        expect(executableAclsExcludeGrants([original])).toBe(true);

        renameSync(path, join(root, 'original'));
        writeFileSync(path, 'replacement synthetic image', { mode: 0o600 });
        const replacement = inode();
        expect(replacement.ino).not.toBe(original.ino);
        expect(executableAclsExcludeGrants([original])).toBe(false);
        expect(executableAclsExcludeGrants([replacement])).toBe(true);

        // The temporary directory remains private. POSIX mode and inode stay fixed.
        execFileSync('/bin/chmod', ['+a', 'group:everyone allow write', path], { timeout: 2000 });
        expect(inode()).toEqual(replacement);
        expect(executableAclsExcludeGrants([replacement])).toBe(false);
    } finally { rmSync(root, { recursive: true, force: true }); }
});
