import { test, expect, type Locator } from './fixture-test';
import { evidence, setPreferences } from './support';

test('the People drawer finds employees, shows the org chart and opens each desk', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^PM mailbox,/ })).toBeVisible({ timeout: 30000 });
  await page.keyboard.press('p');
  const drawer = page.getByRole('complementary', { name: 'People' });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByText('8 employees across 4 departments')).toBeVisible();
  await page.screenshot({ path: evidence('people-directory.png') });

  await drawer.getByRole('searchbox', { name: 'Search people' }).fill('qa');
  await expect(drawer.getByText('1 of 8 people')).toBeVisible();
  await expect(drawer.locator('[data-person]')).toHaveCount(1);
  await expect(drawer.locator('[data-person="qa"]')).toContainText('Riley');

  await drawer.getByRole('tab', { name: 'Directory' }).press('ArrowRight');
  await expect(drawer.getByRole('tab', { name: 'Org chart' })).toBeFocused();
  await expect(drawer.getByRole('tab', { name: 'Org chart' })).toHaveAttribute('aria-selected', 'true');
  const chart = drawer.getByRole('list', { name: 'Org chart' });
  await expect(chart).toBeVisible();
  await expect(chart.locator('[data-org-node]')).toHaveCount(9);
  await page.screenshot({ path: evidence('people-org-chart.png') });

  await chart.locator('[data-org-node="lead"]').click();
  const sam = page.getByRole('complementary', { name: 'Lead developer' });
  await expect(sam).toBeVisible();
  await page.getByRole('button',{name:/^Responsibilities/}).click();
  await expect(sam.locator('[data-reports-to]')).toContainText('Reports to Avery');
  await expect(sam.locator('[data-reports-to]')).toContainText('Direct reports: Alex, Riley');
  await sam.locator('[data-reports-to]').getByRole('button', { name: 'Avery' }).click();
  await page.getByRole('button',{name:/^Responsibilities/}).click();
  await expect(page.locator('[data-inspector-scroll] [data-reports-to]')).toContainText('Reports to Joe');
  await expect(page.locator('[data-inspector-scroll] [data-reports-to]')).toContainText('Direct reports: Morgan, Sam, Ellis, Harper');

  await page.keyboard.press('Escape');
  await expect(page.locator('[data-inspector]')).toHaveCount(0);
  await page.getByRole('button', { name: 'People', exact: true }).click();
  await expect(page.getByRole('tab', { name: 'Org chart' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'People', exact: true })).toBeFocused();
});

test('on a phone the org chart scrolls inside the drawer and opens on the top of the hierarchy', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^PM mailbox,/ })).toBeVisible({ timeout: 30000 });
  await page.getByRole('button', { name: 'People', exact: true }).click();
  await page.getByRole('tab', { name: 'Org chart' }).click();
  await expect(page.locator('[data-org-node="owner"]')).toBeInViewport();
  await expect(page.locator('[data-org-node="cto"]')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: evidence('people-org-chart-phone.png') });
});

test('during the tour People only opens desks present in the sample snapshot', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^PM mailbox,/ })).toBeVisible({ timeout: 30000 });
  await page.getByRole('button', { name: 'Tour the office', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Office tour', exact: true })).toBeVisible();
  const drawer = page.getByRole('complementary', { name: 'People', exact: true });
  const desks = [['pm', 'Project manager'], ['developer', 'Developer'], ['lead', 'Lead developer'], ['qa', 'QA engineer']] as const;

  for (const [tab, marker] of [['Directory', 'data-person'], ['Org chart', 'data-org-node']] as const) {
    await page.getByRole('button', { name: 'People', exact: true }).click();
    await drawer.getByRole('tab', { name: tab, exact: true }).click();
    await expect(drawer.locator(`button[${marker}]`)).toHaveCount(4);
    for (const id of ['cto', 'it', 'analyst', 'knowledge']) {
      await expect(drawer.locator(`div[${marker}="${id}"]`)).toBeVisible();
      await expect(drawer.locator(`button[${marker}="${id}"]`)).toHaveCount(0);
    }
    for (const [id, title] of desks) {
      await drawer.locator(`button[${marker}="${id}"]`).click();
      const agent = page.getByRole('complementary', { name: title, exact: true });
      await expect(agent).toBeVisible();
      await expect(page.getByRole('complementary', { name: 'Ticket', exact: true })).toHaveCount(0);
      if (id === 'lead') {
        await page.getByRole('button',{name:'Responsibilities'}).click();
        await expect(agent.locator('[data-reports-to]')).toContainText('Reports to Avery');
        await expect(agent.locator('[data-reports-to]').getByRole('button', { name: 'Avery', exact: true })).toHaveCount(0);
      }
      if (id === 'lead') await page.getByRole('button', { name: 'Back to Sam', exact: true }).click();
      await page.getByRole('button', { name: 'Back to People', exact: true }).click();
      await expect(drawer).toBeVisible();
    }
    await page.keyboard.press('Escape');
    await expect(drawer).toHaveCount(0);
  }

  await page.getByRole('button', { name: 'Office settings', exact: true }).click();
  await page.getByRole('button',{name:/^Office preferences/}).click();await expect(page.getByRole('complementary', { name: 'Settings', exact: true }).getByText('Turns M, O, C, P, U and 0 on or off. Escape always closes details.', { exact: true })).toBeVisible();
});

