import { expect, test } from 'vitest';
import { evidenceText } from '../../../../src/knowledge/evidence-text';

const header = 'repair · accepted · 2026-11-16T19:38:01.512Z · sha256 53814f938153913941cdac807e98a0b3ab24836bb44537ea93a230e95a084a3';
const result = (summary: string) => JSON.stringify({ outcome: 'passed', prerequisites: [], approach: null, summary, commit: 'a'.repeat(40) });

test('evidence saved from a stage result reads as a heading and the opening of its summary, without the hash, JSON or markup', () => {
    const detail = `${header}\n${result('I fixed the saved-spec defect (`CEC154-QA5-REGEN-001`) and committed it as 7d6ce8896da1102af6972afe594e313e36cebbec. The full lane did not pass cleanly. A third sentence.\n\n**What changed**\n- **Cause:** for any saved spec…')}`;
    expect(evidenceText(detail)).toEqual({ heading: 'Repair · passed · Nov 16, 2026 at 2:38:01 PM EST',
        text: 'I fixed the saved-spec defect (CEC154-QA5-REGEN-001) and committed it as 7d6ce88. The full lane did not pass cleanly.' });
    expect(evidenceText(`${header.replace('repair', 'repair-review')}\n${result('Approved.')}`).heading).toBe('Repair review · passed · Nov 16, 2026 at 2:38:01 PM EST');
});

test('a result cut off mid-way still gives its outcome and whatever of the summary was kept', () => {
    const whole = `${header} ${result('Quoted "text" with a\nline break and a long tail of detail that goes on.')}`;
    const cut = evidenceText(`${whole.slice(0, whole.indexOf('long tail') + 4)}\n[Accepted result excerpt; remainder omitted]`);
    expect(cut.heading).toBe('Repair · passed · Nov 16, 2026 at 2:38:01 PM EST');
    expect(cut.text.startsWith('Quoted "text" with a line break and a long')).toBe(true);
    expect(evidenceText(`${header} {"outcome":"blocked","summary":"Ends on an escape \\`).text).toBe('Ends on an escape');
    const long = evidenceText(`${header} ${result(`${'word '.repeat(120)}end.`)}`).text;
    expect(long.length).toBeLessThanOrEqual(320); expect(long.endsWith('…')).toBe(true);
});

test('evidence that is not a stage result is shown as it is', () => {
    for (const detail of ['Explicitly promoted by Joe from the reviewed note', 'repair · accepted · not a stored header', 'Pull request 9 review', ''])
        expect(evidenceText(detail)).toEqual({ heading: '', text: detail });
});

test('a result with no summary uses its detail or blocker, a text result is read as text, and nothing readable leaves the entry as stored', () => {
    expect(evidenceText(`${header.replace('repair', 'admission')}\n${JSON.stringify({ status: 'held', detail: 'Held: the issue has no acceptance criteria.', owner: 'pm' })}`))
        .toEqual({ heading: 'Admission · Nov 16, 2026 at 2:38:01 PM EST', text: 'Held: the issue has no acceptance criteria.' });
    expect(evidenceText(`${header.replace('repair', 'plan-review')}\n${JSON.stringify('## Plan\n\nMove the gate before the queue, e.g. in the endpoint. Then test it. Third.')}`))
        .toEqual({ heading: 'Plan review · Nov 16, 2026 at 2:38:01 PM EST', text: 'Move the gate before the queue, e.g. in the endpoint. Then test it.' });
    expect(evidenceText(`${header.replace('repair', 'recovery')}\n${JSON.stringify({ disposition: 'needs-input', proof: { status: 'needs-human', positive: false } })}`))
        .toEqual({ heading: 'Recovery · Nov 16, 2026 at 2:38:01 PM EST', text: 'Needs input (needs human).' });
    for (const stored of [`${header}\n${JSON.stringify({ proof: { id: 1 } })}`, `${header} {"outcome":"blocked"`, `${header.replace('2026-11-16T19', '2026-13-45T99')}\n${result('Bad time.')}`])
        expect(evidenceText(stored)).toEqual({ heading: '', text: stored });
    expect(evidenceText(`${header}\n${result('Done.')}`).text).toBe('Done.');
});
