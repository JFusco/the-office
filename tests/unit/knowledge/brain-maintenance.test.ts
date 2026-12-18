import { appendLearningFacts } from '../../../server/knowledge/learning-facts';
import { expect, test } from 'vitest';
import { PUBLICATION_EVIDENCE } from '../../../server/knowledge/brain-maintenance';
import { lessonPurpose, selectLessons } from '../../../server/knowledge/lesson-selection';
import { maintenanceSubject } from '../../../server/knowledge/maintenance-subject';
import { retrospectiveFacts } from '../../../server/knowledge/retrospective-facts';
import { retrospectivePrompt } from '../../../server/knowledge/retrospective-prompt';
import { knowledgeStore, learningLesson, maintenanceResult, maintenanceRun } from './knowledge-fixture';

test.each([
    ['brain-maintenance', 'Published, then the completion lookup failed'],
    ['brain-completed', 'Later native verification recorded a completed run'],
    ['reconciliation', 'The original receipt is missing'],
])('Harper separates publication and completion at %s', (stage, summary) => {
    const { store, close } = knowledgeStore();
    try {
        const completed = stage === 'brain-completed';
        const run = maintenanceRun({ stage, weekly: false, status: completed ? 'completed' : 'blocked', steps: [
            { role: 'pm', stage: 'brain-maintenance', at: store.clock.now().toISOString(),
                result: maintenanceResult({ summary, outcome: completed ? 'passed' : 'blocked' }) },
        ] });
        const packet = retrospectiveFacts(store, maintenanceSubject(store, run), {
            id: run.id, trigger: 'learning', event: { stage, steps: 1, head: '', reason: summary },
        });
        expect(packet.job.key).toBe('CMS maintenance'); // Historical retry and deduplication key.
        const original = structuredClone(packet);
        const prompt = retrospectivePrompt(packet, store.project.repo);
        expect(prompt).toContain(PUBLICATION_EVIDENCE);
        expect(prompt).toContain(summary);
        expect(prompt).toContain('later verified closeout');
        expect(prompt).not.toContain('vendor review');
        expect(packet).toEqual(original);
    } finally { close(); }
});

test('nightly assignments can use project maintenance advice without opening general lookup', () => {
    const { store, close } = knowledgeStore();
    try {
        const stage = 'brain-maintenance';
        const local = learningLesson('native', { stages: ['maintenance'], statement: 'Compare the original receipts.' });
        store.state.knowledge!.lessons = [local, learningLesson('generic', { stages: ['any'] }),
            { ...local, id: 'retired', status: 'retired' }, { ...local, id: 'unproven', tier: 'hypothesis' },
            { ...local, id: 'different', checkedStage: 'source-review' }];
        store.state.knowledge!.officeLessons = [{ ...local, scope: 'office', id: 'shared' }];
        expect(selectLessons(store, { stage }).selected.map(item => item.id)).toEqual(['native']);
        expect(lessonPurpose(stage)).toBeUndefined();
        expect(selectLessons(store, { stage: 'source-review' }).text).toBe('');
    } finally { close(); }
});

test.each(['skipped: completed', 'skipped: backoff', 'skipped: daily-retry-limit'])('Brain focus survives removal of uncatalogued steps at %s', stage => {
    const { store, close } = knowledgeStore();
    try {
        const run = maintenanceRun({ stage, weekly: false, status: 'completed', steps: [] });
        const pending = { id: 'learning:skip', jobId: run.id, key: '', trigger: 'learning' as const,
            createdAt: store.clock.now().toISOString(), attempts: 0, nextAt: '', lastError: '',
            event: { stage, head: '', steps: 0, reason: '' } };
        const packet = appendLearningFacts(retrospectiveFacts(store, maintenanceSubject(store, run), pending), pending);
        expect(packet.job.key).toBe('CMS maintenance');
        expect(packet.steps).toEqual([]);
        const original = structuredClone(packet);
        const prompt = retrospectivePrompt(packet, store.project.repo);
        expect(prompt).toContain('Harper retrospective · Brain maintenance');
        expect(prompt).toContain(PUBLICATION_EVIDENCE);
        expect(prompt).not.toContain('vendor review');
        expect(packet).toEqual(original);
    } finally { close(); }
});
