import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { RepositoryFiles } from './build-image';

/**
 * The repository files the guest images embed (#803), read from one checkout: the two early inits,
 * the supervisors and collector, the guest ports of the host writers, and the guest-side tests with
 * the modules they import.
 */

export const IMAGE_DIRECTORY = 'server/overseer/guest/image';
export const GUEST_TESTS = Object.freeze(['test_reader_init.py', 'test_reader_result.py', 'test_guest_ports.py']);
export const GUEST_MODULES = Object.freeze(['reader_init.py', 'reader_result.py', 'cpio_newc.py', 'kernel_image.py']);

export function repositoryFiles(repository: string): RepositoryFiles {
    const image = (name: string) => readFileSync(resolve(repository, IMAGE_DIRECTORY, name));
    return Object.freeze({
        readerInit: image('reader_init.py'), readerResult: image('reader_result.py'), readerEarlyInit: image('init'),
        builderInit: image('builder_init.py'), builderEarlyInit: image('builder-init'), cpioNewc: image('cpio_newc.py'), kernelImage: image('kernel_image.py'),
        tests: Object.freeze([
            ...GUEST_TESTS.map(name => ({ name, bytes: readFileSync(resolve(repository, 'tests/unit/overseer/guest/image', name)) })),
            ...GUEST_MODULES.map(name => ({ name, bytes: image(name) })),
        ]),
    });
}
