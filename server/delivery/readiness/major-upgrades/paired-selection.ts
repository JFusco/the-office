import { posix } from 'node:path';
import { redactEvidence } from '../../../incidents/redact-evidence';
import type { StageResult } from '../../../../src/shared';

export type Runner = 'node' | 'vitest' | 'vitest-node';

/** Historical title trimming and paths are part of the original seal. */
export function regressionCases(result: StageResult) {
    const cases = ['positive', 'negative'].map(id => {
        const entries = result.evidence.filter(e => e.id === id), item = entries[0];
        if (entries.length !== 1 || item.kind !== 'checks' || item.commit !== result.commit ||
            !/^[a-zA-Z0-9_][\w./-]*\.test\.[cm]?[jt]sx?$/.test(item.path) || item.path.includes('..') ||
            !item.summary.trim() || /[\r\n]/.test(item.summary)) throw Error('Expected two named regression cases');
        return { id, file: item.path, title: item.summary.trim() };
    });
    const runners = result.evidence.filter(e => ['positive', 'negative'].includes(e.id)).map(e => e.environment);
    if (!['node', 'vitest', 'vitest-node'].includes(runners[0]) || runners[0] !== runners[1]) throw Error('Expected one supported test runner');
    if (cases[0].title === cases[1].title) throw Error('A distinct negative control is required');
    return cases;
}

/** One canonical path and exact leaf name per case, before dispatching even the installer. */
export function pairedSelection(result: StageResult, head: string) {
    const cases = regressionCases(result);
    if (result.commit !== head || result.evidence.length !== 2) throw Error('Expected two checks on the candidate head');
    for (const { id, file, title } of cases) {
        if (posix.normalize(file) !== file || file.length > 1024 || title.length > 512 ||
            title !== result.evidence.find(e => e.id === id)!.summary || /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(title) ||
            redactEvidence(file) !== file || redactEvidence(title) !== title)
            throw Error('Expected canonical regression paths and exact test titles');
    }
    const runner = result.evidence[0].environment as Runner;
    return { cases, runner, files: [...new Set(cases.map(c => c.file))] };
}
export type Selection = ReturnType<typeof pairedSelection>;
