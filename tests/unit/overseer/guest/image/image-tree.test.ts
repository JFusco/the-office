import { expect, test } from 'vitest';
import { ImageTreeError, imageTree, type PackageContents } from '../../../../../server/overseer/guest/image/image-tree';
import type { TarEntry } from '../../../../../server/overseer/guest/image/tar-entries';

const dir = (path: string, mode = 0o755): TarEntry => ({ path, type: 'directory', mode, data: Buffer.alloc(0), linkTarget: null, pax: {} });
const file = (path: string, data = path, mode = 0o644): TarEntry => ({ path, type: 'file', mode, data: Buffer.from(data), linkTarget: null, pax: {} });
const link = (path: string, target: string): TarEntry => ({ path, type: 'symlink', mode: 0o777, data: Buffer.alloc(0), linkTarget: target, pax: {} });
const pkg = (name: string, ...entries: TarEntry[]): PackageContents => ({ package: name, entries });

const refused = (run: () => unknown, reason: RegExp) => {
    expect(run).toThrow(ImageTreeError);
    expect(run).toThrow(reason);
};
const paths = (entries: ReturnType<typeof imageTree>) => entries.map(entry => entry.path).sort();

const busybox = pkg('busybox-static', dir('bin'), file('bin/busybox.static', 'bb', 0o755), dir('etc'), file('etc/motd'), dir('usr'), dir('usr/share'), dir('usr/share/doc'), file('usr/share/doc/README'));
const python = pkg('python3', dir('usr'), dir('usr/lib'), dir('usr/lib/python3.14'), file('usr/lib/python3.14/json.py'), dir('usr/lib/python3.14/test'), file('usr/lib/python3.14/test/a.py'), dir('usr/bin'), file('usr/bin/python3.14', 'py', 0o755), link('usr/bin/python3', 'python3.14'));

test('only selected paths and their declared ancestors are taken, as cpio entries', () => {
    const entries = imageTree([busybox, python], [
        { package: 'busybox-static', include: ['bin/busybox.static'] },
        { package: 'python3', include: ['usr/bin/python3.14', 'usr/bin/python3', 'usr/lib/python3.14/**'] },
    ]);
    expect(paths(entries)).toEqual(['bin', 'bin/busybox.static', 'usr', 'usr/bin', 'usr/bin/python3', 'usr/bin/python3.14', 'usr/lib', 'usr/lib/python3.14', 'usr/lib/python3.14/json.py', 'usr/lib/python3.14/test', 'usr/lib/python3.14/test/a.py']);
    expect(entries.find(entry => entry.path === 'bin/busybox.static')).toEqual({ type: 'file', path: 'bin/busybox.static', mode: 0o755, bytes: Buffer.from('bb'), source: { package: 'busybox-static', member: 'bin/busybox.static' } });
    expect(entries.find(entry => entry.path === 'usr/bin/python3')).toEqual({ type: 'symlink', path: 'usr/bin/python3', target: 'python3.14' });
    expect(entries.find(entry => entry.path === 'usr')).toEqual({ type: 'directory', path: 'usr', mode: 0o755 });
    // A subtree pattern names its root and what lies under it, not a sibling sharing the prefix.
    const sibling = pkg('p', dir('a'), dir('a/b'), file('a/b/x'), dir('a/bc'), file('a/bc/y'));
    expect(paths(imageTree([sibling], [{ package: 'p', include: ['a/b/**'] }]))).toEqual(['a', 'a/b', 'a/b/x']);
    expect(imageTree([busybox], [])).toEqual([]);
});

test('selections must name supplied packages, match something and have declared ancestors', () => {
    refused(() => imageTree([busybox], [{ package: 'musl', include: ['lib/ld-musl-aarch64.so.1'] }]), /image path musl is selected but not supplied/);
    refused(() => imageTree([busybox], [{ package: 'busybox-static', include: ['bin/busybox'] }]), /image path bin\/busybox matches nothing in busybox-static/);
    refused(() => imageTree([busybox], [{ package: 'busybox-static', include: ['sbin/**'] }]), /matches nothing/);
    refused(() => imageTree([pkg('p', file('a/b/c'))], [{ package: 'p', include: ['a/b/c'] }]), /image path a\/b\/c has no directory entry for a in p/);
    refused(() => imageTree([pkg('p', dir('a'), file('a/b'), file('a/b/c'))], [{ package: 'p', include: ['a/b/c'] }]), /has no directory entry for a\/b in p/);
    refused(() => imageTree([busybox, busybox], []), /lists a package twice/);
    refused(() => imageTree([pkg('p', dir('a'), file('a/x'), file('a/x', 'again'))], [{ package: 'p', include: ['a/x'] }]), /image path p lists a path twice/);
});

