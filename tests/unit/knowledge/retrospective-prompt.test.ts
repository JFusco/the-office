import { expect, test } from 'vitest';
import type { RetrospectivePacket } from '../../../server/knowledge/retrospective-facts';
import { retrospectivePrompt } from '../../../server/knowledge/retrospective-prompt';

const packet = (kind: string, status = kind === 'retired' ? 'cancelled' : 'completed', subject = 'job') => ({ job: { key: 'GH-1', kind: subject, status, stage: 'implement' },
    trigger: { kind }, omitted: {}, catalog: {} }) as unknown as RetrospectivePacket;

test('a retired job is summarized apart from its issue closure, with no Office delivery claimed from it', () => {
    const prompt = retrospectivePrompt(packet('retired'), '/repo');
    expect(prompt).toContain('RETIRED FOCUS: This job was cancelled, not completed by the Office.');
    expect(prompt).toContain("Report the issue's state, as the facts record it, and the job's cancellation separately");
    expect(prompt).toContain('name the cancelled job, the stage it was retired at and what its detail says was kept or removed.');
    expect(prompt).toContain("Claim Office implementation, review or CI only where this job's own accepted evidence in the catalog supports that claim.");
    expect(prompt).toContain('An issue closed as completed, a resolved outbox item or a merge outside the Office is not evidence of Office delivery.');
    expect(prompt.indexOf('RETIRED FOCUS')).toBeLessThan(prompt.indexOf('RETROSPECTIVE FACTS'));
});

test('a cancelled job keeps the retirement focus when its retirement joined a learning batch', () => {
    expect(retrospectivePrompt(packet('learning', 'cancelled'), '/repo')).toContain('RETIRED FOCUS');
});

test('other triggers and other cancelled subjects carry no retirement focus', () => {
    for (const kind of ['completed', 'parked', 'blocked', 'repair-budget', 'learning'])
        expect(retrospectivePrompt(packet(kind), '/repo')).not.toContain('RETIRED FOCUS');
    expect(retrospectivePrompt(packet('learning', 'cancelled', 'feature'), '/repo')).not.toContain('RETIRED FOCUS');
});
