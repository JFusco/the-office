"""Unit tests for the guest's ports of the deterministic host writers (#803): cpio_newc.py and kernel_image.py.

The shared fixture digests are also asserted by tests/unit/overseer/guest/image/guest-ports.test.ts
against cpio-newc.ts, so the two writers cannot drift apart unnoticed. Run in the builder guest:
    /usr/bin/python3.14 -I -B -m unittest discover -v -s /opt/overseer-tests -p 'test_*.py'
"""

import gzip
import hashlib
import os
import struct
import sys
import unittest
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
for candidate in (HERE, os.path.join(HERE, '..', '..', '..', '..', '..', 'server', 'overseer', 'guest', 'image')):
    if os.path.exists(os.path.join(candidate, 'cpio_newc.py')):
        sys.path.insert(0, os.path.abspath(candidate))
        break

import cpio_newc  # noqa: E402
import kernel_image  # noqa: E402

FIXTURE = [
    {'type': 'directory', 'path': 'bin', 'mode': 0o755}, {'type': 'file', 'path': 'bin/tool', 'mode': 0o755, 'bytes': b'#!/bin/sh\necho tool\n'},
    {'type': 'symlink', 'path': 'bin/sh', 'target': 'busybox'}, {'type': 'directory', 'path': 'bin-extra', 'mode': 0o700},
    {'type': 'file', 'path': 'init', 'mode': 0o700, 'bytes': bytes([7]) * 513},
    {'type': 'directory', 'path': 'étc', 'mode': 0o1777}, {'type': 'file', 'path': 'étc/empty', 'mode': 0o644, 'bytes': b''},
]
FIXTURE_SHA256 = {4: 'ff7ca2b2392e6f4a703d0a0c8d3a47af0c7e6babd1ffc70dbbd14ebc6d52f412', 512: 'dc5e332824e2f55a4a00429869e1931fa71522006e3b685740628c5052221ed4'}


def read_newc(data):
    """An independent reader: (path, mode, nlink, ino, body) per member, up to the trailer."""
    members, cursor = [], 0
    while True:
        assert data[cursor:cursor + 6] == b'070701'
        fields = [int(data[cursor + 6 + 8 * index:cursor + 14 + 8 * index], 16) for index in range(13)]
        name_size, size = fields[11], fields[6]
        name = data[cursor + 110:cursor + 110 + name_size - 1].decode('utf-8')
        body = cursor + 110 + name_size
        body += -body % 4
        if name == 'TRAILER!!!':
            return members
        members.append((name, fields[1], fields[4], fields[0], data[body:body + size]))
        cursor = body + size + (-(body + size) % 4)


class CpioNewc(unittest.TestCase):
    def test_the_shared_fixture_matches_the_host_writer(self):
        for align, digest in FIXTURE_SHA256.items():
            data, sha, count = cpio_newc.cpio_newc(FIXTURE, align_to=align)
            self.assertEqual((sha, count, len(data) % align), (digest, 7, 0))
            self.assertEqual(hashlib.sha256(data).hexdigest(), digest)

    def test_members_are_sorted_by_bytes_with_fixed_metadata(self):
        data, _, _ = cpio_newc.cpio_newc(list(reversed(FIXTURE)))
        members = read_newc(data)
        self.assertEqual([member[0] for member in members], ['bin', 'bin-extra', 'bin/sh', 'bin/tool', 'init', 'étc', 'étc/empty'])
        self.assertEqual([member[3] for member in members], list(range(1, 8)))
        self.assertEqual(dict((member[0], (member[1], member[2])) for member in members)['bin'], (0o040755, 2))
        self.assertEqual(dict((member[0], member[4]) for member in members)['bin/sh'], b'busybox')
        self.assertEqual(cpio_newc.cpio_newc(FIXTURE)[0], data)

    def test_invalid_entries_are_refused(self):
        bad = [
            [{'type': 'file', 'path': '/abs', 'mode': 0o644, 'bytes': b''}], [{'type': 'file', 'path': 'a/../b', 'mode': 0o644, 'bytes': b''}],
            [{'type': 'file', 'path': 'a\0b', 'mode': 0o644, 'bytes': b''}], [{'type': 'file', 'path': 'TRAILER!!!', 'mode': 0o644, 'bytes': b''}],
            [{'type': 'file', 'path': 'x', 'mode': 0o4755, 'bytes': b''}], [{'type': 'file', 'path': 'x', 'mode': True, 'bytes': b''}],
            [{'type': 'file', 'path': 'x', 'mode': 0o644, 'bytes': 'text'}], [{'type': 'symlink', 'path': 'x', 'target': ''}],
            [{'type': 'fifo', 'path': 'x', 'mode': 0o644}], [{'type': 'file', 'path': 'a/b', 'mode': 0o644, 'bytes': b''}],
            [{'type': 'directory', 'path': 'x', 'mode': 0o755}, {'type': 'directory', 'path': 'x', 'mode': 0o755}],
            [{'type': 'file', 'path': 'p' * 4096, 'mode': 0o644, 'bytes': b''}], 'entries',
        ]
        for entries in bad:
            with self.assertRaises(cpio_newc.CpioError, msg=repr(entries)[:80]):
                cpio_newc.cpio_newc(entries)
        for align in (0, 2, 6, 4.0):
            with self.assertRaises(cpio_newc.CpioError):
                cpio_newc.cpio_newc(FIXTURE, align_to=align)
        with self.assertRaises(cpio_newc.CpioError):
            cpio_newc.cpio_newc(FIXTURE, max_bytes=1000)
        self.assertEqual(len(cpio_newc.cpio_newc(FIXTURE, max_bytes=1500)[0]), 1500)


