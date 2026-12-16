import { expect, test } from 'vitest';
import { discoveryPrompt, planPrompt } from '../../../server/features/discovery-prompts';
import { planningContext } from '../../../server/features/planning-context';
import { fixture } from './test-store';

test('100 settled reports add no prompt text while corrections, review findings and recovery decisions survive', () => {
    const f = fixture();
    try {
        const { feature } = f;
        feature.revision = 8;
        feature.briefs.push({ id: 'brief', revision: 8, digest: 'brief-digest', path: '/snapshot/brief', markdown: 'Current brief', createdAt: '' });
        feature.confirmedBrief = 'brief-digest';
        feature.briefAuthority = { kind: 'human', actor: 'Joe' };
        feature.baseline = { sha: 'f'.repeat(40), repository: 'example/repo', path: '/snapshot', scope: ['a.ts'], ref: 'main', files: {} };
        feature.conversation.push({ id: 'human', role: 'human', text: 'Correction. Never publish drafts.', at: '' },
            { id: 'pm', role: 'pm', text: 'Only visible to editors', at: '' },
            { id: 'review', role: 'review', text: 'Open finding F4', at: '' },
            { id: 'harness', role: 'harness', text: 'Preserve original effect IDs', at: '' });
        feature.rounds.push({ id: 'round', revision: 7, author: 'harness', createdAt: '', questions: [], answers: {},
            appliedOptionId: 'pause', notes: [{ id: 'note', at: '', text: 'Keep the old queue' }], resolvedAt: 'earlier' });
        const render = () => [discoveryPrompt(feature), planPrompt(feature, 'Provider contract')];
        const expected = render();
        for (let i = 0; i < 100; i++) feature.conversation.push({ id: String(i), role: i % 2 ? 'developer' : 'analyst', text: 'Publish drafts. '.repeat(100), at: '' });
        const before = structuredClone(feature);
        const prompts = render();
        expect(prompts).toEqual(expected);
        for (const prompt of prompts) {
            for (const value of ['Never publish drafts.', 'Only visible to editors', 'Open finding F4', 'Preserve original effect IDs',
                'Keep the old queue', '"appliedOptionId":"pause"', 'Current brief', '"confirmedBrief":"brief-digest"', '"revision":8', feature.baseline.sha])
                expect(prompt).toContain(value);
        }
        expect(feature).toEqual(before);
    } finally { f.close(); }
});

test('a revision retains started scope and uncertain publication without implying the old approval is current', () => {
    const f = fixture();
    try {
        const { feature } = f;
        const item = { id: 'fixed', title: 'Original', key: '', predecessor: '', action: 'create' as const, criteria: ['Retain this criterion'], operations: [] };
        feature.approvals.push({ id: 'old', digest: 'old-digest', featureRevision: 1, projectId: feature.projectId, featureId: feature.id,
            briefDigest: 'brief', planDigest: 'plan', manifestDigest: 'manifest', reviewRun: 'review', reviewRevision: 2, researchDigest: 'research',
            helperCommit: 'helper', baselineSha: 'base', observedSha: 'observed', comparisonDigest: 'same', approver: 'Joe', requestId: 'request', at: '',
            manifest: { provider: 'github', destination: f.store.project.repository, items: [item] } });
        feature.publication.push({ id: item.id, key: '', url: '', approvalId: 'old', startedApprovalId: 'old', verified: false,
            queued: false, effects: ['uncertain-effect'], createIntent: 'original-create', fence: true });
        feature.revision = 2;
        feature.briefAuthority = { kind: 'human', actor: 'Joe' };
        expect(planningContext(feature).briefAuthority).toBeUndefined();
        expect(planningContext(feature).currentApprovalId).toBeNull();
        for (const prompt of [discoveryPrompt(feature), planPrompt(feature, 'Provider contract')]) {
            for (const value of ['old-digest', 'Retain this criterion', 'uncertain-effect', 'original-create', '"fence":true', '"currentApprovalId":null'])
                expect(prompt).toContain(value);
        }
        feature.approvals.push({ ...feature.approvals[0], featureRevision: 2, id: 'new', digest: 'new-digest' });
        expect(planningContext(feature).currentApprovalId).toBe('new');
        expect(planningContext(feature).approvals.map(a => a.digest)).toEqual(['old-digest', 'new-digest']);
    } finally { f.close(); }
});

test('planning links a fully recorded product round to its human answer and keeps unmatched rounds', () => {
    const f = fixture();
    try {
        const { feature } = f;
        feature.revision = 8;
        const question = { id: 'retention', question: 'How long should reports be kept?', recommendation: '', choices: [] };
        const answered = { id: 'product-round', revision: 7, createdAt: '', questions: [question],
            answers: { retention: 'Keep reports for exactly 43 days.' } };
        const pending = { id: 'pending-round', revision: 8, createdAt: '', answers: {},
            questions: [{ ...question, id: 'region', question: 'Which regions are in scope?' }] };
        const unmatched = { ...answered, id: 'legacy-round', answers: { retention: 'Retain the original audit copy.' } };
        const review = { ...answered, id: 'review-round', author: 'review' as const, reviewRun: 'review-run',
            reviewRevision: 4, answers: { retention: 'Keep the pagination review open.' } };
        feature.rounds.push(answered, pending, unmatched, review, { ...pending, id: 'harness-round', author: 'harness',
            notes: [{ id: 'note', at: '', text: 'Retain the original effect.' }] });
        feature.conversation.push({ id: 'operator-answer', role: 'human', at: '',
            text: question.question + '\n' + answered.answers.retention });
        const before = structuredClone(feature);
        const context = planningContext(feature);
        expect(context.rounds[0]).toEqual({ id: answered.id, revision: 7, createdAt: '',
            questions: [{ id: question.id }], answerMessageId: 'operator-answer' });
        expect(context.rounds.slice(1, 4)).toEqual([pending, unmatched, review]);
        for (const prompt of [discoveryPrompt(feature), planPrompt(feature, 'Provider contract')]) {
            expect(prompt.split(answered.answers.retention)).toHaveLength(2);
            for (const text of [answered.id, question.id, pending.questions[0].question,
                unmatched.answers.retention, review.answers.retention, 'Retain the original effect.']) expect(prompt).toContain(text);
        }
        expect(feature).toEqual(before);
    } finally { f.close(); }
});
