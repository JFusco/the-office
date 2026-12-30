import { expect, test } from './fixture-test';

test('a stopped test, failed lookup and historical receipt stay distinct in the PM queue and Outbox', async ({ page, request }) => {
    const project = 'brain', at = '2026-12-03T03:00:00.000Z', ticket = 'GH-255', actionId = 'ticket-job:qa';
    const cause = ticket + ' · The test run stopped before it finished';
    const progress = { visit: 'qa', state: 'blocked', phase: 'Stopped · verification', owner: '', cause,
        next: 'No one is assigned to check where the run stopped.' };
    const job = { id: 'qa', key: ticket, stage: 'validate', status: 'blocked', requestedAt: at, steps: [],
        detail: 'The browser closed.\nCommand exited with code 1.', pr: 0, prUrl: '' };
    const common = { role: 'pm', status: 'open', createdAt: at, updatedAt: at, url: '' };
    const outbox = [{ ...common, id: actionId, title: cause, delivery: progress, ticket, detail: job.detail },
        { ...common, id: 'maintenance:original', title: 'Check the unfinished maintenance run for Brain', ticket: '', detail: 'Missing output.' }];
    const messages = [true, undefined].flatMap((followupReadOnly, i) => {
        const id = 'lookup-' + i, human = { id, requestId: id, actionId, ticket, from: 'human', to: 'pm', deliveryVisit: 'qa',
            status: 'answered', body: 'Did the test finish?', createdAt: at, recipients: [], receipts: [], sessionId: '', error: '', recheck: false };
        return [human, { ...human, id: 'answer-' + i, from: 'pm', body: 'I could not tell.', followupReadOnly,
            receipts: [{ id, target: ticket, action: 'read-state', verified: false, uncertain: true, detail: 'Read back the original request.' }] }];
    });
    const maintenance = { runs: [{ id: 'original', status: 'blocked', steps: [], stage: 'catalog', error: 'missing-persisted-command-output',
        readbackRetry: { attempts: 3, exhausted: true, history: [], nextAt: '' } }] };
    const response = await request.post('/__fixture/snapshot?project=brain', { data: { outbox, messages, maintenance,
        teamQueue: [{ project, projectName: 'Brain', job, progress }], pmQueue: [], progression: [] } });
    expect(response.ok()).toBe(true);
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);
    await page.getByRole('button', { name: /^PM queue \d+:/ }).click();
    const pm = page.getByRole('complementary', { name: 'PM queue', exact: true });
    await pm.getByRole('button', { name: 'Brain 1', exact: true }).click();
    await pm.getByRole('button', { name: /^Stopped · needs follow-up/ }).click();
    const stopped = pm.getByRole('region', { name: 'Stopped · needs follow-up' });
    await expect(stopped).toContainText(cause);
    await expect(stopped).toContainText('The browser closed.');
    await expect(stopped).toContainText(progress.next);
    await expect(stopped).not.toContainText(/GitHub hasn’t confirmed|Morgan ·|retry at/);
    await page.getByRole('button', { name: /^Open your outbox,/ }).click();
    await page.getByRole('button', { name: 'Stopped 1', exact: true }).click();
    await page.locator('[data-outbox-item]').filter({ hasText: cause }).click();
    const detail = page.locator('[data-outbox-detail]');
    await expect(detail).toContainText('Lookup failed');
    await expect(detail).toContainText('Result unconfirmed');
    await expect(detail).toContainText('Check the original request.');
    await detail.getByText('Evidence & session details').click();
    await expect(detail.getByText('Command exited with code 1.')).toBeVisible();
    await page.getByRole('button', { name: 'Back to Stopped', exact: true }).click();
    await page.getByRole('button', { name: 'Back to Your outbox' }).click();
    await page.getByRole('button', { name: /^Needs your reply/ }).click();
    await page.locator('[data-outbox-item]').filter({ hasText: 'unfinished maintenance' }).click();
    const status = page.locator('[data-outbox-maintenance-status]');
    await expect(status).toContainText('The original command output is missing');
    await expect(status).toContainText('No further check is scheduled.');
    await expect(status).not.toContainText(/read[ -]?back|reconcil|\bEffects?\b/i);
});
