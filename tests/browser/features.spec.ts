import { discoveryFeature } from './feature-fixture';
import { test, expect, type APIRequestContext } from './fixture-test';
import { entriesSettled, evidence, setPreferences } from './support';

const featureName = 'Add Shopify documentation coverage to Brain';
const recoveryDetail = 'Error: Invalid Office response schema at schema.properties.questions.items: required must include id, choices, options, recommendedOptionId. Use nullable fields instead of optional fields. Recovery needs your decision.';
const obsolete = /new feature|start discovery|plan a feature|ask morgan if this needs feature planning/i;

async function seed(request: APIRequestContext, ...features: ReturnType<typeof discoveryFeature>[]) {
    const project = features[0]?.projectId || 'cec';
    expect((await request.post('/__fixture/snapshot?project=' + project, { data: { features } })).ok()).toBe(true);
}

test.beforeEach(async ({ page, request }) => {
    await setPreferences(request, { reducedMotion: true, quality: 'low' });
    await page.addInitScript(() => localStorage.setItem('office.floor', 'delivery'));
});

test('empty list, ticket and goal drawers have no creation entry points', async ({ page, request }) => {
    const snapshot = await (await request.get('/api/office')).json();
    const ticket = snapshot.tickets[0];
    const active = page.locator('[data-inspector-scroll]');
    const featureOpener = page.getByRole('button', { name: 'Features', exact: true });
    const close = page.getByRole('button', { name: 'Close details' });
    const goal = { id: 'fixture-goal', title: 'Document platform capabilities', detail: 'Write a guide', projectId: 'cec',
        project: snapshot.project.name, mapping: 'mapped', priority: 1, status: 'idea', updatedAt: '2026-11-01T12:00:00Z' };
    await request.post('/__fixture/snapshot', { data: { goals: [goal], ctoGoals: [goal],
        featurePlanning: { assessment: true, progression: 'automatic', policyDigest: 'fixture' } } });

    await page.goto('/');
    await featureOpener.click();
    await expect(active.getByText('No features for this project yet.')).toBeVisible();
    await expect(active.getByText(obsolete)).toHaveCount(0);
    await page.locator('[data-inspector]').screenshot({ path: evidence('features-empty.png') });
    await close.click();

    await page.getByRole('button', { name: /^Open PM mailbox,/ }).click();
    await active.getByRole('button', { name: new RegExp('^' + ticket.key + ' · ') }).click();
    await expect(active.getByRole('heading', { name: ticket.summary })).toBeVisible();
    await expect(active.getByRole('button', { name: obsolete })).toHaveCount(0);

    const feature = discoveryFeature('cec', 'Enrolled ticket feature', 'Cover the assigned scope');
    feature.sourceTicket = ticket.key;
    feature.rounds = [];
    await seed(request, feature);
    await active.getByRole('button', { name: 'Open feature plan' }).click();
    await expect(active.getByRole('heading', { name: feature.title })).toBeVisible();
    await close.click();

    await page.getByRole('button', { name: /^Go to Floor 2, CTO Office/ }).click();
    await page.getByRole('button', { name: /^Open project goals & ideas/ }).click();
    await active.getByRole('button', { name: /Document platform capabilities/ }).click();
    await expect(active.getByRole('heading', { name: 'Edit goal' })).toBeVisible();
    await expect(active.getByRole('button', { name: obsolete })).toHaveCount(0);
    expect((await (await request.get('/__fixture/writes')).json()).filter((write: { path: string }) =>
        write.path.startsWith('/api/features'))).toEqual([]);
});

