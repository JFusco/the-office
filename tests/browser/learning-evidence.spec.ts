import { test, expect } from './fixture-test';
import { entriesSettled } from './support';
import AxeBuilder from '@axe-core/playwright';

for (const width of [1440, 390]) {
    test(`learning evidence and assignment details stay readable at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
        await page.goto('/');
        await page.locator('header').getByRole('button', { name: 'Brain', exact: true }).click();
        await page.getByRole('navigation', { name:'Brain views' }).getByRole('button', { name:'Activity', exact:true }).click();
        const summary = page.getByRole('region', { name:'Knowledge use' });
        await expect(summary.getByRole('heading', { name:'Independent checks' })).toBeVisible();
        await expect(summary).toContainText('No matching notes');
        await summary.getByText('Gaps and follow-up').click();
        await expect(summary).toContainText('Repeated stops after guidance');
        await entriesSettled(page);
        expect(await summary.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
        expect((await new AxeBuilder({ page }).include('[data-office-brain]').analyze()).violations).toEqual([]);
        const artifacts = process.env.OFFICE_DRAWER_SCREENSHOTS;
        if (artifacts) {
            await page.locator('[data-office-brain]').evaluate(el => { el.scrollTop = 0; });
            await page.screenshot({ path: `${artifacts}/learning-${width}.synthetic.png` });
            if (width === 390) {
                await summary.getByText('Repeated stops after guidance', { exact:false }).scrollIntoViewIfNeeded();
                await page.screenshot({ path: `${artifacts}/learning-details-390.synthetic.png` });
            }
        }
        await page.getByRole('button', { name:'Inspect assignment knowledge' }).first().click();
        const assignment = page.getByRole('region', { name:'Assignment knowledge' });
        await expect(assignment).toContainText('External Brain');
        await assignment.getByText('Why these lessons were selected').click();
        await expect(assignment).toContainText('Lesson 1');
        expect(await assignment.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    });
}
