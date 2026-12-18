import { evidenceOfGap } from '../../../browser/fixtures/lesson-coverage';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, onTestFinished, test, vi } from 'vitest';
import type { OfficeProposal } from '../../../../src/contracts/knowledge';
import { OutboxMaintenanceStatus } from '../../../../src/conversations/OutboxMaintenanceStatus';
import { Outbox } from '../../../../src/conversations/Outbox';
import { OutboxLessonDecision } from '../../../../src/conversations/OutboxLessonDecision';
import { lessonDecisionState } from '../../../../src/conversations/lesson-decision-state';
import * as lessonReviews from '../../../../src/knowledge/LessonReviewState';
import { initialSnapshot } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import { learningLesson } from '../../knowledge/knowledge-fixture';

function fixture() {
    const snapshot = initialSnapshot();
    snapshot.project = { id: 'brain', name: 'Brain', provider: 'github', repository: 'JFusco/brain', target: 'main' } as never;
    snapshot.mode = 'live'; snapshot.coordination = coordination();
    snapshot.knowledge = { enabled: true, lessons: [learningLesson('local', { statement: 'Check plan archives.', detail: 'The archive contained a private path.', when: 'Before publishing', check: 'No private path in the diff', evidence: [{ kind: 'finding', ref: 'finding', url: '', detail: 'Original finding' }], repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(1, 'finding') } })], pending: [], retrospectives: [], consumed: [] } as never;
    snapshot.outbox = [{ id: 'lesson-issue:local', title: 'Harper suggests a durable team improvement', detail: 'Check plan archives.', status: 'open', role: 'knowledge', ticket: '', url: '', createdAt: '', updatedAt: '' }];
    return snapshot;
}
// The app mounts the shared lesson review state above every drawer.
const shared = (element: ReactElement) => renderToStaticMarkup(createElement(lessonReviews.LessonReviewProvider, { children: element }));
const render = (s: ReturnType<typeof fixture>, actionId = 'lesson-issue:local') => shared(createElement(OutboxLessonDecision, { snapshot: s, actionId }));
test('selecting a lesson shows the situation, rationale and direct decisions instead of a model composer', () => {
    const snapshot = fixture();
    const html = shared(createElement(Outbox, { snapshot, initialId: 'lesson-issue:local', sendMessage: async () => { throw Error('No chat allowed'); } }));
    for (const text of ['Before publishing', 'No private path in the diff', 'The archive contained a private path.', 'Approve — file issue', 'Decline', 'Approval opens an issue for review']) expect(html).toContain(text);
    expect(html).not.toContain('Message Morgan'); expect(html).not.toContain('Suggested reply');
});
test('comparison guidance is visible before approval and keeps later proof private', () => {
    const snapshot = fixture(), instruction = snapshot.knowledge!.lessons[0].repositoryInstruction!;
    instruction.review = 'Compare with the earlier recommendation before filing.';
    instruction.related = [{ source: 'another-retrospective', revision: 1,
        evidence: [{ kind: 'job', ref: 'private', detail: 'Private corroboration text', url: '' }] }];
    const html = render(snapshot);
    expect(html).toContain(instruction.review);
    expect(html).toContain('Approve — file issue');
    expect(html).not.toContain(instruction.related[0].evidence[0].detail);
});
test('an admitted filing request shows its progress in the approve button and locks Decline, as in Lessons', () => {
    const s = fixture();
    for (const [status, pending] of [['queued', 'Queued to file issue…'], ['working', 'Filing issue…'], ['completed', 'Waiting for the issue link…']] as const) {
        s.coordination!.requests = [{ id: 'original-request', action: 'file-lesson-issue', head: 'local', key: '', status, requestedAt: '', detail: '', lane: 'operations' }];
        const html = render(s);
        expect(html).toContain(`aria-label="${pending}: Check plan archives."`); expect(html).toContain('aria-busy="true"'); expect(html).toContain('data-office-loader');
        expect(html.match(/disabled=""/g)).toHaveLength(1); expect(html).not.toContain('Issue filed and verified.');
    }
    // A stopped request reports its detail; a retry is reconciled by the Office, never filed twice.
    for (const status of ['blocked', 'interrupted'] as const) {
        s.coordination!.requests = [{ id: 'original-request', action: 'file-lesson-issue', head: 'local', key: '', status, requestedAt: '', detail: 'Provider result uncertain', lane: 'operations' }];
        const html = render(s);
        expect(html).toContain('role="alert"'); expect(html).toContain('Provider result uncertain'); expect(html).not.toContain('aria-busy');
        expect(html.match(/<button\b[^>]*>/g)).toHaveLength(3); expect(html).toContain('Check coverage again'); expect(html).not.toContain('disabled=""');
    }
    expect(render(s)).not.toContain('Refresh decision status');
});
test('demo and project-less snapshots disable both decisions; only GitHub projects can file the issue', () => {
    const s = fixture(); s.mode = 'demo';
    expect(render(s).match(/disabled=""/g)).toHaveLength(3);
    s.mode = 'live'; s.project = { id: '', name: 'Brain', provider: 'github', repository: 'JFusco/brain', target: 'main' } as never;
    expect(render(s).match(/disabled=""/g)).toHaveLength(2);
    s.project = { id: 'cec', name: 'CEC', provider: 'jira' } as never;
    expect(render(s)).not.toContain('Approve — file issue'); expect(render(s)).toContain('aria-label="Decline AGENTS.md suggestion: Check plan archives."');
});
test('a pending filing disables the standalone Decline button on Azure', () => {
    const s = fixture();
    s.project = { id: 'cec', name: 'CEC', provider: 'azure' } as never;
    for (const [head, status, disabled] of [
        ['local', 'queued', true],
        ['local', 'working', true],
        ['local', 'blocked', false],
        ['elsewhere', 'queued', false],
    ] as const) {
        s.coordination!.requests = [{ id: 'original-request', action: 'file-lesson-issue', head, key: '', status, requestedAt: '', detail: '', lane: 'operations' }];
        const buttons = render(s).match(/<button\b[^>]*>/g);
        expect(buttons).toHaveLength(1);
        expect(buttons![0]).toContain('aria-label="Decline AGENTS.md suggestion: Check plan archives."');
        expect(buttons![0].includes('disabled=""')).toBe(disabled);
    }
});
test('a filed record keeps one issue link and one filing announcement after the project changes provider', () => {
    const s = fixture(), lesson = s.knowledge!.lessons[0];
    s.project = { id: 'brain', name: 'Brain', provider: 'azure' } as never;
    const issueUrl = 'https://github.com/fixture/brain/issues/9';
    lesson.repositoryInstruction = { status: 'filed', issueUrl };
    const html = render(s);
    const issueLinks = html.match(/<a\b[^>]*>Issue filed(?=<)/g);
    expect(issueLinks).toHaveLength(1);
    expect(issueLinks![0]).toContain(`href="${issueUrl}"`);
    expect(html).toContain('<p>Issue filed and verified.</p>');
    expect(html.match(/<[^>]+\b(?:role="status"|aria-live=)[^>]*>/g)).toHaveLength(1);
    expect(html).toMatch(/role="status"[^>]*>Issue filed\.<\/span>/);
    expect(html).not.toContain('<button');
});
test.each([undefined, 'https://example.com/issues/9'])('a filed record announces confirmation without a usable issue URL (%s)', issueUrl => {
    const s = fixture();
    s.knowledge!.lessons[0].repositoryInstruction = { status: 'filed', issueUrl };
    const html = render(s);
    expect(html.match(/<[^>]+\b(?:role="status"|aria-live=)[^>]*>/g)).toHaveLength(1);
    expect(html).toMatch(/role="status"[^>]*><p>Issue filed and verified\.<\/p>/);
    expect(html).not.toMatch(/<a\b[^>]*>Issue filed/);
    expect(html).not.toContain('<button');
});
test('declining preserves the lesson', () => {
    const s = fixture(), lesson = s.knowledge!.lessons[0];
    lesson.repositoryInstruction = { status: 'declined' };
    expect(render(s)).toContain('Suggestion declined.'); expect(render(s)).not.toContain('<button'); expect(lesson.status).toBe('active');
});
test('a lesson ID from another project cannot expose decision controls', () => {
    const s = fixture(); expect(lessonDecisionState(s, 'lesson-issue:elsewhere')?.proposed).toBeFalsy();
    expect(render(s, 'lesson-issue:elsewhere')).toContain('not available in the selected project'); expect(render(s, 'lesson-issue:elsewhere')).not.toContain('<button');
});
test('office-wide proposals describe their cross-project effect and use the existing accept/decline commands', () => {
    const s = fixture(); s.officeKnowledge = { lessons: [], proposals: [{ id: 'shared', projectId: 'brain', statement: 'Check original effects.', when: 'Before another write', check: 'Every effect accounted for', detail: 'Preserve uncertain effects.', status: 'proposed' }] } as never;
    const state = lessonDecisionState(s, 'office-lesson:shared'); expect(state).toMatchObject({ approve: 'accept-office-lesson', decline: 'decline-office-lesson' });
    expect(render(s, 'office-lesson:shared')).toContain('Accept for all projects'); expect(render(s, 'office-lesson:shared')).toContain('Preserve uncertain effects.');
});