test('returning to a reassigned desk restores the original ticket button and destination', async ({page,request}) => {
 const snapshot = await (await request.get('/api/office')).json();
 const [first,next] = snapshot.tickets;
 const agent = snapshot.agents.find((agent:{id:string})=>agent.id==='lead');
 const publish = async () => expect((await request.post('/__fixture/snapshot',{data:{agents:snapshot.agents}})).ok()).toBe(true);
 agent.ticket = first.key;
 await publish();
 await page.goto('/');
 await page.getByRole('button',{name:/Visit Sam/}).click();
 const active = page.locator('[data-inspector-scroll]');
 const originalRow = active.getByRole('button',{name:new RegExp(first.key)});
 const original = await originalRow.elementHandle();
 await originalRow.click();
 agent.ticket = next.key;
 await publish();
 const root = page.locator('[data-drawer-page="root"]');
 await expect(root.locator('button').filter({hasText:'At this desk'})).toContainText(next.key);
 await page.getByRole('button',{name:/^Back to /}).click();
 await expect(originalRow).toBeFocused();
 expect(await original!.evaluate(el => el === document.activeElement)).toBe(true);
 await page.keyboard.press('Enter');
 await expect(active.getByRole('heading',{name:first.summary,exact:true})).toBeVisible();
 await page.getByRole('button',{name:/^Back to /}).click();
 await expect(originalRow).toBeFocused();
 await page.keyboard.press('Tab');
 await expect(originalRow).toHaveCount(0);
});


async function widthsDuringDrill(trigger: Locator) {
  return trigger.evaluate(async (button: HTMLButtonElement) => {
    const drawer = button.closest('[data-inspector]')!;
    const widths = [drawer.getBoundingClientRect().width];
    button.click();
    const until = performance.now() + 500;
    while (performance.now() < until) {
      await new Promise(requestAnimationFrame);
      widths.push(drawer.getBoundingClientRect().width);
    }
    return widths;
  });
}

for (const width of [1440, 430]) {
  test(`People animates to a standard profile and back to either view at ${width}px`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: width === 1440 ? 480 : 840 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await setPreferences(request, { reducedMotion: false, quality: 'low' });
    await page.goto('/');
    await page.getByRole('button', { name: 'People', exact: true }).click();
    const drawer = page.locator('[data-inspector]');
    const active = drawer.locator('[data-inspector-scroll]');
    const overviewWidth = Math.min(width, 1280);
    const profileWidth = 390;

    for (const [tab, marker] of [['Directory', 'data-person'], ['Org chart', 'data-org-node']] as const) {
      const view = active.getByRole('tab', { name: tab, exact: true });
      await view.click();
      if (tab === 'Directory') await active.getByRole('searchbox', { name: 'Search people' }).fill('Alex');
      const employee = active.locator(`button[${marker}="developer"]`);
      await employee.scrollIntoViewIfNeeded();
      const scrollTop = await active.evaluate(element => element.scrollTop);
      if (width === 1440 && tab === 'Directory') expect(scrollTop).toBeGreaterThan(0);
      const chart = active.locator('[data-org-chart]');
      const scrollLeft = tab === 'Org chart' ? await chart.evaluate(element => element.scrollLeft) : 0;
      const forward = await widthsDuringDrill(employee);
      expect(forward[0]).toBe(overviewWidth);
      expect(forward.some(size => size > profileWidth + 1 && size < overviewWidth - 1)).toBe(true);
      expect(forward.at(-1)).toBe(profileWidth);
      await expect(drawer.locator('[data-drawer-heading]:not([inert])').getByRole('heading', { name: 'Alex' })).toBeFocused();

      const back = await widthsDuringDrill(drawer.getByRole('button', { name: 'Back to People' }));
      expect(back[0]).toBe(profileWidth);
      expect(back.some(size => size > profileWidth + 1 && size < overviewWidth - 1)).toBe(true);
      expect(back.at(-1)).toBe(overviewWidth);
      await expect(view).toHaveAttribute('aria-selected', 'true');
      await expect(employee).toBeFocused();
      expect(await active.evaluate(element => element.scrollTop)).toBe(scrollTop);
      if (tab === 'Directory') {
        await expect(active.getByRole('searchbox', { name: 'Search people' })).toHaveValue('Alex');
      } else {
        expect(await chart.evaluate(element => element.scrollLeft)).toBe(scrollLeft);
      }
    }
  });
}

test('Avery uses the People drill and keeps Conversation at regular width with reduced motion', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: false, quality: 'low' });
  await page.goto('/');
  await page.getByRole('button', { name: 'People', exact: true }).click();
  const drawer = page.locator('[data-inspector]');
  const active = drawer.locator('[data-inspector-scroll]');
  const avery = active.locator('button[data-person="cto"]');
  await avery.press('Enter');
  await expect(active.getByRole('heading', { name: 'Avery', exact: true })).toBeVisible();
  expect((await drawer.boundingBox())?.width).toBe(390);
  expect(await drawer.evaluate(el => el.getAnimations().some(a => a instanceof CSSTransition && a.transitionProperty === 'width'))).toBe(false);
  const conversation = active.getByRole('button', { name: 'Conversation', exact: true });
  await conversation.press('Enter');
  await expect(active.getByRole('textbox', { name: 'Message Avery', exact: true })).toBeVisible();
  expect((await drawer.boundingBox())?.width).toBe(390);
  await drawer.getByRole('button', { name: 'Back to Avery', exact: true }).press('Enter');
  await expect(conversation).toBeFocused();
  await drawer.getByRole('button', { name: 'Back to People', exact: true }).press('Enter');
  expect((await drawer.boundingBox())?.width).toBe(1280);
  await expect(avery).toBeFocused();
});
