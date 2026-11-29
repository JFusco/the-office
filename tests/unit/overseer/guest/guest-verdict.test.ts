import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { guestVerdict } from '../../../../server/overseer/guest/guest-verdict';
import { VerdictFrameReader } from '../../../../server/overseer/guest/verdict-frame';
import { defect, falsePositive, needsJoe, realBlock, staleState } from '../triage-world';

const RUN = '0b6a9f3e-4c1d-4e2a-9b7f-1a2b3c4d5e6f', OTHER = '7c1e2d3f-5a6b-4c7d-8e9f-0a1b2c3d4e5f';
const bytes = (text: string) => new Uint8Array(Buffer.from(text, 'utf8'));
const envelope = (verdict: unknown, run = RUN) => bytes(JSON.stringify({ run, verdict }));

test('each kind of verdict is accepted for its run, exactly as the schema parses it', () => {
    for (const verdict of [defect(), realBlock(), falsePositive(), staleState(), needsJoe()]) {
        const result = guestVerdict(envelope(verdict), RUN);
        expect(result, verdict.verdict).toEqual({ ok: true, verdict });
        expect(Object.isFrozen(result)).toBe(true);
    }
});

test('ordinary JSON freedom is kept: whitespace, member order and escaped key spellings', () => {
    const verdict = JSON.stringify(falsePositive());
    expect(guestVerdict(bytes(`  {\n "verdict" : ${verdict} ,\n "run" : "${RUN}" }\n`), RUN).ok).toBe(true);
    expect(guestVerdict(bytes(`{"r\\u0075n":"${RUN}","verdict":${verdict}}`), RUN).ok).toBe(true);
    // Commas and escaped quotes inside nested strings are not member separators.
    const withCommas = { ...falsePositive(), reason: 'one, two, "three", {four}' };
    expect(guestVerdict(envelope(withCommas), RUN)).toEqual({ ok: true, verdict: withCommas });
});

test('commas, closing brackets and escaped quotes inside the run string are not member separators', () => {
    const verdict = JSON.stringify(needsJoe());
    // 'a\",\"b' has a comma between two escaped quotes; it is a separator only if escapes are ignored.
    for (const run of ['a,b', 'a\\",b', 'a\\",\\"b', 'a}', 'a],b'])
        expect(guestVerdict(bytes(`{"run":"${run}","verdict":${verdict}}`), RUN), run).toEqual({ ok: false, reason: 'wrong-run' });
});

test('invalid UTF-8 and a byte-order mark are refused before any JSON is trusted', () => {
    const invalid = Buffer.concat([Buffer.from(`{"run":"${RUN}","verdict":"`), Buffer.of(0xff), Buffer.from('"}')]);
    expect(guestVerdict(new Uint8Array(invalid), RUN)).toEqual({ ok: false, reason: 'not-utf8' });
    expect(guestVerdict(bytes(`﻿${JSON.stringify({ run: RUN, verdict: needsJoe() })}`), RUN)).toEqual({ ok: false, reason: 'not-json' });
    expect(guestVerdict(bytes('{"run":'), RUN)).toEqual({ ok: false, reason: 'not-json' });
    expect(guestVerdict('text' as unknown as Uint8Array, RUN)).toEqual({ ok: false, reason: 'not-utf8' });
});

test('the envelope is exactly run and verdict, each once', () => {
    const verdict = JSON.stringify(needsJoe());
    for (const text of [
        '[]', '"text"', 'null', '7',
        `{"run":"${RUN}"}`,
        `{"verdict":${verdict}}`,
        `{"run":"${RUN}","verdict":${verdict},"note":1}`,
        `{"run":"${RUN}","run":"${RUN}","verdict":${verdict}}`,
        `{"run":"${RUN}","verdict":${verdict},"verdict":${verdict}}`,
        `{"run":7,"verdict":${verdict}}`,
    ]) expect(guestVerdict(bytes(text), RUN), text.slice(0, 60)).toEqual({ ok: false, reason: 'wrong-shape' });
});

test('another run, or a verdict the schema refuses, is refused', () => {
    expect(guestVerdict(envelope(needsJoe(), OTHER), RUN)).toEqual({ ok: false, reason: 'wrong-run' });
    expect(guestVerdict(envelope({ verdict: 'shrug' }), RUN)).toEqual({ ok: false, reason: 'invalid-verdict' });
    // Well shaped, but its correction site is not among its edit paths: the schema's cross-field rule.
    const broken = defect();
    const crossField = { ...broken, correction: { ...broken.correction, site: { ...broken.correction.site, path: 'server/elsewhere.ts' } } };
    expect(guestVerdict(envelope(crossField), RUN)).toEqual({ ok: false, reason: 'invalid-verdict' });
});

test('inside the verdict, JSON keeps the last of a repeated member, and the schema judges that value', () => {
    const verdict = JSON.stringify(needsJoe());
    const repeated = verdict.replace(/^\{/, '{"verdict":"shrug",');
    expect(guestVerdict(bytes(`{"run":"${RUN}","verdict":${repeated}}`), RUN)).toEqual({ ok: true, verdict: needsJoe() });
});

test('a valid frame for one run carrying an envelope for another is refused at decoding', () => {
    const payload = Buffer.from(JSON.stringify({ run: OTHER, verdict: needsJoe() }));
    const header = `overseer-guest-result 1 ${RUN} ${payload.length} ${createHash('sha256').update(payload).digest('hex')}\n`;
    const reader = new VerdictFrameReader(RUN);
    reader.push(Buffer.concat([Buffer.from(header), payload, Buffer.from('\n')]));
    const frame = reader.end();
    expect(frame.ok).toBe(true);
    expect(frame.ok && guestVerdict(frame.payload, RUN)).toEqual({ ok: false, reason: 'wrong-run' });
});