test('exhausted ownership and missing-output maintenance explains the actual owner without suggesting another attempt', () => {
    const s = fixture(); s.maintenance = { runs: [{ id: 'original', status: 'blocked', error: 'incomplete-live-session-inventory; missing-persisted-command-output', readbackRetry: { exhausted: true, attempts: 3 } }] } as never;
    const html = renderToStaticMarkup(createElement(OutboxMaintenanceStatus, { snapshot: s, actionId: 'maintenance:original' }));
    expect(html).toContain('Waiting on Office and the runtime owner'); expect(html).toContain('stopped after 3 attempts'); expect(html).toContain('original command output is also missing'); expect(html).not.toContain('<button');
});

test('the weekly digest opens each due proposal with its own decisions, and no model composer', async () => {
    const { OutboxLessonDigest } = await import('../../../../src/conversations/OutboxLessonDigest');
    const snapshot = fixture();
    const created = snapshot.knowledge!.lessons[0].createdAt, nextWeek = new Date(Date.parse(created) + 8 * 24 * 60 * 60 * 1000);
    snapshot.knowledge!.lessons.push(learningLesson('second', { statement: 'Validate the PR body.', repositoryInstruction: { status: 'proposed' } }) as never, learningLesson('done', { statement: 'Already declined.', repositoryInstruction: { status: 'declined' } }) as never);
    const html = shared(createElement(OutboxLessonDigest, { snapshot, at: nextWeek }));
    expect(html.match(/data-outbox-lesson-digest-item/g)).toHaveLength(2);
    expect(html).toContain('aria-label="Check plan archives."');
    expect(html).toContain('aria-label="Validate the PR body."');
    expect(html).not.toContain('Already declined.');
    expect(html).not.toContain('<textarea');
    // Proposals made this week are not in the digest yet.
    expect(renderToStaticMarkup(createElement(OutboxLessonDigest, { snapshot, at: new Date(created) }))).toContain('Every proposal in this digest has been decided.');
    // Without an explicit time the Office's clock decides, not the browser's.
    snapshot.serverTime = nextWeek.toISOString();
    expect(shared(createElement(OutboxLessonDigest, { snapshot })).match(/data-outbox-lesson-digest-item/g)).toHaveLength(2);
    snapshot.serverTime = created;
    expect(renderToStaticMarkup(createElement(OutboxLessonDigest, { snapshot }))).toContain('Every proposal in this digest has been decided.');
});

