import type { HealthReport } from '../../src/shared';
import { expect, test, type Locator } from './fixture-test';
import { setPreferences } from './support';

async function gapBetween(before: Locator, after: Locator) {
  const a = (await before.boundingBox())!;
  const b = (await after.boundingBox())!;
  return b.y - a.y - a.height;
}

for (const width of [430, 1680]) {
  test(`Service health and PM queue keep the panel's spacing at ${width}px`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 700 });
    const state = await (await request.get('/api/office?project=cec')).json();
    const now = new Date().toISOString();
    const it = {
      projectId: 'cec', checkedAt: now, nextCheckAt: '', status: 'needs-attention' as const,
      followUps: Array.from({ length: 12 }, (_, i) => ({ id: `fixture-${i}`, owner: 'IT' as const, detail: 'Fixture follow-up' })),
      services: [], recoveries: {}, reports: [],
    };
    const report: HealthReport = {
      checkedAt: now, context: 'Synthetic checks', it,
      services: [{ id: 'github', name: 'GitHub', status: 'warning', detail: 'Synthetic check', checkedAt: now }],
      readiness: [{
        projectId: 'cec', persistence: 'ready', ownershipFresh: true, ownershipObservedAt: now,
        blocked: 0, runnable: 0, running: 0, waiting: 0, stall: false, stopping: [],
        publishingBacklog: 0, providerAgeMs: 0,
      }],
    };
    state.it = it;
    state.pmQueue = [];
    state.teamQueue = [{
      project: 'brain', projectName: 'Brain',
      job: { id: 'fixture-stop', key: 'GH-265', stage: 'prepare-pr', status: 'blocked', requestedAt: now, detail: 'Fixture blocker' },
    }];
    await page.route('**/api/office*', route => route.fulfill({ json: state }));
    await page.route('**/api/events*', route => route.fulfill({
      contentType: 'text/event-stream', body: `event: snapshot\ndata: ${JSON.stringify(state)}\n\n`,
    }));
    await page.route('**/api/service-health*', route => route.fulfill({ json: report }));
    await page.goto('/');
    const health = page.getByRole('button', { name: 'Service health', exact: true });
    await health.click();
    const active = page.locator('[data-inspector-scroll]');
    const readiness = active.getByRole('button', { name: 'Application readiness' });
    const followUps = active.getByRole('button', { name: /^IT follow-ups/ });
    await expect(readiness).toBeVisible();
    const gap = await gapBetween(active.getByText(/healthy or recently verified/), readiness);
    expect(gap).toBe(12);
    expect(await gapBetween(readiness, followUps)).toBe(0);
    expect((await readiness.boundingBox())!.height).toBeGreaterThanOrEqual(44);

    await followUps.press('Enter');
    const card = active.getByRole('region', { name: 'Ellis IT specialist' });
    expect(await card.getAttribute('data-card')).toBeNull();
    await expect(card).toHaveCSS('padding-top', '16px');
    await expect(card).toHaveCSS('border-top-width', '1px');
    await expect(page.getByRole('heading', { name: 'IT follow-ups', exact: true })).toBeFocused();
    const top = await card.evaluate(element => element.getBoundingClientRect().top);
    const scrolledTop = await active.evaluate(element => { element.scrollTop = 80; return element.scrollTop; });
    expect(scrolledTop).toBe(80);
    await active.evaluate(element => { element.scrollTop = 0; });
    expect(await card.evaluate(element => element.getBoundingClientRect().top)).toBe(top);
    await expect(card).toHaveCSS('padding-top', '16px');

    const queue = page.getByRole('button', { name: /^PM queue \d+:/ });
    await queue.click();
    const stopped = active.getByRole('button', { name: /^Stopped/ });
    await expect(stopped).toBeVisible();
    expect(await gapBetween(active.getByText('Work across all projects.'), stopped)).toBe(gap);
    expect(await gapBetween(stopped, active.getByText(/Nothing can run yet/))).toBe(gap);
    await stopped.press('Enter');
    const group = active.getByRole('region', { name: /^Stopped/ });
    await expect(group).toHaveCSS('padding-top', '0px');
    await expect(group).toHaveCSS('border-top-width', '0px');
    await queue.click();
    await expect(page.locator('[data-inspector]')).toHaveCount(0);
    await expect(queue).toBeFocused();
  });
}

test('Project board drill respects system reduced motion and closes from its opener', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: false, quality: 'low' });
  await page.goto('/');
  await page.getByLabel('Office project').selectOption('brain');
  const operations = page.getByRole('button', { name: 'GitHub operations', exact: true });
  await operations.click();
  const drawer = page.locator('[data-inspector]');
  const board = drawer.getByRole('button', { name: 'Project board', exact: true });
  const moving = () => drawer.evaluate(element => [...element.querySelectorAll('[data-drawer-heading], [data-drawer-page]')]
    .some(page => page.getAnimations().some(animation => animation.playState === 'running')));
  await board.press('Enter');
  await expect(drawer.getByRole('heading', { name: 'Project board', exact: true })).toBeFocused();
  await expect(drawer.getByText('GitHub Project', { exact: true })).toBeInViewport();
  expect(await moving()).toBe(false);
  await drawer.getByRole('button', { name: 'Back to GitHub operations' }).press('Enter');
  await expect(board).toBeFocused();
  expect(await moving()).toBe(false);
  await board.press('Enter');
  await operations.click();
  await expect(drawer).toHaveCount(0);
  await expect(operations).toBeFocused();
});

test('a second opener click interrupts drawer entry and leaves it closed', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await setPreferences(request, { reducedMotion: false, quality: 'low' });
  await page.goto('/');
  const health = page.getByRole('button', { name: 'Service health', exact: true });
  await expect(health).toHaveAttribute('aria-expanded', 'false');
  await health.evaluate(async (button: HTMLButtonElement) => {
    button.click();
    await new Promise(requestAnimationFrame);
    button.click();
  });
  await expect(health).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[data-inspector]')).toHaveCount(0);

  const mailbox = page.getByRole('button', { name: /^Open PM mailbox,/ });
  await health.click();
  await mailbox.click();
  await expect(page.getByRole('complementary', { name: 'PM mailbox', exact: true })).toBeVisible();
  await mailbox.click();
  await expect(page.locator('[data-inspector]')).toHaveCount(0);
  await expect(mailbox).toBeFocused();
});


test('the Time card retains its border and padding at the top of a drill', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Visit Morgan,/ }).click();
  const active = page.locator('[data-inspector-scroll]');
  await active.getByRole('button', { name: 'Time', exact: true }).click();
  const card = active.getByRole('region', { name: 'Time reported to Morgan', exact: true });
  await expect(card).toHaveCSS('margin-top', '0px');
  await expect(card).toHaveCSS('border-top-width', '1px');
  await expect(card).toHaveCSS('padding-top', '16px');
});
