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
  await expect(board).toBeVisible();
  expect(await gapBetween(drawer.getByText(/^(Last observed |GitHub has not been observed yet\.)/), board)).toBe(12);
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

for (const width of [430, 1440]) {
  test(`shared navigation keeps copy clear in Avery, Outbox and Harper at ${width}px`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 860 });
    const snapshot = await (await request.get('/api/office')).json();
    const report = snapshot.agents.find((agent: { id: string }) => agent.id === 'pm').lastOutcome;
    await request.post('/__fixture/snapshot?project=cec', { data: {
      agents: [...snapshot.agents, {
        id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle',
        task: 'Ready for the next handoff', ticket: '', sessionId: '', lastSeen: report.at, lastOutcome: report,
      }],
    } });
    await page.goto('/');
    const active = page.locator('[data-inspector-scroll]');
    const conversation = active.getByRole('button', { name: 'Conversation', exact: true });
    const responsibilities = active.getByRole('button', { name: 'Responsibilities', exact: true });
    await page.getByRole('button', { name: 'People', exact: true }).click();
    await active.locator('button[data-person="cto"]').click();
    await expect(conversation).toBeVisible();
    expect(await gapBetween(active.getByText('Keeping project goals, ideas and priorities connected to delivery.'), conversation)).toBe(12);
    expect(await gapBetween(conversation, responsibilities)).toBe(0);

    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /^Open your outbox,/ }).click();
    const reply = active.getByRole('button', { name: /^Needs your reply/ });
    await expect(reply).toBeVisible();
    expect(await gapBetween(active.getByText('Open an item to answer its question or see the next action.'), reply)).toBe(12);

    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /^Visit Harper,/ }).click();
    const lastReport = active.getByRole('button', { name: /^Last report/ });
    await expect(lastReport).toBeVisible();
    expect(await gapBetween(active.getByText(/Ready for the next handoff/), lastReport)).toBe(12);
    expect(await gapBetween(active.getByText('Learning from accepted work and helping the team navigate blockers.'), conversation)).toBe(12);
    expect(await gapBetween(conversation, active.getByRole('button', { name: 'Open Harper’s knowledge' }))).toBe(0);
    await conversation.press('Enter');
    await expect(active.getByRole('textbox', { name: 'Message Harper' })).toBeVisible();
    await page.getByRole('button', { name: 'Back to Harper', exact: true }).press('Enter');
    await expect(conversation).toBeFocused();
  });
}

test('moving between drawer rows applies only the current hover color on the next paint', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await setPreferences(request, { reducedMotion: false, quality: 'low' });
  await page.goto('/');
  await page.getByRole('button', { name: /^Visit Morgan,/ }).click();
  const active = page.locator('[data-inspector-scroll]');
  const first = active.getByRole('button', { name: /^Conversation/ });
  const second = active.getByRole('button', { name: 'Responsibilities', exact: true });
  const idle = await second.evaluate(row => getComputedStyle(row).backgroundColor);
  await first.hover();
  await expect.poll(() => first.evaluate(row => getComputedStyle(row).backgroundColor)).not.toBe(idle);
  await expect.poll(() => first.evaluate(row => row.getAnimations().length)).toBe(0);
  const highlight = await first.evaluate(row => getComputedStyle(row).backgroundColor);
  const previous = await first.elementHandle();
  const current = await second.elementHandle();
  const bounds = (await second.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  const states = await page.evaluate(async ({ previous, current }) => {
    const frames = [];
    for (let frame = 0; frame < 3; frame++) {
      await new Promise(requestAnimationFrame);
      frames.push([
        previous.matches(':hover'),
        getComputedStyle(previous).backgroundColor,
        current.matches(':hover'),
        getComputedStyle(current).backgroundColor,
      ]);
    }
    return frames;
  }, { previous, current });
  expect(states).toEqual(Array.from({ length: 3 }, () => [false, idle, true, highlight]));

  const sample = () => second.evaluate(async row => {
    await new Promise(requestAnimationFrame);
    return [row.matches(':hover'), getComputedStyle(row).backgroundColor];
  });
  for (const x of [bounds.x + 3, bounds.x + 28, bounds.x + bounds.width - 22]) {
    await page.mouse.move(x, bounds.y + bounds.height / 2);
    expect(await sample()).toEqual([true, highlight]);
  }
  expect(await sample()).toEqual([true, highlight]);
});

test('copy keeps the shared navigation gap inside a nested report', async ({ page }) => {
  await page.route('**/api/telemetry?*', async route => {
    const response = await route.fetch();
    const report = await response.json();
    await route.fulfill({ response, json: { ...report, totals: { ...report.totals, runs: 0, inProgressRuns: 0 } } });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Telemetry', exact: true }).click();
  const active = page.locator('[data-inspector-scroll]');
  const copy = active.getByText('No model runs started in this range.');
  const sync = active.getByRole('button', { name: 'Sync status', exact: true });
  await expect(sync).toBeVisible();
  expect(await gapBetween(copy, sync)).toBe(12);
});
