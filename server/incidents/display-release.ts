import { createHash } from 'node:crypto';
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual as same } from 'node:util';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { DISPLAY_PROBE, displaySpec, knownDisplay, type DisplayReading } from './display-check';
import type { DisplaySpec } from './display-spec';

/** The incident endpoint, activation check and historical reader share the same literal regression. */
export function regression(spec: DisplaySpec) {
    const args = spec.args.map(value => value === undefined ? 'undefined' : JSON.stringify(value)).join(', ');
    const matcher = spec.probe === DISPLAY_PROBE ? 'toBe' : 'toStrictEqual';
    return { path: spec.test, text: [
        "import { test, expect } from 'vitest';",
        `import { ${spec.selector} } from '../../../${spec.file.slice(0, -3)}';`,
        '',
        `test('${spec.title}', () => {`,
        `    expect(${spec.selector}(${args})).${matcher}(${JSON.stringify(spec.expected)});`,
        '});',
        '',
    ].join('\n') };
}

function displayPins(spec: DisplaySpec) {
    return { file: spec.file, selector: spec.after, test: spec.test,
        regression: createHash('sha256').update(regression(spec).text).digest('hex') };
}

/** Tests are outside the startup manifest. Check both files in this process's release,
 * including parent directories. Never execute a test or import code from the filesystem. */
export function installedPins(root: string, spec: DisplaySpec) {
    const pins = displayPins(spec);
    const matches = (relative: string, hash: string) => {
        const path = resolve(realpathSync(root), relative);
        if (realpathSync(path) !== path) return false;
        const read = readBoundedBytesNoFollowSync(path, 128 * 1024, process.getuid?.());
        return 'sha256' in read && read.sha256 === hash;
    };
    try { return matches(spec.file, pins.selector) && matches(spec.test, pins.regression) ? pins : undefined; }
    catch { return; }
}

/** Exact-merge receipts predate this additional evidence. A later release needs
 * both a controlled probe and the complete comparison on each fresh reading. */
export function expectedComparison(probe: string) {
    const spec = displaySpec(probe);
    if (spec?.control) return { ...displayPins(spec), control: spec.control.expected, observed: spec.expected };
}

export function confirmsDisplay(reading: DisplayReading | null | undefined, probe: string, release: DisplayReading['release']) {
    const expected = expectedComparison(probe);
    return !!expected && knownDisplay(reading) && reading.probe === probe && reading.result === 'passed' &&
        same(reading.release, release) && same(reading.comparison, expected);
}