test('the weekly digest locks other office proposals until acceptance fails or is confirmed', async () => {
    const { OutboxLessonDigest } = await import('../../../../src/conversations/OutboxLessonDigest');
    const snapshot = fixture();
    snapshot.knowledge!.lessons = [];
    const first: OfficeProposal = {
        id: 'first', projectId: 'brain', rollupId: 'rollup:2026-11-13', kind: 'process',
        statement: 'Review the evidence.', when: '', check: '', detail: '', stages: [],
        status: 'proposed', createdAt: '2026-11-12',
    };
    const second = { ...first, id: 'second', statement: 'Record the outcome.' };
    snapshot.officeKnowledge = { proposals: [first, second], lessons: [] };

    type ReviewState = ReturnType<typeof lessonReviews.useLessonReviewState>;
    let acceptance: ReturnType<ReviewState['submission']>;
    const reviews = vi.spyOn(lessonReviews, 'useLessonReviewState').mockReturnValue({
        attemptedAcceptance: projectId => projectId === first.projectId ? first.id : undefined,
        submission: (projectId, action, id) =>
            projectId === first.projectId && action === 'accept-office-lesson' && id === first.id ? acceptance : undefined,
        start: () => false,
        finish: () => {},
    });
    onTestFinished(() => { reviews.mockRestore(); });

    const at = new Date('2026-11-20');
    const buttons = () => shared(createElement(OutboxLessonDigest, { snapshot, at })).match(/<button\b[^>]*>/g) ?? [];
    for (const [phase, label] of [['submitting', 'Accepting lesson…'], ['accepted', 'Updating shared lessons…']] as const) {
        acceptance = { phase };
        const [firstAccept, , secondAccept, secondDecline] = buttons();
        expect(firstAccept).toContain(`aria-label="${label}: Review the evidence."`);
        expect(firstAccept).toContain('aria-busy="true"');
        expect(secondAccept).toContain('aria-label="Accept for all projects: Record the outcome."');
        expect(secondDecline).toContain('aria-label="Decline office-wide lesson: Record the outcome."');
        expect(secondAccept).toContain('disabled=""');
        expect(secondDecline).toContain('disabled=""');
    }
    acceptance = { phase: 'failed', message: 'POST failed' };
    const afterFailure = buttons();
    expect(afterFailure).toHaveLength(4);
    expect(afterFailure[0]).toContain('aria-label="Accept for all projects: Review the evidence."');
    for (const button of afterFailure) expect(button).not.toContain('disabled=""');

    acceptance = { phase: 'accepted' };
    snapshot.officeKnowledge.proposals[0] = { ...first, status: 'accepted' };
    const afterConfirmation = buttons();
    expect(afterConfirmation).toHaveLength(2);
    for (const button of afterConfirmation) {
        expect(button).toContain('Record the outcome.');
        expect(button).not.toContain('disabled=""');
    }
});

