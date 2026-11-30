import { expect, test } from './fixture-test';

test('the project picker opens a scoped graph by keyboard at a narrow width', async ({ page, context }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/api/projects', async route => {
        const response = await route.fetch();
        const data = await response.json();
        await route.fulfill({ json: { projects: data.projects.map((p: { id: string }) => ({
            ...p, hasCodeGraph: p.id === 'cms-field-vocabulary',
        })) } });
    });
    await context.route('**/api/code-graph?project=cms-field-vocabulary', route =>
        route.fulfill({ contentType: 'text/html', body: '<h1>CMS code graph</h1>' }));
    await page.goto('/');
    const link = page.getByRole('link', { name: /Open code graph/ });
    await expect(link).toHaveCount(0);
    const project = page.getByLabel('Office project');
    await project.selectOption('cms-field-vocabulary');
    await expect(link).toBeInViewport();
    await project.focus();
    await page.keyboard.press('Tab');
    if (!(await link.evaluate(el => el === document.activeElement))) await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    const [tab] = await Promise.all([context.waitForEvent('page'), page.keyboard.press('Enter')]);
    await expect(tab.getByRole('heading')).toHaveText('CMS code graph');
    await tab.close();
    await project.selectOption('cec');
    await expect(link).toHaveCount(0);
});
