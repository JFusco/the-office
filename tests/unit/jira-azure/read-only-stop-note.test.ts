import { expect, test } from 'vitest';
import { jiraReadbackPrompt } from '../../../server/jira-azure/prompts/jira-reads';
import { jiraStagePrompt } from '../../../server/jira-azure/prompts/jira-stage';
import { readOnlyStopNote, readOnlyStopReadback, withoutReadOnlyStop } from '../../../server/jira-azure/read-only-stop-note';
import { stoppedRead } from './read-only-stop-fixture';

test.each([true, false])('the worker that runs the stage again is told the stop is history and is not shown the placeholder (earlier release: %s)', legacy => {
    const { store, t } = stoppedRead(legacy);
    expect(readOnlyStopNote(store, t, 'understand')).toMatch(/^RERUN AFTER A STOPPED READ: an earlier understand run .* wrote nothing\. .* do not block on them/);
    expect(withoutReadOnlyStop(store, t, 'understand').results.understand).toBeUndefined();
    expect(t.results.understand).toBeDefined();
    // As the resume leaves the ticket: waiting, its blocker cleared, the re-run's own run in progress.
    Object.assign(t, { activity: 'working', blocker: '' });
    store.state.workLog!.push({ id: 'run-2', ticket: t.key, role: 'pm', stage: 'understand', status: 'running' } as any);
    const prompt = jiraStagePrompt(store, t, 'understand', 'pm', '/tmp/office-artifacts');
    expect(prompt).toContain('RERUN AFTER A STOPPED READ');
    expect(prompt).not.toContain('Worker did not return a verified final result');
    // Another stage's prompt, and a stage with nothing of the kind, say nothing and hide nothing.
    expect(readOnlyStopNote(store, t, 'plan')).toBe('');
    expect(withoutReadOnlyStop(store, t, 'plan')).toBe(t);
});

test('a stop that is not a read that wrote nothing gets no note and keeps its result', () => {
    const { store, t, work } = stoppedRead(true);
    work.failure.category = 'uncertain-effect';
    expect(readOnlyStopNote(store, t, 'understand')).toBe('');
    expect(withoutReadOnlyStop(store, t, 'understand')).toBe(t);
    expect(readOnlyStopReadback(store, t)).toBe('');
    expect(jiraStagePrompt(store, t, 'understand', 'pm', '/tmp/office-artifacts')).toContain('Worker did not return a verified final result');
    expect(jiraReadbackPrompt(store, t.key)).not.toContain('STOPPED READ');
});

test('the PM read-back before the resume is told the saved error describes a read that wrote nothing', () => {
    const { store, t, work } = stoppedRead(true);
    store.state.workLog!.push({ ...work, id: 'ownership-read', stage: 'readback', status: 'completed', executionStatus: 'completed', failure: undefined });
    expect(readOnlyStopReadback(store, undefined)).toBe('');
    const prompt = jiraReadbackPrompt(store, t.key);
    expect(prompt).toContain('HARNESS NEXT STEP: Once this read-back passes, the harness\'s expected next step is that it runs the stage (understand).');
    expect(prompt).toMatch(/STOPPED READ: the earlier understand run on this ticket stopped before it returned a result\. .* wrote nothing .* Any other hold, ownership or eligibility finding still applies\./);
});