test('saved manual discovery keeps drafts, brief confirmation and exact delivery approval', async ({ page, request }) => {
    const feature = discoveryFeature('cec', 'Editor search', 'Help editors find content.');
    await seed(request, feature);
    const active = page.locator('[data-inspector-scroll]');
    const backToFeature = page.getByRole('button', { name: 'Back to Editor search' });
    async function openFeature() {
        await page.getByRole('button', { name: 'Features', exact: true }).click();
        await active.getByRole('button', { name: /^Editor search/ }).click();
        await active.getByRole('button', { name: /^Conversation/ }).click();
    }
    await page.goto('/');
    await openFeature();
    await active.getByLabel('Your answer', { exact: true }).fill('Editors only, with keyboard access.');
    await page.reload();
    await openFeature();
    await expect(active.getByLabel('Your answer', { exact: true })).toHaveValue('Editors only, with keyboard access.');
    await active.getByRole('button', { name: 'Send answers' }).click();
    await expect(active.getByText('Editors only, with keyboard access.')).toBeVisible();
    await backToFeature.click();
    await active.getByRole('button', { name: 'Brief' }).click();
    await active.getByRole('button', { name: 'Confirm brief & create plan' }).click();
    await expect(active.getByRole('button', { name: 'Confirm brief & create plan' })).toHaveCount(0);
    const saved = await (await request.get('/api/office?project=cec')).json();
    expect(saved.features[0].manifest.items[0].operations[0].payload.body).toContain('[redacted]');
    let reads = 0;
    await page.route(url => url.pathname === '/api/features/' + feature.id, async route => {
        if (route.request().method() === 'GET' && ++reads === 1) await route.fulfill({ status: 503 });
        else await route.continue();
    });
    await backToFeature.click();
    await active.getByRole('button', { name: 'Delivery' }).click();
    await expect(active.getByRole('alert')).toHaveText('Could not load the exact ticket preview.');
    await expect(active.getByRole('button', { name: 'Approve & start delivery' })).toHaveCount(0);
    await active.getByRole('button', { name: 'Reload ticket preview' }).click();
    await expect(active.getByText('Implement editor search', { exact: true })).toBeVisible();
    await active.getByText('Exact provider changes').click();
    await expect(active.getByText(/Exact fixture ticket content.*fixture-placeholder/)).toBeVisible();
    await active.getByRole('button', { name: 'Approve & start delivery' }).click();
    await expect(active.getByRole('link', { name: 'GH-999', exact: true })).toBeVisible();
    const writes = await (await request.get('/__fixture/writes')).json();
    const approval = writes.find((write: { body: { action: string } }) => write.body.action === 'approve');
    expect(approval.body).toMatchObject({
        planDigest: expect.stringMatching(/^[a-f0-9]{64}$/),
        manifestDigest: expect.stringMatching(/^[a-f0-9]{64}$/),
        expectedRevision: 2,
    });
});

