"""A deterministic newc archive, the guest's port of server/overseer/guest/image/cpio-newc.ts (#803).

The rules and bounds are the TypeScript module's, so the two produce identical bytes for the same
entries; a shared fixture digest in both test suites keeps them from drifting:
- entries sorted by path bytes, owner and group 0, mtime 0, inodes 1, 2, 3 … in that order;
- links 2 for directories and 1 otherwise, each header and body padded to four bytes, `TRAILER!!!`;
- only directories, regular files and symlinks, under relative normalized paths with parent directory
  entries and no set-ID bit.

An entry is a dict: {'type': 'directory'|'file'|'symlink', 'path', 'mode' (not for links), 'bytes'
(files) or 'target' (links)}.
"""

import hashlib

ARCHIVE_MAX_BYTES = 1_073_741_824
PATH_MAX_BYTES = 4095
TYPE_BITS = {'directory': 0o040000, 'file': 0o100000, 'symlink': 0o120000}
TRAILER = 'TRAILER!!!'


class CpioError(Exception):
    def __init__(self, at, reason):
        super().__init__(f'{at} {reason}')
        self.at, self.reason = at, reason


def _path(path, at):
    if not isinstance(path, str) or path == '' or '\0' in path:
        raise CpioError(at, 'must be a non-empty path without NUL')
    if len(path.encode('utf-8')) > PATH_MAX_BYTES:
        raise CpioError(at, f'is over {PATH_MAX_BYTES} bytes')
    if any(part in ('', '.', '..') for part in path.split('/')):
        raise CpioError(at, 'must be relative and normalized')
    if path == TRAILER:
        raise CpioError(at, 'is the trailer name')
    return path


def _mode(mode, at):
    if type(mode) is not int or mode < 0 or mode > 0o1777:
        raise CpioError(at, 'must be permission bits from 0 to 1777, with no set-ID bit')
    return mode


def _member(ino, mode, nlink, name, body):
    name_bytes = name.encode('utf-8') + b'\0'
    fields = [ino, mode, 0, 0, nlink, 0, len(body), 0, 0, 0, 0, len(name_bytes), 0]
    head = ('070701' + ''.join(format(value, '08x') for value in fields)).encode('ascii')
    return [head, name_bytes, bytes(-(len(head) + len(name_bytes)) % 4), body, bytes(-len(body) % 4)]


def cpio_newc(entries, align_to=4, max_bytes=ARCHIVE_MAX_BYTES):
    """(archive bytes, sha256, entry count) for exactly these entries, in canonical order."""
    if not isinstance(entries, list):
        raise CpioError('entries', 'must be an array')
    if type(align_to) is not int or align_to < 4 or align_to % 4:
        raise CpioError('alignTo', 'must be a positive multiple of 4')
    if type(max_bytes) is not int or max_bytes < 1 or max_bytes > ARCHIVE_MAX_BYTES:
        raise CpioError('maxBytes', f'must be from 1 to {ARCHIVE_MAX_BYTES}')
    by_path = {}
    for index, entry in enumerate(entries):
        at = f'entries[{index}]'
        if not isinstance(entry, dict):
            raise CpioError(at, 'must be an entry')
        path = _path(entry.get('path'), f'{at}.path')
        if path in by_path:
            raise CpioError(f'{at}.path', f'repeats {path}')
        kind = entry.get('type')
        if kind in ('directory', 'file'):
            _mode(entry.get('mode'), f'{at}.mode')
        if kind == 'file' and not isinstance(entry.get('bytes'), (bytes, bytearray)):
            raise CpioError(f'{at}.bytes', 'must be bytes')
        if kind == 'symlink' and (not isinstance(entry.get('target'), str) or entry['target'] == '' or '\0' in entry['target']):
            raise CpioError(f'{at}.target', 'must be a non-empty target without NUL')
        if kind not in TYPE_BITS:
            raise CpioError(f'{at}.type', 'must be directory, file or symlink')
        by_path[path] = entry
    for path in by_path:
        slash = path.rfind('/')
        if slash >= 0 and by_path.get(path[:slash], {}).get('type') != 'directory':
            raise CpioError(path, 'has no parent directory entry')
    parts, total = [], 0

    def push(chunks):
        nonlocal total
        total += sum(len(chunk) for chunk in chunks)
        if total > max_bytes:
            raise CpioError('entries', f'make an archive over {max_bytes} bytes')
        parts.extend(chunks)

    ordered = sorted(by_path, key=lambda path: path.encode('utf-8'))
    for index, path in enumerate(ordered):
        entry, ino = by_path[path], index + 1
        if entry['type'] == 'directory':
            push(_member(ino, TYPE_BITS['directory'] | entry['mode'], 2, path, b''))
        elif entry['type'] == 'file':
            push(_member(ino, TYPE_BITS['file'] | entry['mode'], 1, path, bytes(entry['bytes'])))
        else:
            push(_member(ino, TYPE_BITS['symlink'] | 0o777, 1, path, entry['target'].encode('utf-8')))
    push(_member(0, 0, 1, TRAILER, b''))
    tail = -total % align_to
    if tail:
        push([bytes(tail)])
    data = b''.join(parts)
    return data, hashlib.sha256(data).hexdigest(), len(ordered)