test('the outbox shows the digest under its own title as a lesson decision', () => {
    const snapshot = fixture();
    snapshot.outbox = [{ id: 'lesson-digest', title: 'Harper has 1 proposal to review', detail: '- Check plan archives.', status: 'open', role: 'knowledge', ticket: '', url: '', createdAt: '', updatedAt: '' }];
    const html = shared(createElement(Outbox, { snapshot, initialId: 'lesson-digest', sendMessage: async () => { throw new Error('unused'); } }));
    expect(html).toContain('Harper has 1 proposal to review');
    expect(html).toContain('Lesson decision');
    expect(html).not.toContain('<textarea');
});

test('only a current, evidenced gap exposes the repository action', () => {
    for (const update of [{ verdict: 'unknown' }, { verdict: 'covered' }, { revision: 2 }, { evidenceRef: 'wrong' }, { checkedAt: '2020-01-01' }, { project: 'other' }, { repository: 'other/repo' }, { conclusion: ' ' }]) {
        const s = fixture();
        Object.assign(s.knowledge!.lessons[0].repositoryInstruction!.coverage!, update);
        expect(render(s)).not.toContain('Approve — file issue');
    }
    const s = fixture();
    delete s.knowledge!.lessons[0].repositoryInstruction!.coverage;
    expect(render(s)).not.toContain('Approve — file issue');
    expect(render(s)).toContain('Decline');
});
test('an attempted filing offers read-back only even after coverage expires', () => {
    const s = fixture();
    s.knowledge!.lessons[0].repositoryInstruction = { status: 'proposed', readBackOnly: true };
    expect(render(s)).toContain('Check earlier filing');
    expect(render(s)).not.toContain('Approve — file issue');
});
