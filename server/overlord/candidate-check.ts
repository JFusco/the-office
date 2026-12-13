import { join } from 'node:path';
import { CommandFailure, type command } from '../workers/process';

import { candidateCheck } from './candidate-sandbox';
const focused = 'The isolated regression did not produce one matching Vitest assertion failure and pass';
const full = 'The isolated Office type check, build or UI suite failed, timed out or required unavailable sandbox access. Keep publication on hold.';

/** A compiler crash, a missing import, a skipped test and a runner interruption cannot be a red test. */
export function assertionReport(raw: string, file: string, expected?: string) {
    const data = JSON.parse(raw), red = expected === undefined;
    const suite = data?.testResults?.[0], result = suite?.assertionResults?.[0], failure = result?.failureMessages?.[0];
    if (data?.success !== !red || data.numTotalTests !== 1 || data.numTotalTestSuites !== 1 ||
        data.numFailedTestSuites !== Number(red) || data.numPassedTestSuites !== Number(!red) ||
        data.numFailedTests !== Number(red) || data.numPassedTests !== Number(!red) ||
        data.numPendingTests !== 0 || data.numPendingTestSuites !== 0 || data.numTodoTests !== 0 ||
        data.testResults.length !== 1 || suite?.name !== file || suite.message !== '' || suite.assertionResults?.length !== 1 ||
        suite.status !== (red ? 'failed' : 'passed') || result?.status !== suite.status || !result?.title?.trim() ||
        result.fullName !== result.title || result.ancestorTitles?.length !== 0 || result.failureMessages?.length !== Number(red) ||
        (red ? typeof failure !== 'string' || !failure.startsWith('AssertionError:') ||
            !failure.split('\n').some(line => line.trimStart().startsWith('at ') && line.includes(file + ':') && /:\d+:\d+\)?$/.test(line))
            : result.title !== expected)) throw Error(focused);
    return result.title as string;
}

export async function regression(execute: typeof command, cwd: string, test: string, title?: string) {
    let output = '', failed = false;
    try {
        output = await candidateCheck(execute, cwd, 'regression', test, (stream, chunk) => {
            if (stream === 'stdout') output += chunk;
        });
    } catch (error) {
        if (!(error instanceof CommandFailure) || error.interrupted || error.nativeExitCode !== 1) throw Error(focused);
        failed = true;
    }
    if (failed !== (title === undefined) || output.length > 256 * 1024) throw Error(focused);
    try { return assertionReport(output, join(cwd, test), title); } catch { throw Error(focused); }
}

/** The full repository suite needs loopback and runs on the hosted, exact-tree macOS gate. */
export async function verifyCandidate(execute: typeof command, cwd: string) {
    try {
        for (const tool of ['typecheck', 'build', 'ui'] as const) await candidateCheck(execute, cwd, tool);
    } catch { throw Error(full); }
}
