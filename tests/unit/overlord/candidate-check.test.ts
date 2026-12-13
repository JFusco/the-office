import { expect, test } from 'vitest';
import { assertionReport } from '../../../server/overlord/candidate-check';

const name = 'tests/unit/ui/alert.test.ts';
function report(file: string, red = true) {
    const title = 'displays the outstanding item', status = red ? 'failed' : 'passed';
    return { success: !red, numTotalTests: 1, numTotalTestSuites: 1, numFailedTestSuites: Number(red), numPassedTestSuites: Number(!red),
        numPassedTests: Number(!red), numFailedTests: Number(red), numPendingTests: 0, numPendingTestSuites: 0, numTodoTests: 0,
        testResults: [{ status, name: file, message: '', assertionResults: [{ title, fullName: title, status, ancestorTitles: [],
            failureMessages: red ? ['AssertionError: expected value to match\n    at ' + file + ':8:4'] : [] }] }] };
}
test('the same named test first fails its own assertion, then passes', () => {
    const title = assertionReport(JSON.stringify(report(name)), name);
    expect(assertionReport(JSON.stringify(report(name, false)), name, title)).toBe(title);
    expect(() => assertionReport(JSON.stringify(report(name, false)), name, 'other')).toThrow();
});
test.each(['exception', 'other-file', 'other-stack', 'skipped', 'duplicate', 'suite', 'no-test'])('rejects a false red from %s', fault => {
    const r = report(name), suite = r.testResults[0], testCase = suite.assertionResults[0];
    if (fault === 'exception') testCase.failureMessages[0] = 'Error: failed import';
    if (fault === 'other-file') suite.name = 'other';
    if (fault === 'other-stack') testCase.failureMessages[0] = 'AssertionError: failed\n at other.ts:8:4';
    if (fault === 'skipped') r.numPendingTests++;
    if (fault === 'duplicate') suite.assertionResults.push(testCase);
    if (fault === 'suite') suite.message = 'setup failed';
    if (fault === 'no-test') r.numTotalTests = 0;
    expect(() => assertionReport(JSON.stringify(r), name)).toThrow();
});
