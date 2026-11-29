"""The arm64 Image inside an EFI zboot kernel, the guest's port of server/overseer/guest/image/kernel-image.ts (#803).

The same header reads, codec rule and bounds as the TypeScript module: "MZ" at 0 and "zimg" at 4, the
payload offset and size at 0x08 and 0x0C, a NUL-terminated codec name at 0x18 that must be `gzip`,
decompression within the Image bound, and the arm64 magic at 0x38 with an image size at 0x10 that
covers the Image. Like Node's gunzip, concatenated gzip members are decompressed in turn and trailing
bytes that do not start a member are ignored.
"""

import hashlib
import re
import struct
import zlib

ZBOOT_MAX_BYTES = 134_217_728
IMAGE_MAX_BYTES = 268_435_456
ACCEPTED_CODEC = 'gzip'
ARM64_MAGIC = 0x644D5241


class KernelImageError(Exception):
    def __init__(self, reason):
        super().__init__(f'The kernel {reason}')
        self.reason = reason


def _gunzip(data, limit):
    output, rest = bytearray(), data
    while True:
        engine = zlib.decompressobj(31)
        try:
            output += engine.decompress(rest, limit - len(output) + 1)
        except zlib.error:
            raise KernelImageError(f'payload does not decompress within {limit} bytes') from None
        if len(output) > limit or engine.unconsumed_tail or not engine.eof:
            raise KernelImageError(f'payload does not decompress within {limit} bytes')
        rest = engine.unused_data
        if not rest.startswith(b'\x1f\x8b'):
            return bytes(output)


def kernel_image(zboot, image_max=IMAGE_MAX_BYTES):
    """(Image bytes, sha256, image size) from an admitted zboot file."""
    if type(image_max) is not int or image_max < 0x40 or image_max > IMAGE_MAX_BYTES:
        raise KernelImageError(f'Image bound must be from 64 to {IMAGE_MAX_BYTES}')
    if not isinstance(zboot, (bytes, bytearray)):
        raise KernelImageError('must be bytes')
    if len(zboot) < 0x40 or len(zboot) > ZBOOT_MAX_BYTES:
        raise KernelImageError(f'file must be from 64 to {ZBOOT_MAX_BYTES} bytes')
    if zboot[0:2] != b'MZ':
        raise KernelImageError('is not a PE image (no MZ)')
    if zboot[4:8] != b'zimg':
        raise KernelImageError('is not an EFI zboot image (no zimg)')
    end = zboot.find(b'\0', 0x18)
    if end < 0 or end > 0x3C:
        raise KernelImageError('codec name is not terminated within the header')
    codec = zboot[0x18:end].decode('ascii', errors='replace')
    if not re.fullmatch(r'[a-z0-9]{1,16}', codec):
        raise KernelImageError('codec name is malformed')
    if codec != ACCEPTED_CODEC:
        raise KernelImageError(f'declares the {codec} codec, not {ACCEPTED_CODEC}')
    offset, size = struct.unpack_from('<II', zboot, 0x08)
    if offset < 0x40 or size == 0 or offset + size > len(zboot):
        raise KernelImageError('payload lies outside the file')
    image = _gunzip(bytes(zboot[offset:offset + size]), image_max)
    if len(image) < 0x40:
        raise KernelImageError('Image is shorter than its header')
    if struct.unpack_from('<I', image, 0x38)[0] != ARM64_MAGIC:
        raise KernelImageError('Image is not an arm64 Image (no ARM\\x64 magic)')
    image_size = struct.unpack_from('<Q', image, 0x10)[0]
    if image_size < len(image) or image_size > image_max:
        raise KernelImageError(f'Image declares an effective size of {image_size}, which does not cover its {len(image)} bytes within the bound')
    return image, hashlib.sha256(image).hexdigest(), image_size
