import { evidenceOfGap } from './fixtures/lesson-coverage';
import { test, expect, type Page, type APIRequestContext } from './fixture-test';

const lesson = { id: 'outbox-lesson', scope: 'project', kind: 'tooling', tier: 'guidance', revision: 1, status: 'active', statement: 'Use the repository package manager.', when: 'Before preparing a consumer', check: 'The generated version matches the manifest', detail: 'An independent fixture version drifted.', paths: ['package.json'], stages: ['repair'], evidence: [{ kind: 'pr', ref: 'pr:168', url: 'https://github.com/fixture/project/pull/168', detail: 'Original repair evidence' }], sourceRetrospectiveId: 'retro', repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(1, 'pr:168') }, createdAt: '2026-11-12', updatedAt: '2026-11-12' };
async function seed(request: APIRequestContext) {
    const snapshot = await (await request.get('/api/office?project=brain')).json();
    snapshot.knowledge = { enabled: true, lessons: [structuredClone(lesson)], pending: [], consumed: [], retrospectives: [] };
    snapshot.outbox = [{ id: 'lesson-issue:outbox-lesson', title: 'Harper suggests a durable team improvement', detail: lesson.statement, role: 'knowledge', ticket: '', url: '', status: 'open', createdAt: '', updatedAt: '' }];
    await request.post('/__fixture/snapshot?project=brain', { data: snapshot }); return snapshot;
}
async function open(page: Page) {
    await page.goto('/'); await page.getByLabel('Office project').selectOption('brain');
    await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.getByRole('button',{name:/^Needs your reply/}).click();
    await page.locator('[data-outbox-item]').click();
    return page.locator('[data-outbox-lesson-decision]');
}
const approve = `Approve — file issue: ${lesson.statement}`, decline = `Decline AGENTS.md suggestion: ${lesson.statement}`;
const queued = `Queued to file issue…: ${lesson.statement}`;
test('decline from the selected outbox item saves a project-bound decision without sending a chat', async ({ page, request }, testInfo) => {
    await seed(request); const decision = await open(page);
    await expect(decision).toContainText(lesson.detail); await expect(decision).toContainText(lesson.check);
    await expect(decision.getByRole('link', { name: 'Original repair evidence' })).toHaveAttribute('href', lesson.evidence[0].url);
    await expect(page.getByRole('textbox', { name: 'Message Morgan' })).toHaveCount(0);
    await expect(decision.getByRole('button', { name: approve, exact: true })).toBeInViewport();
    await page.screenshot({ path: testInfo.outputPath('outbox-lesson-decision.png') });
    await decision.getByRole('button', { name: decline, exact: true }).click();
    await expect(decision).toContainText('Suggestion declined.');
    const writes = await (await request.get('/__fixture/writes')).json();
    expect(writes).toHaveLength(1); expect(writes[0]).toMatchObject({ path: '/api/commands?project=brain', body: { action: 'decline-lesson-issue', lessonId: lesson.id } });
});
test('approval shows its progress in the button across reopening and success only after the filed record arrives', async ({ page, request }) => {
    const snapshot = await seed(request);
    let release!: () => void; const holding = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/commands?project=brain', async route => {
        expect(route.request().postDataJSON()).toEqual({ action: 'file-lesson-issue', lessonId: lesson.id, lessonRevision: lesson.revision, lessonCoverageId: 'check' });
        await holding;
        snapshot.coordination.requests = [{ id: 'one-request', action: 'file-lesson-issue', head: lesson.id, key: '', status: 'queued', lane: 'operations', detail: 'Waiting for scheduler ownership.', requestedAt: new Date().toISOString() }];
        await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
        await route.fulfill({ status: 202, json: { accepted: true, id: 'one-request' } });
    });
    let decision = await open(page); await decision.getByRole('button', { name: approve, exact: true }).click();
    const submitting = decision.getByRole('button', { name: `Submitting issue…: ${lesson.statement}`, exact: true });
    await expect(submitting).toHaveAttribute('aria-busy', 'true'); await expect(submitting.locator('[data-office-loader]')).toBeVisible();
    await expect(decision.getByRole('button', { name: decline, exact: true })).toBeDisabled();
    release();
    await expect(decision.getByRole('button', { name: queued, exact: true })).toHaveAttribute('aria-busy', 'true');
    await page.getByRole('button', { name: 'Back to Needs your reply' }).click(); await page.locator('[data-outbox-item]').click();
    decision = page.locator('[data-outbox-lesson-decision]');
    await expect(decision.getByRole('button', { name: queued, exact: true })).toHaveAttribute('aria-busy', 'true');
    await expect(decision.getByRole('button', { name: decline, exact: true })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Refresh decision status' })).toHaveCount(0);
    snapshot.coordination.requests[0].status = 'working'; await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
    await expect(decision.getByRole('button', { name: `Filing issue…: ${lesson.statement}`, exact: true })).toHaveAttribute('aria-busy', 'true');
    snapshot.knowledge.lessons[0].repositoryInstruction = { status: 'filed', issueUrl: 'https://github.com/fixture/brain/issues/99' };
    await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
    await expect(decision.getByRole('link', { name: 'Issue filed' })).toHaveAttribute('href', 'https://github.com/fixture/brain/issues/99');
    await expect(decision).toContainText('Issue filed and verified.');
});
test('a lost approval response follows the admitted request from the live snapshot and does not post again', async ({ page, request }) => {
    const snapshot = await seed(request); let posts = 0;
    await page.route('**/api/commands?project=brain', async route => {
        posts++; snapshot.coordination.requests = [{ id: 'retained-request', action: 'file-lesson-issue', head: lesson.id, key: '', status: 'queued', lane: 'operations', detail: 'Waiting for scheduler ownership.', requestedAt: new Date().toISOString() }];
        await request.post('/__fixture/snapshot?project=brain', { data: snapshot }); await route.abort('failed');
    });
    const decision = await open(page); await decision.getByRole('button', { name: approve, exact: true }).click();
    const pending = decision.getByRole('button', { name: queued, exact: true });
    await expect(pending).toHaveAttribute('aria-busy', 'true'); await expect(decision.getByRole('alert')).toHaveCount(0);
    await pending.click({ force: true }); await expect(decision.getByRole('button', { name: decline, exact: true })).toBeDisabled();
    snapshot.coordination.requests[0] = { ...snapshot.coordination.requests[0], status: 'blocked', detail: 'Earlier provider outcome uncertain.' };
    await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
    // As in Lessons, a stopped request reopens the choice: the Office reconciles a retry by read-back, never a second issue.
    await expect(decision.getByRole('alert')).toBeVisible(); await expect(decision.getByRole('button', { name: approve, exact: true })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Refresh decision status' })).toHaveCount(0); expect(posts).toBe(1);
});
test('accepting an office-wide proposal from the outbox shows the shared progress and the accepted line', async ({ page, request }) => {
    const snapshot = await (await request.get('/api/office?project=brain')).json();
    const proposal = { id: 'outbox-shared', projectId: 'brain', rollupId: 'rollup:2026-11-13', kind: 'process', statement: 'Check the approved examples.', when: 'Before review', check: 'Examples match', detail: 'Two projects learned it.', stages: ['implement'], status: 'proposed', createdAt: '2026-11-12' };
    snapshot.knowledge = { enabled: true, lessons: [], pending: [], consumed: [], retrospectives: [] };
    snapshot.officeKnowledge = { proposals: [proposal], lessons: [] };
    snapshot.outbox = [{ id: `office-lesson:${proposal.id}`, title: 'Harper proposes an office-wide lesson', detail: proposal.statement, role: 'knowledge', ticket: '', url: '', status: 'open', createdAt: '', updatedAt: '' }];
    await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
    let release!: () => void; const holding = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/commands?project=brain', async route => { await holding; await route.fallback(); });
    const decision = await open(page);
    await decision.getByRole('button', { name: `Accept for all projects: ${proposal.statement}`, exact: true }).click();
    const accepting = decision.getByRole('button', { name: `Accepting lesson…: ${proposal.statement}`, exact: true });
    await expect(accepting).toHaveAttribute('aria-busy', 'true'); await expect(accepting.locator('[data-office-loader]')).toBeVisible();
    await expect(decision.getByRole('button', { name: `Decline office-wide lesson: ${proposal.statement}`, exact: true })).toBeDisabled();
    release();
    await expect(decision).toContainText('Accepted for all projects.'); await expect(decision.getByRole('button')).toHaveCount(0);
    const writes = await (await request.get('/__fixture/writes')).json();
    expect(writes).toHaveLength(1); expect(writes[0]).toMatchObject({ path: '/api/commands?project=brain', body: { action: 'accept-office-lesson', lessonId: proposal.id } });
});

test('existing guidance keeps the outbox suggestion visible without offering filing', async ({ page, request }) => {
    const snapshot = await seed(request);
    const review = snapshot.knowledge.lessons[0].repositoryInstruction.coverage;
    review.verdict = 'covered';
    review.conclusion = 'The package manager check now covers both cases.';
    await request.post('/__fixture/snapshot?project=brain', { data: snapshot });
    const panel = await open(page);
    await expect(panel.getByText('Already covered')).toBeVisible();
    await expect(panel.getByText(review.conclusion)).toBeVisible();
    await expect(panel.getByRole('button', { name: /file issue/i })).toHaveCount(0);
    await expect(panel.getByRole('button', { name: decline })).toBeVisible();
});
