import { test, expect } from './fixture-test';
import { entriesSettled, fixtureMode, setPreferences } from './support';
import { evidenceOfGap } from './fixtures/lesson-coverage';
import { mkdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';

test('Office guidance separates applied scope, observation, proposal and previous revision', async ({ page, request }) => {
    test.skip(!fixtureMode, 'Requires the disposable Office fixture');
    const at = new Date().toISOString();
    const basic = { scope: 'project', tier: 'guidance', kind: 'process', status: 'active', stages: ['review'], revision: 1,
        paths: [], evidence: [], createdAt: at, updatedAt: at, detail: '', sourceRetrospectiveId: '' };
    const local = { ...basic, id: 'new', revision: 2, supersedes: 'old',
        when: 'Reviewing an import with several batches.', statement: 'Reconcile every batch before signing off.',
        check: 'Compare the imported total with the source count.',
        assessment: { status: 'Independently confirmed', sharing: 'Project only', contradictions: 0, excludedStages: [] } };
    const shared = { ...basic, id: 'shared', scope: 'office', statement: 'Record the revision used for every check.' };
    const proposed = { id: 'p1', projectId: 'cec', rollupId: 'weekly', kind: 'process', stages: ['review'],
        statement: 'Check the release notes before every upgrade.', detail: '', status: 'proposed', createdAt: at };
    await setPreferences(request, { reducedMotion: true, quality: 'low' });
    const result = await request.post('/__fixture/snapshot?project=cec', { data: {
        officeKnowledge: { proposals: [proposed], lessons: [shared] },
        knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [local,
            { ...basic, id: 'old', status: 'retired', supersededBy: 'new', statement: 'Inspect the first batch only.' },
            { ...basic, id: 'past', status: 'retired', retiredBy: 'expired', statement: 'Use the temporary checklist.' },
            { ...basic, id: 'maybe', tier: 'hypothesis', statement: 'Try importing a smaller sample first.' }] }
    } });
    expect(result.ok()).toBe(true);
    await page.goto('/');
    await page.locator('header').getByRole('button', { name: 'Brain', exact: true }).click();
    const content = page.locator('[data-office-brain]');
    const sections = content.getByRole('group', { name: 'Guidance sections' });
    const select = (name: RegExp) => sections.getByRole('button', { name });
    const capture = async (name: string) => {
        const out = process.env.OFFICE_DRAWER_SCREENSHOTS;
        if (out) {
            mkdirSync(out, { recursive: true });
            await entriesSettled(page);
            await page.screenshot({ path: out + '/office-' + name + '.png' });
        }
    };
    await expect(page.getByRole('navigation', { name: 'Brain views' }).getByRole('button', { name: 'Project guidance' })).toHaveAttribute('aria-current', 'page');
    await expect(select(/^Current 2$/)).toHaveAttribute('aria-pressed', 'true');
    await expect(content.getByRole('article')).toHaveCount(2);
    const project = content.getByRole('article').filter({ hasText: local.statement });
    await expect(project).toContainText('revision 2');
    await expect(project).toContainText('Independently confirmed');
    await expect(project).toContainText('Project only');
    await expect(project).toContainText(local.check);
    const office = content.getByRole('article').filter({ hasText: shared.statement });
    await expect(office).toContainText('office-wide');
    await expect(office.getByRole('term')).toHaveCount(1);
    await expect(office).not.toContainText('Independently confirmed');
    await expect(content).not.toContainText(/Inspect the first|smaller sample|release notes|temporary checklist/);
    await capture('current');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(select(/^Current 2$/)).toBeVisible();
    await capture('narrow');
    expect(await content.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await page.setViewportSize({ width: 1440, height: 1000 });
    await entriesSettled(page);
    expect((await new AxeBuilder({ page }).include('[data-office-brain]').analyze()).violations).toEqual([]);
    const observations = select(/^Observations 1$/);
    await observations.focus();
    await page.keyboard.press('Enter');
    await expect(observations).toBeFocused();
    await expect(content).toContainText('still awaiting confirmation');
    await expect(content).toContainText('smaller sample');
    await expect(content).not.toContainText(local.statement);
    await capture('observations');
    await select(/^History$/).click();
    await expect(content.getByRole('status').filter({ hasText: /^History$/ })).toHaveCount(1);
    await content.getByText('Retired lessons (2)').click();
    await expect(content).toContainText('replaced by a newer lesson');
    await expect(content.getByText('expired', { exact: true })).toBeVisible();
    await expect(content.getByRole('button', { name: /Reactivate lesson: Inspect the first/ })).toHaveCount(0);
    await expect(content.getByRole('button', { name: /Reactivate lesson: Use the temporary/ })).toBeVisible();
    await entriesSettled(page);
    expect((await new AxeBuilder({ page }).include('[data-office-brain]').analyze()).violations).toEqual([]);
    await select(/^Settings$/).click();
    await expect(content.getByRole('checkbox', { name: /write retrospectives/ })).toBeChecked();
    await select(/^Review 1$/).click();
    await expect(content.getByRole('article').filter({ hasText: proposed.statement }).getByText('review', { exact: true })).toBeVisible();
    await expect(content).toContainText(proposed.statement);
    await expect(content).not.toContainText(shared.statement);
    await capture('review');
    await entriesSettled(page);
    expect((await new AxeBuilder({ page }).include('[data-office-brain]').analyze()).violations).toEqual([]);
    await content.getByRole('button', { name: 'Accept office-wide lesson: ' + proposed.statement }).click();
    await expect(select(/^Review 0$/)).toBeVisible();
    await select(/^Current 3$/).click();
    await expect(content.getByRole('article').filter({ hasText: proposed.statement })).toContainText('office-wide');
    await content.getByRole('button', { name: 'Retire office-wide lesson: ' + shared.statement }).click();
    await expect(select(/^Current 2$/)).toBeVisible();
    await expect(content.getByRole('heading', { name: /Across The Office/ })).toBeFocused();
    await expect(content).not.toContainText(shared.statement);
    await select(/^Review 0$/).click();
    await page.getByLabel('Office project').selectOption('brain');
    await expect(content.getByText(/· Brain$/)).toBeVisible();
    await expect(page.locator('[data-project-loading]')).toHaveCount(0);
    await expect(content.getByRole('heading', { name: /For this project/ })).toBeVisible();
    await expect(select(/^Current/)).toHaveAttribute('aria-pressed', 'true');
    await expect(content.getByRole('article').filter({ hasText: proposed.statement })).toContainText('office-wide');
    await expect(content).not.toContainText(local.statement);
    await page.getByRole('button', { name: 'Return to office', exact: true }).click();
    await expect(content).toHaveCount(0);
});

test('Review files the selected project suggestion with its checked revision', async ({ page, request }) => {
    test.skip(!fixtureMode, 'Requires the disposable Office fixture');
    const at = new Date().toISOString();
    const statement = 'Regenerate the catalog before committing';
    const suggestion = {
        id: 's2', scope: 'project', revision: 3, status: 'active', tier: 'guidance', stages: ['implement'],
        statement, kind: 'pitfall', detail: '', createdAt: at, updatedAt: at, paths: [], sourceRetrospectiveId: 'r1',
        evidence: [{ kind: 'pr', ref: 'pr:s2', url: 'https://github.com/JFusco/brain/pull/7', detail: 'PR #7' }],
        repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(3, 'pr:s2') }
    };
    const patched = await request.post('/__fixture/snapshot?project=brain', { data: {
        knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [suggestion] },
        officeKnowledge: { proposals: [], lessons: [] },
    } });
    expect(patched.ok()).toBe(true);
    await page.goto('/');
    await page.getByLabel('Office project').selectOption('brain');
    await page.locator('header').getByRole('button', { name: 'Brain', exact: true }).click();
    const workspace = page.locator('[data-office-brain]');
    await workspace.getByRole('group', { name: 'Guidance sections' }).getByRole('button', { name: /^Review 1$/ }).click();
    await expect(workspace.getByText('Confirmed gap', { exact: true })).toBeVisible();
    const submitted = page.waitForRequest(req => req.url().includes('/api/commands') && req.method() === 'POST');
    await workspace.getByRole('button', { name: 'File issue: ' + statement }).click();
    const command = await submitted;
    expect(new URL(command.url()).searchParams.get('project')).toBe('brain');
    expect(command.postDataJSON()).toEqual({ action: 'file-lesson-issue', lessonId: 's2', lessonRevision: 3, lessonCoverageId: 'check' });
    await expect(workspace.getByRole('link', { name: /Issue filed/ })).toHaveAttribute('href', 'https://github.com/JFusco/brain/issues/999');
});
