import { expect, test } from 'vitest';
import { approvedOuterBackend, OUTER_BACKEND_APPROVAL, OUTER_BACKENDS } from '../../../../server/overseer/guest/outer-backend';
import { READER_PROFILES } from '../../../../server/overseer/sandbox-qualification';

test('both readers are approved for the linux-vm backend, and the approval records its words and exclusions', () => {
    expect(approvedOuterBackend('claude-reader')).toBe('linux-vm');
    expect(approvedOuterBackend('codex-reader')).toBe('linux-vm');
    expect([...OUTER_BACKENDS]).toEqual(['srt-seatbelt', 'linux-vm']);
    expect(OUTER_BACKEND_APPROVAL).toEqual({
        backend: 'linux-vm', profiles: ['claude-reader', 'codex-reader'], approvedOn: '2026-11-28', approval: 'Approved!!',
        decision: 'to the decision to use a fresh local Linux VM per reader invocation as the whole-process boundary for BOTH Phase 7 readers and to start offline work under the uniform A2 design in draft 5',
        excludes: ['live sign-ins', 'live inference', 'deployment', 'runner pin changes', 'the live pilot', 'general reader activation'],
    });
    // The literal ids here are exactly the reader profiles qualification knows.
    expect([...OUTER_BACKEND_APPROVAL.profiles].sort()).toEqual([READER_PROFILES.claude.id, READER_PROFILES.codex.id].sort());
});

test('any other profile id is refused, including prototype names', () => {
    for (const id of ['', 'writer', 'claude', 'Claude-reader', 'claude-reader ', '__proto__', 'constructor', 'toString', 'hasOwnProperty'])
        expect(() => approvedOuterBackend(id), JSON.stringify(id)).toThrow(/No outer backend is approved/);
});

test('the approval cannot be widened through its exported arrays', () => {
    for (const frozen of [OUTER_BACKENDS, OUTER_BACKEND_APPROVAL, OUTER_BACKEND_APPROVAL.profiles, OUTER_BACKEND_APPROVAL.excludes])
        expect(Object.isFrozen(frozen)).toBe(true);
    expect(() => (OUTER_BACKEND_APPROVAL.profiles as unknown as string[]).push('writer-reader')).toThrow(TypeError);
    expect(() => approvedOuterBackend('writer-reader')).toThrow(/No outer backend is approved/);
    expect(() => { (OUTER_BACKEND_APPROVAL as { backend: string }).backend = 'srt-seatbelt'; }).toThrow(TypeError);
    expect(approvedOuterBackend('codex-reader')).toBe('linux-vm');
});
