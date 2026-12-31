import { expect, test } from './fixture-test';

test('stopped delivery and maintenance keep their blank questions and drafts separate from the GitHub inventory action', async ({ page, request }) => {
    const state = await (await request.get('/api/office?project=brain')).json();
    state.github.status = 'blocked';
    state.github.error = 'Observation failed';
    state.outbox = [
        { id: 'ticket-job:stop', title: 'Delivery needs attention', ticket: 'GH-255' },
        { id: 'maintenance:check', title: 'Maintenance needs attention', ticket: 'GH-255' },
        { id: 'github', title: 'Inventory needs attention', ticket: '' },
    ].map(row => ({ ...row, detail: 'Fixture only', role: 'pm', status: 'open', url: '', createdAt: state.serverTime, updatedAt: state.serverTime }));
    const writes: { id: string; actionId: string; recheck: boolean }[] = [];
    await page.route('**/api/office?project=brain', route => { state.snapshotSequence++; return route.fulfill({ json: state }); });
    await page.route('**/api/events?project=brain', route => route.fulfill({ contentType: 'text/event-stream', body: `event: snapshot\ndata: ${JSON.stringify(state)}\n\n` }));
    await page.route('**/api/messages?project=brain', route => {
        const data = route.request().postDataJSON();
        writes.push(data);
        if (writes.length === 1) return route.fulfill({ status: 503, json: { error: 'Try again' } });
        state.messages.push({ ...data, requestId: data.id, from: 'human', to: 'pm', status: 'queued', createdAt: state.serverTime,
            sessionId: '', recipients: [], receipts: [], error: '' });
        if (data.recheck) return route.abort('failed');
        return route.fulfill({ status: 202, json: { accepted: true, id: data.id } });
    });
    await page.goto('/');
    await page.getByLabel('Office project').selectOption('brain');
    await page.getByRole('button', { name: /^Open your outbox,/ }).click();
    await page.getByRole('button', { name: /^Needs your reply/ }).click();
    const open = (title: string) => page.locator('[data-inspector-scroll] [data-outbox-item]').filter({ hasText: title }).click();
    const back = () => page.getByRole('button', { name: 'Back to Needs your reply', exact: true }).click();
    const detail = page.locator('[data-outbox-detail]');
    const body = detail.getByRole('textbox', { name: 'Your reply to Morgan' });
    await open('Delivery needs attention');
    await expect(body).toHaveValue('');
    await expect(detail.getByRole('button', { name: /recheck|refresh|resume/i })).toHaveCount(0);
    await body.fill('Which step stopped?');
    await back();
    await open('Maintenance needs attention');
    await expect(body).toHaveValue('');
    await expect(detail.getByRole('button', { name: /recheck|refresh|resume/i })).toHaveCount(0);
    await back();
    await open('Delivery needs attention');
    await expect(body).toHaveValue('Which step stopped?');
    const send = detail.getByRole('button', { name: 'Send reply', exact: true });
    await send.click();
    await expect(detail.getByRole('alert')).toContainText('Try again');
    await send.click();
    await expect(body).toHaveValue('');
    expect(writes[0]).toMatchObject({ id: writes[1].id, actionId: 'ticket-job:stop', recheck: false });
    await back();
    await expect(page.locator('[data-outbox-item]').filter({ hasText: 'Delivery needs attention' })).not.toContainText('Team handling');
    await open('Inventory needs attention');
    await expect(body).toHaveValue('');
    await body.fill('Is the inventory current?');
    const refresh = detail.getByRole('button', { name: 'Send and refresh GitHub inventory' });
    await refresh.click();
    await expect(detail.getByRole('alert')).toBeVisible();
    await expect(refresh).toHaveCount(0);
    expect(writes[2]).toMatchObject({ actionId: 'github', recheck: true, recheckRevision: expect.any(String) });
    await expect(body).toHaveValue('Is the inventory current?');
    await send.click();
    await expect(body).toHaveValue('');
    await expect(detail.getByRole('alert')).toHaveCount(0);
    expect(writes).toHaveLength(3);
});
