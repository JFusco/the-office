import { expect, test } from 'vitest';
import { literalProposal, proposalBody } from '../../../../../server/delivery/readiness/major-upgrades/literal-proposal';

const header = '{"before":"yes","after":"yes","rejection":"no","files":[{"name":"test.test.cjs","text":"';
const body = 'const value = "one";\r\nconsole.log("a\\nb");\n';
const raw = header + body + '"}]}';

test('keep every source byte and prefer strict JSON for escaped data', () => {
    const parsed = proposalBody(raw);
    expect(parsed.files).toEqual([{ name: 'test.test.cjs', text: body }]);
    expect(proposalBody(JSON.stringify(parsed))).toEqual(parsed);
    expect(literalProposal(JSON.stringify(parsed))).toBeUndefined();
});

test.each([raw.slice(0, -1), raw.replace('yes', 'bad"value'), raw.replace('yes', 'no","before":"yes'),
    raw.replace('one', 'one","run":"oops'), raw.replace('one', 'one"},{"name":"extra.txt","text":"two'),
    raw.replace('one', 'x'.repeat(32768)), raw.replace(/\n/g, '')])(
    'reject ambiguous, malformed or oversized source %#', source => expect(() => proposalBody(source)).toThrow());