test('a second destination is refused unless it is the same directory', () => {
    const other = pkg('other', dir('bin'), file('bin/busybox.static', 'impostor', 0o755), dir('etc', 0o700));
    expect(paths(imageTree([busybox, other], [{ package: 'busybox-static', include: ['bin/busybox.static'] }, { package: 'other', include: ['bin'] }]))).toEqual(['bin', 'bin/busybox.static']);
    refused(() => imageTree([busybox, other], [{ package: 'busybox-static', include: ['bin/**'] }, { package: 'other', include: ['bin/**'] }]), /image path bin\/busybox.static is supplied by both busybox-static and other/);
    refused(() => imageTree([busybox, other], [{ package: 'busybox-static', include: ['etc/motd'] }, { package: 'other', include: ['etc'] }]), /image path etc is a directory with mode 700 from other, but 755 from busybox-static/);
    refused(() => imageTree([busybox, pkg('p', file('bin'))], [{ package: 'busybox-static', include: ['bin'] }, { package: 'p', include: ['bin'] }]), /bin is supplied by both busybox-static and p/);
});

test('parents that are links resolve inside the image root; writes onto links are refused', () => {
    const base = pkg('base', dir('usr'), dir('usr/lib'), link('lib', 'usr/lib'), link('abs', '/usr/lib'), link('up', '../../usr/lib'), link('loop', 'loop'), file('usr/lib/data'), link('file-link', 'usr/lib/data'));
    const musl = pkg('musl', dir('lib'), file('lib/ld-musl-aarch64.so.1', 'ld', 0o755), dir('abs'), file('abs/x'), dir('up'), file('up/y'), dir('loop'), file('loop/z'), dir('file-link'), file('file-link/w'));
    const all = { package: 'base', include: ['usr/**', 'lib', 'abs', 'up', 'loop', 'file-link'] };
    const entries = imageTree([base, musl], [all, { package: 'musl', include: ['lib/ld-musl-aarch64.so.1', 'abs/x', 'up/y'] }]);
    expect(paths(entries)).toEqual(['abs', 'file-link', 'lib', 'loop', 'up', 'usr', 'usr/lib', 'usr/lib/data', 'usr/lib/ld-musl-aarch64.so.1', 'usr/lib/x', 'usr/lib/y']);
    expect(entries.find(entry => entry.path === 'lib')).toEqual({ type: 'symlink', path: 'lib', target: 'usr/lib' });
    // A file placed through a link keeps the member it came from.
    expect(entries.find(entry => entry.path === 'usr/lib/ld-musl-aarch64.so.1')).toMatchObject({ source: { package: 'musl', member: 'lib/ld-musl-aarch64.so.1' } });
    refused(() => imageTree([base, musl], [all, { package: 'musl', include: ['loop/z'] }]), /image path loop resolves through more than 40 links/);
    refused(() => imageTree([base, musl], [all, { package: 'musl', include: ['file-link/w'] }]), /image path file-link passes through the file usr\/lib\/data/);
    refused(() => imageTree([base, pkg('p', file('lib', 'over'))], [all, { package: 'p', include: ['lib'] }]), /image path lib would be written through the link lib from base/);
    refused(() => imageTree([base, pkg('p', link('lib', 'elsewhere'))], [all, { package: 'p', include: ['lib'] }]), /would be written through the link lib/);
    // A chain of 40 links resolves; a 41st is refused. An absolute target below the root restarts at the root.
    const chain = (count: number) => pkg('chain', dir('usr'), dir('usr/lib'), ...Array.from({ length: count }, (_, index) => link(`l${index}`, index + 1 < count ? `l${index + 1}` : 'usr/lib')));
    const into = pkg('into', dir('l0'), file('l0/f'));
    const place = (count: number) => imageTree([chain(count), into], [{ package: 'chain', include: ['usr/**', ...Array.from({ length: count }, (_, index) => `l${index}`)] }, { package: 'into', include: ['l0/f'] }]);
    expect(place(40).map(entry => entry.path)).toContain('usr/lib/f');
    refused(() => place(41), /image path l0 resolves through more than 40 links/);
    const nested = pkg('nested', dir('usr'), dir('usr/lib'), dir('usr/share'), link('usr/share/abs', '/usr/lib'));
    const under = pkg('under', dir('usr'), dir('usr/share'), dir('usr/share/abs'), file('usr/share/abs/g'));
    expect(imageTree([nested, under], [{ package: 'nested', include: ['usr/**'] }, { package: 'under', include: ['usr/share/abs/g'] }]).map(entry => entry.path)).toContain('usr/lib/g');
    const dangling = pkg('d', link('gone', 'missing/dir'));
    refused(() => imageTree([dangling, pkg('q', dir('gone'), file('gone/f'))], [{ package: 'd', include: ['gone'] }, { package: 'q', include: ['gone/f'] }]), /image path gone has no directory missing in the image/);
    refused(() => imageTree([pkg('r', dir('a'), file('a/f'))], [{ package: 'r', include: ['a/f'] }, { package: 'r', include: ['a/f'] }]), /a\/f is supplied by both r and r/);
});
