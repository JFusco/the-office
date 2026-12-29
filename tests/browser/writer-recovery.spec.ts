import { expect, test } from './fixture-test';

test('PM and outbox distinguish a team-monitored route wait from an expired writer stop', async ({ page, request }) => {
    const state = await (await request.get('/api/office?project=brain')).json();
    const project = 'brain', projectName = 'Brain', at = '2026-12-02T03:00:00.000Z';
    const recheck = 'Office rechecks the writer route at 2026-12-03T03:00:00.000Z.';
    const shown = 'Morgan checks the original job’s ownership, candidate and changes. The operator decides any separate recovery.';
    const readback = 'Morgan reads back the original job’s ownership, candidate and Effects. The operator decides any separate recovery.';
    const wait = { phase: 'Queued · waiting for an eligible writer', detail: 'No qualified writer route.', next: recheck, owner: 'Alex', queuedWait: true };
    const stop = { phase: 'Stopped · ordinary restart window expired', detail: 'Original stop. Provider refused the original writer.', next: readback, owner: 'Morgan' };
    const queueRow = (key: string, status: string, writerRecovery: typeof stop | typeof wait, requestedAt?: string) => ({
        project, projectName, writerRecovery,
        job: { id: key, key, stage: 'implement', status, requestedAt, detail: writerRecovery.detail, steps: [] },
    });
    state.teamQueue = [queueRow('GH-70', 'queued', wait, at), queueRow('GH-69', 'blocked', stop)];
    state.pmQueue = [];
    state.featureQuestions = [];
    state.progression = state.teamQueue.map(({ job }: { job: { id: string; status: string } }) => ({
        work: { projectId: project, kind: 'delivery', id: job.id }, stage: 'implement',
        eligibility: { state: job.status === 'queued' ? 'waiting' : 'blocked', owner: 'Default owner', reason: 'Default scheduler reason', nextCheckAt: at },
    }));
    state.outbox = [
        { id: 'ticket-job:GH-70', title: 'GH-70 is waiting for an eligible writer', status: 'watching', ticket: 'GH-70', detail: wait.detail, nextAction: recheck },
        { id: 'ticket-job:GH-69', title: 'GH-69 ordinary restart window expired', status: 'open', ticket: 'GH-69', detail: stop.detail, nextAction: readback },
    ].map(item => ({ ...item, role: 'pm', url: '', createdAt: at, updatedAt: at }));
    state.messages.push({
        id: 'prior-reply', requestId: 'prior-reply', from: 'human', to: 'pm', ticket: 'GH-70',
        actionId: 'ticket-job:GH-70', body: 'Please read back the original stop.', status: 'queued',
        createdAt: at, sessionId: '', recheck: false, error: '', recipients: [], receipts: [],
    });
    await page.route('**/api/office*', route => route.fulfill({ json: state }));
    await page.route('**/api/events*', route => route.fulfill({ contentType: 'text/event-stream', body: `event: snapshot\ndata: ${JSON.stringify(state)}\n\n` }));
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);

    await page.getByRole('button', { name: /^PM queue \d+:/ }).click();
    const pm = page.getByRole('complementary', { name: 'PM queue', exact: true });
    await pm.getByRole('button', { name: projectName + ' 2', exact: true }).click();
    await pm.getByRole('button', { name: /^Waiting for the next step/ }).click();
    const waiting = pm.getByRole('region', { name: 'Waiting for the next step' });
    await expect(waiting).toContainText(wait.phase);
    await expect(waiting).toContainText('Alex · ' + recheck);
    await pm.getByRole('button', { name: 'Back to ' + projectName }).click();
    await pm.getByRole('button', { name: /^Stopped · needs follow-up/ }).click();
    const stopped = pm.getByRole('region', { name: 'Stopped · needs follow-up' });
    await expect(stopped).toContainText(stop.phase);
    await expect(stopped).toContainText(shown);
    await expect(stopped).toContainText('Provider refused the original writer.');

    await page.getByRole('button', { name: 'Open your outbox, 1 needs you' }).click();
    await page.getByRole('button', { name: /^With the team/ }).click();
    const waitCard = page.locator('[data-outbox-item]').filter({ hasText: 'GH-70' });
    const next = 'Next: Alex · ' + recheck;
    await expect(waitCard.getByText(next, { exact: true })).toHaveCount(1);
    expect((await waitCard.innerText()).split(recheck)).toHaveLength(2);
    await expect(waitCard).not.toContainText('Team handling:');
    await waitCard.click();
    const detail = page.locator('[data-outbox-detail]');
    await expect(detail.getByText(next, { exact: true })).toHaveCount(1);
    expect((await detail.innerText()).split(recheck)).toHaveLength(2);
    await expect(detail.getByRole('button', { name: 'Send reply' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Back to With the team' }).click();
    await page.getByRole('button', { name: 'Back to Your outbox' }).click();
    await page.getByRole('button', { name: /^Needs your reply/ }).click();
    const stopCard = page.locator('[data-outbox-item]').filter({ hasText: 'GH-69' });
    await expect(stopCard).toContainText(shown);
    await stopCard.click();
    await expect(detail).toContainText(shown);
    await expect(detail.getByRole('button', { name: 'Send reply' })).toHaveCount(1);
});
