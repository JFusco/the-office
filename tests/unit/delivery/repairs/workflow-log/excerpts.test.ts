import { crc32, deflateRawSync } from 'node:zlib';
import { expect,test } from 'vitest';
import { workflowLogExcerpts } from '../../../../../server/delivery/repairs/workflow-log/excerpts';
import { zipWithName } from '../../recovery/workflow-audit/fixture';

function deflated(data: Buffer) {
    const compressed = deflateRawSync(data);
    const b = zipWithName('job.txt',Buffer.from(compressed)), dir = b.readUInt32LE(b.length-6);
    b.writeUInt16LE(8,8); b.writeUInt16LE(8,dir+10);
    b.writeUInt32LE(crc32(data),14); b.writeUInt32LE(crc32(data),dir+16);
    b.writeUInt32LE(data.length,22); b.writeUInt32LE(data.length,dir+24);
    return b;
}
test('bounded stored and deflated failure excerpts are quoted, labeled and redacted',() => {
    const data = Buffer.from('##[error] failed with authorization=SECRET\nnext line');
    for(const archive of [zipWithName('job.txt',data),deflated(data)]) {
        const result = workflowLogExcerpts(archive,20,1);
        expect(result.text).toContain('Run 20, attempt 1, entry "job.txt"'); expect(result.text).toContain('> ##[error]');
        expect(result.text).not.toContain('SECRET'); expect(result.disposition).toBe('excerpts');
    }
    const long = workflowLogExcerpts(deflated(Buffer.from('##[error] '+'x'.repeat(65536))),1,1);
    expect(Buffer.byteLength(long.text)).toBeLessThanOrEqual(32768); expect(long.reason).toContain('truncated');
});

test('a passing test name provides no failed-step text, while a timestamped Actions error does', () => {
    const passing = zipWithName('job.txt', Buffer.from('✓ handles failure\nAll tests passed'));
    expect(workflowLogExcerpts(passing, 20, 1)).toMatchObject({ disposition: 'gap', reason: 'missing-failed-step-text' });
    const failed = zipWithName('job.txt', Buffer.from('2026-12-02T18:00:01.001Z ##[error]Failed step'));
    const result = workflowLogExcerpts(failed, 20, 1);
    expect(result.disposition).toBe('excerpts');
    expect(result.text).toContain('> 2026-12-02T18:00:01.001Z ##[error]Failed step');
});
test('missing failed text, corrupted CRC, encrypted entries and excess expansion yield specific gaps',() => {
    expect(workflowLogExcerpts(zipWithName('job.txt',Buffer.from('everything passed')),1,1).reason).toBe('missing-failed-step-text');
    const b = deflated(Buffer.from('error')); const dir = b.readUInt32LE(b.length-6);
    b[14] ^= 1; b[dir+16] ^= 1; expect(workflowLogExcerpts(b,1,1).reason).toBe('invalid-entry-content');
    b[6] |= 1; b[dir+8] |= 1; expect(workflowLogExcerpts(b,1,1).reason).toBe('unsupported-or-over-limit-entry');
    const tooBig = deflated(Buffer.alloc(1024*1024+1)); expect(workflowLogExcerpts(tooBig,1,1).disposition).toBe('gap');
    expect(workflowLogExcerpts(Buffer.from('malformed'),1,1).disposition).toBe('gap');
});

test('long multibyte context cannot displace the labeled error, and oversized errors truncate at a code point', () => {
    const error = '##[error] Échec du test';
    const longContext = '界'.repeat(20_000);
    const result = workflowLogExcerpts(deflated(Buffer.from(longContext+'\n'+error+'\nsee next step')),17,3);
    expect(result).toMatchObject({disposition:'excerpts',reason:'truncated-failure-excerpts'});
    expect(result.text).toContain('Run 17, attempt 3, entry "job.txt"\n> '+error+'\n');
    expect(Buffer.byteLength(result.text)).toBeLessThanOrEqual(32*1024);
    const longError = workflowLogExcerpts(deflated(Buffer.from(error + longContext)),17,3);
    expect(longError.text).toContain('> '+error); expect(longError.text).not.toContain('\uFFFD');
    expect(Buffer.byteLength(longError.text)).toBeLessThanOrEqual(32*1024);
});