def arm64_image(body=4096, image_size=None, magic=0x644D5241):
    image = bytearray(0x40) + bytes([0x5A]) * body
    struct.pack_into('<Q', image, 0x10, image_size if image_size is not None else len(image) + 65536)
    struct.pack_into('<I', image, 0x38, magic)
    return bytes(image)


def zboot(payload, codec='gzip', magic=b'zimg', mz=True, offset=None, size=None):
    header = bytearray(0x200)
    if mz:
        header[0:2] = b'MZ'
    header[4:8] = magic
    struct.pack_into('<II', header, 0x08, offset if offset is not None else len(header), size if size is not None else len(payload))
    header[0x18:0x18 + len(codec) + 1] = codec.encode('ascii') + b'\0'
    return bytes(header) + payload


class KernelImage(unittest.TestCase):
    def test_a_gzip_zboot_unwraps_to_the_exact_image(self):
        image = arm64_image()
        result, sha, size = kernel_image.kernel_image(zboot(gzip.compress(image, mtime=0)))
        self.assertEqual((result, sha, size), (image, hashlib.sha256(image).hexdigest(), len(image) + 65536))
        exact = arm64_image(100, 0x40 + 100)
        self.assertEqual(kernel_image.kernel_image(zboot(gzip.compress(exact)))[2], len(exact))
        # Concatenated members decompress in turn; bytes that start no member are ignored.
        half = len(image) // 2
        joined = gzip.compress(image[:half]) + gzip.compress(image[half:]) + b'trailing'
        self.assertEqual(kernel_image.kernel_image(zboot(joined))[0], image)

    def test_the_wrapper_and_payload_are_refused_when_wrong(self):
        payload = gzip.compress(arm64_image())
        cases = [(zboot(payload, mz=False), 'no MZ'), (zboot(payload, magic=b'zimx'), 'no zimg'), (zboot(payload, codec='zstd'), 'zstd codec'),
                 (zboot(payload, codec='GZ IP'), 'malformed'), (zboot(payload, offset=0x20), 'outside'), (zboot(payload, size=0), 'outside'),
                 (zboot(payload, size=len(payload) + 1), 'outside'), (bytes(0x3F), 'from 64'), (zboot(b'not gzip'), 'does not decompress'),
                 (zboot(payload[:-20]), 'does not decompress'), (zboot(gzip.compress(bytes(0x20))), 'shorter'),
                 (zboot(gzip.compress(arm64_image(magic=0x12345678))), 'arm64'), (zboot(gzip.compress(arm64_image(image_size=100))), 'does not cover')]
        unterminated = bytearray(zboot(payload))
        unterminated[0x18:0x40] = b'a' * 0x28
        cases.append((bytes(unterminated), 'not terminated'))
        for data, reason in cases:
            with self.assertRaises(kernel_image.KernelImageError) as caught:
                kernel_image.kernel_image(data)
            self.assertIn(reason, str(caught.exception))
        with self.assertRaises(kernel_image.KernelImageError):
            kernel_image.kernel_image('kernel')

    def test_decompression_is_bounded(self):
        image = arm64_image(8192, 0x40 + 8192)
        self.assertEqual(len(kernel_image.kernel_image(zboot(gzip.compress(image)), image_max=len(image))[0]), len(image))
        for limit, data in ((len(image) - 1, gzip.compress(image)), (65536, gzip.compress(bytes(1_000_000)))):
            with self.assertRaises(kernel_image.KernelImageError) as caught:
                kernel_image.kernel_image(zboot(data), image_max=limit)
            self.assertIn(f'within {limit}', str(caught.exception))
        for limit in (0, 63, kernel_image.IMAGE_MAX_BYTES + 1, 1.5):
            with self.assertRaises(kernel_image.KernelImageError):
                kernel_image.kernel_image(zboot(gzip.compress(image)), image_max=limit)
        raw = zlib.compress(image)
        with self.assertRaises(kernel_image.KernelImageError):
            kernel_image.kernel_image(zboot(raw))


if __name__ == '__main__':
    unittest.main()
