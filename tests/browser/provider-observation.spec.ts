import { expect, test } from './fixture-test';

test('an IT-owned GitHub timeout stays visible in the Outbox, work and health without a decision badge', async ({ page, request }) => {
    const project = 'brain', now = '2026-11-24T14:11:00Z', prior = '2026-11-24T14:10:00Z';
    const state = await (await request.get('/api/office?project=brain')).json();
    const title = 'GitHub timed out', stamp = 'Last successful check Nov 24, 2026 at 9:10:00 AM EST.';
    const detail = 'GitHub issues, pull requests and Actions are out of date. ' + stamp + '\nRequest timeout';
    const observation = { provider: 'github', project, repository: state.project.repository, scope: 'inventory', observedAt: prior,
        since: now, state: 'queued', owner: 'IT', needsYou: false };
    const item = { id: 'github', role: 'pm', ticket: '', url: '', status: 'watching', createdAt: now, updatedAt: now, observation,
        title, detail, nextAction: 'A new check is queued. Ellis owns the follow-up.' };
    const github = { ...state.github, status: 'blocked', observedAt: prior, error: 'Request timeout' };
    async function publish() {
        const response = await request.post('/__fixture/snapshot?project=brain', { data: { outbox: [item], github, messages: [] } });
        expect(response.ok()).toBe(true);
    }
    await publish();
    await page.route('**/api/service-health*', route => route.fulfill({ json: { services: [], checkedAt: now } }));
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);
    const dock = page.getByRole('button', { name: 'Open your outbox, 0 needs you', exact: true });
    await dock.click();
    await page.getByRole('button', { name: 'With the team 1', exact: true }).click();
    const card = page.locator('[data-inspector-scroll] [data-outbox-item]');
    await expect(card).toHaveCount(1);
    await expect(card).toContainText(title);
    await expect(card).toContainText(stamp);
    await expect(card).toContainText(item.nextAction);
    await card.click();
    await expect(page.locator('[data-outbox-detail] textarea')).toHaveCount(0);
    for (const name of ['GitHub operations', 'Service health']) {
        await page.getByRole('button', { name, exact: true }).click();
        const warning = page.locator('[data-inspector-scroll] [data-provider-observation]');
        await expect(warning).toContainText(title);
        await expect(warning).toContainText(stamp);
        await expect(warning).toContainText(item.nextAction);
        await expect(warning).not.toContainText(/credential|sign in|scheduled/i);
    }
    observation.state = 'working';
    github.status = 'working';
    item.nextAction = 'A new check is in progress. Ellis owns the follow-up.';
    await publish();
    await expect(page.locator('[data-provider-observation="working"]')).toContainText(item.nextAction);
    await expect(dock).toBeVisible();
    observation.state = 'fresh';
    observation.observedAt = github.observedAt = '2026-11-24T14:13:00Z';
    github.status = 'idle';
    github.error = '';
    item.title = 'GitHub data refreshed';
    item.status = 'resolved';
    await publish();
    await expect(page.locator('[data-provider-observation]')).toHaveCount(0);
    await expect(dock).toBeVisible();
});