const viewports = [{ width: 1440, height: 1000, label: 'desktop' }, { width: 390, height: 844, label: 'narrow' }];
for (const { width, height, label } of viewports) {
    test(`feature pages and recovery stay legible and keyboard navigable on ${label}`, async ({ page, request }) => {
        await page.setViewportSize({ width, height });
        const feature = discoveryFeature('brain', featureName, 'Give Brain a repeatable way to add Shopify documentation.');
        feature.phase = 'review';
        feature.detail = recoveryDetail;
        feature.rounds[0] = { ...feature.rounds[0], author: 'harness',
            questions: [{ id: 'recovery', question: recoveryDetail, recommendation: '', choices: [] }],
            options: [{ id: 'retry', label: 'Retry once', tradeoff: 'Authorize one further attempt while retaining recovery history.',
                action: 'retry', target: 'stage:review', preconditionsDigest: 'fixture' }],
        };
        feature.conversation = [{ id: 'review', role: 'review', at: '', text: 'Verify the product and API versions in scope and use an official, repeatable source for each document.' }];
        const document = { id: 'fixture-doc', revision: 1, path: '', digest: 'fixture', createdAt: '' };
        feature.briefs = [{ ...document, markdown: 'Add Shopify documentation to Brain so contributors can find official API guidance. Cover the Admin GraphQL API and pin the documentation to a supported version. Record the source URL and version in every catalog entry.' }];
        feature.review = { attemptDir: '', run: 'fixture-review', helper: 'fixture', helperCommit: 'fixture',
            revision: 1, fingerprint: 'fixture', researchDigest: 'fixture-research', status: 'waiting', stage: 'adjudication',
            processes: [], acceptedArtifact: '', acceptedDigest: '' };
        feature.reviewDocuments = [{ ...document, id: 'fixture-review', markdown: 'The proposed source inventory and validation are in scope. Confirm that the API version is recorded before the first capture.' }];
        feature.manifest = { provider: 'github', destination: 'fixture/brain', items: [{ id: 'catalog', title: 'Register Shopify documentation sources', key: '', action: 'create', predecessor: '',
            criteria: ['Use the official API reference.', 'Record the supported API version in each entry.'],
            operations: [{ id: 'create', kind: 'create', payload: { body: 'Register the approved sources and check search results.' }, expected: {} }],
        }] };
        const fence = '```';
        feature.plans = [{ ...document, id: 'fixture-plan', markdown: [
            "# Implementation plan",
            "",
            "Register the Shopify Admin GraphQL API in Brain using official documentation.",
            "",
            "## Source capture",
            "",
            "1. Confirm the source URLs and pin a supported API version.",
            "2. Capture one representative guide and validate its catalog metadata.",
            "3. Import the remaining guides once the sample passes.",
            "",
            "## Validation",
            "",
            "- **Search:** Confirm the new entries point to their official sources.",
            "- **Refresh:** Verify existing catalog IDs survive a repeat capture.",
            "- **Handoff:** Record the pinned version and import scope.",
            '', '## Provider manifest', '', fence + 'feature-manifest',
            JSON.stringify(feature.manifest, null, 2), fence, '',
            ...Array.from({ length: 16 }, (_, index) => 'Reference ' + (index + 1) + ' uses the same source and version checks.'),
            '', 'End of plan.',
        ].join('\n') }];
        await seed(request, feature,
            discoveryFeature('brain', 'Improve search for CMS field patterns', 'Extend search terms.'),
            { ...discoveryFeature('brain', 'Refresh framework version references', 'Verify source versions.'), paused: true });

        await page.goto('/');
        await page.getByRole('combobox', { name: 'Office project' }).selectOption('brain');
        const opener = page.getByRole('button', { name: 'Features', exact: true });
        await opener.click();
        const drawer = page.locator('[data-inspector]');
        const active = drawer.locator('[data-inspector-scroll]');
        const capture = async (name: string) => {
            await entriesSettled(page);
            await drawer.screenshot({ path: evidence(`features-${label}-${name}.png`) });
        };
        const checkWidth = () => expect(active.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).resolves.toBe(true);
        const row = active.getByRole('button', { name: new RegExp('^' + featureName) });
        await expect(row).toBeVisible();
        await expect(active.getByText(obsolete)).toHaveCount(0);
        expect((await drawer.boundingBox())!.width).toBeLessThanOrEqual(450);
        await capture('list');
        await row.focus();
        await page.keyboard.press('Enter');
        await expect(drawer.getByRole('heading', { name: featureName, exact: true }).first()).toBeFocused();
        await expect(active.getByRole('status')).toHaveText('A recovery decision is waiting in Conversation.');
        await expect(active.getByText(recoveryDetail, { exact: true })).toHaveCount(0);
        await expect(active.getByRole('tablist')).toHaveCount(0);
        await checkWidth();
        await capture('overview');

        const read = {
            Brief: 'Open complete brief', Plan: 'Open complete plan', Review: 'Open complete review', Delivery: 'Ordered ticket preview',
        };
        const back = drawer.getByRole('button', { name: 'Back to ' + featureName });
        for (const [topic, content] of Object.entries(read)) {
            const topicRow = active.getByRole('button', { name: topic, exact: true });
            await topicRow.focus();
            await page.keyboard.press('Enter');
            await expect(drawer.getByRole('heading', { name: topic, exact: true })).toBeFocused();
            await expect(active.getByText(content, { exact: true })).toBeVisible();
            await expect(active.getByText(recoveryDetail, { exact: true })).toHaveCount(0);
            if (topic !== 'Delivery') await expect(active.locator('[data-knowledge-markdown]')).toBeVisible();
            if (topic === 'Plan') {
                const title = active.getByRole('heading', { name: 'Implementation plan', exact: true });
                const validation = active.getByRole('heading', { name: 'Validation', exact: true });
                await expect(title).toBeVisible();
                await expect(validation).toBeVisible();
                expect(await title.evaluate(el => parseFloat(getComputedStyle(el).fontSize)))
                    .toBeGreaterThan(await validation.evaluate(el => parseFloat(getComputedStyle(el).fontSize)));
                await expect(active.getByRole('listitem').filter({ hasText: 'Confirm the source URLs' })).toBeVisible();
                await expect(active.locator('pre code.language-feature-manifest')).toContainText('Register Shopify documentation sources');
            }
            await checkWidth();
            await capture(topic.toLowerCase());
            if (topic === 'Plan') {
                await active.locator('pre code.language-feature-manifest').scrollIntoViewIfNeeded();
                await capture('plan-manifest');
                await active.getByText(/End of plan/).scrollIntoViewIfNeeded();
                await expect.poll(() => active.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
            }
            await back.click();
            await expect(topicRow).toBeFocused();
        }

        await active.getByRole('button', { name: /^Conversation/ }).click();
        await expect(active.getByRole('heading', { name: 'Recovery decision' })).toBeVisible();
        await expect(active.getByText(recoveryDetail, { exact: true })).toHaveCount(1);
        await expect(active.getByRole('button', { name: 'Apply action' })).toBeDisabled();
        await expect(active.getByRole('radio', { name: /Retry once/ })).toBeVisible();
        await checkWidth();
        await capture('recovery');
        await back.click();

        await active.getByRole('button', { name: 'Linked features' }).click();
        const project = active.getByRole('combobox', { name: 'Owning project' });
        await expect(project).toHaveValue('brain');
        await project.focus();
        await expect(project).toBeFocused();
        await project.selectOption('cec');
        await expect(project).toHaveValue('cec');
        await checkWidth();
        await capture('linked');
        await back.click();
        await expect(active.getByRole('button', { name: 'Linked features' })).toBeFocused();
        await drawer.getByRole('button', { name: 'Back to Features' }).click();
        await expect(row).toBeFocused();
        await drawer.getByRole('button', { name: 'Close details' }).click();
        await expect(drawer).toBeHidden();
        await expect(opener).toBeFocused();
    });
}

test('animated drill returns to the same scrolled list row and saved decisions stay in Conversation', async ({ page, request }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await setPreferences(request, { reducedMotion: false });
    const feature = discoveryFeature('cec', 'Archive search improvements', 'Include prior records.');
    feature.detail = recoveryDetail;
    feature.rounds.push({ ...feature.rounds[0], id: 'recovery', author: 'harness',
        questions: [{ id: 'recovery', question: recoveryDetail, recommendation: '', choices: [] }],
    });
    await seed(request, ...Array.from({ length: 32 }, (_, index) => discoveryFeature('cec', 'Saved feature ' + index, 'Recorded work.')), feature);
    await page.goto('/');
    await page.getByRole('button', { name: 'Features', exact: true }).click();
    const active = page.locator('[data-inspector-scroll]');
    const row = active.getByRole('button', { name: /^Archive search improvements/ });
    await row.scrollIntoViewIfNeeded();
    const scrollTop = await active.evaluate(el => el.scrollTop);
    expect(scrollTop).toBeGreaterThan(0);
    await row.click();
    await expect(active.getByRole('status')).toHaveText(recoveryDetail);
    await active.getByRole('button', { name: /^Conversation/ }).click();
    await expect(active.getByRole('heading', { name: 'Who should use this feature?' })).toBeVisible();
    await active.getByLabel('Correct or add a decision').fill('Include archived content in the results.');
    await active.getByRole('button', { name: 'Save decision & revise' }).click();
    await expect(active.getByText('Include archived content in the results.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Back to Archive search improvements' }).click();
    await page.getByRole('button', { name: 'Back to Features' }).click();
    await expect(row).toBeFocused();
    expect(await active.evaluate(el => el.scrollTop)).toBe(scrollTop);
});
