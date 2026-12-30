import { discoveryFeature } from './feature-fixture';
import { test, expect, type APIRequestContext, type Page } from './fixture-test';
import { setPreferences } from './support';
import type { DeliveryProgress } from '../../src/contracts/ticket-progress';
import type { TeamMessage } from '../../src/shared';

test.beforeEach(async ({ page, request }) => { await setPreferences(request, { reducedMotion: true }); await page.addInitScript(() => localStorage.setItem('office.floor', 'delivery')); });

for (const blocker of ['Saved implementation plan is required', 'Error: I cannot clear dispatch. The session bridge returned complete=false because a log changed.']) {
test(`saved plan follow-up survives ${blocker.startsWith('Error:') ? 'interrupted read-back' : 'artifact gap'} and never repeats a lost request`, async ({ page, request }, info) => {
    const snapshot = await (await request.get('/api/office?project=cec')).json();
    const ticket = { ...snapshot.tickets[0], key: 'CEC-154', pilot: true, stage: 'plan', activity: 'blocked', blocker, results: { plan: { outcome: 'passed', summary: 'Complete revised plan. Preserve saved Page Fields and Component references.' } } };
    snapshot.tickets = [ticket]; snapshot.outbox = [{ id: 'ticket:CEC-154:plan', role: 'developer', ticket: ticket.key, title: 'CEC-154 needs Office follow-up', detail: ticket.blocker, status: 'open', url: '', createdAt: '', updatedAt: '' }];
    await request.post('/__fixture/snapshot?project=cec', { data: snapshot });
    let posts = 0; await page.route('**/api/commands?project=cec', async route => { posts++; expect(route.request().postDataJSON()).toEqual({ action: 'resume-ticket', key: 'CEC-154' }); await route.abort(); });
    await page.goto('/'); await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.getByRole('button',{name:/^Needs your reply/}).click();
    await page.getByRole('button', { name: /CEC-154.*Open follow-up/ }).click();
    const detail = page.locator('[data-saved-plan-followup]'); await expect(detail).toContainText('No product answer or approval is needed');
    await detail.getByText('Read Alex’s saved plan', { exact: true }).click(); await expect(detail).toContainText('Preserve saved Page Fields');
    await expect(detail.getByRole('button', { name: 'Check saved plan', exact: true })).toBeInViewport();
    await page.screenshot({ path: info.outputPath('saved-plan-action.png') });
    await detail.getByRole('button', { name: 'Check saved plan', exact: true }).click(); await expect(detail.getByRole('alert')).toContainText('Request not confirmed');
    await expect(detail.getByRole('button', { name: 'Plan check requested — check status' })).toBeDisabled();
    await detail.getByRole('button', { name: 'Refresh status' }).click(); expect(posts).toBe(1);
});
}

test('product question opens from outbox with recommendation first, three choices and an editable free-text answer', async ({ page, request }, info) => {
    const feature = discoveryFeature('cec', 'Preserve authored edits', 'Synthetic product choice');
    feature.rounds[0].questions = [{ id: 'q', question: 'How should revised prose be applied?', recommendation: 'Review proposed changes', options: [{ id: 'auto', label: 'Replace automatically', tradeoff: 'Fewer clicks' }, { id: 'review', label: 'Review proposed changes', tradeoff: 'Keep editorial control' }, { id: 'keep', label: 'Keep saved text', tradeoff: 'No prose update' }], choices: [], recommendedOptionId: 'review' }];
    await request.post('/__fixture/snapshot?project=cec', { data: { features: [feature], outbox: [], featurePlanning: { assessment: true, progression: 'automatic', policyDigest: 'fixture' } } });
    await page.goto('/'); const dialog = page.locator('dialog[data-office-question-dialog]'); await expect(dialog).toBeVisible(); await page.keyboard.press('Escape'); await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Your outbox, 1 needs you', exact: true })).toBeVisible();
    await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.locator('[data-outbox-question]').click();
    const section = page.getByRole('region', { name: 'Question round' });
    await expect(section.getByRole('radio')).toHaveCount(3); await expect(section.getByRole('radio').first()).toHaveAccessibleName(/Review proposed changes.*Recommended/);
    await section.getByLabel('Your answer', { exact: true }).fill('Review proposed changes and keep all saved Page Fields.');
    await expect(section.getByRole('button', { name: 'Send answers', exact: true })).toBeInViewport();
    await page.screenshot({ path: info.outputPath('question-outbox-answer.png') });
    await section.getByRole('button', { name: 'Send answers', exact: true }).click();
    const writes = await (await request.get('/__fixture/writes')).json(); expect(writes.filter((item: any) => item.body.action === 'answer')).toMatchObject([{ path: `/api/features/${feature.id}?project=cec&officeWide=1`, body: { roundId: feature.rounds[0].id, expectedRevision: 1, answers: { q: 'Review proposed changes and keep all saved Page Fields.' } } }]);
});

test('ordinary follow-up exposes its reply field above history and sends to the displayed owner', async ({ page, request }) => {
    await request.post('/__fixture/snapshot?project=cec', { data: { outbox: [{ id: 'question:clarification', role: 'lead', ticket: '', title: 'Sam has a question', detail: 'Which environment should be used?', status: 'open', url: '', createdAt: '', updatedAt: '' }] } });
    await page.goto('/'); await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.getByRole('button',{name:/^Needs your reply/}).click(); await page.locator('[data-outbox-item]').click();
    await expect(page.getByRole('textbox', { name: 'Your reply to Sam' })).toBeInViewport(); await page.getByRole('textbox', { name: 'Your reply to Sam' }).fill('Use the lower environment only.');
    await page.getByRole('button', { name: 'Send reply', exact: true }).click();
    const writes = await (await request.get('/__fixture/writes')).json(); expect(writes.some((item: any) => item.body.role === 'lead' && item.body.actionId === 'question:clarification' && item.body.body === 'Use the lower environment only.')).toBe(true);
});

test('Avery input failure offers original-message recovery instead of a duplicate chat send', async ({ page, request }) => {
    const message = { id: 'avery-original', requestId: 'avery-original', from: 'human', to: 'cto', status: 'failed', body: 'The walkthrough videos are complete.', error: '{"input_error_code":"input_too_large"}', ticket: '', actionId: '', receipts: [], recipients: [], createdAt: '', sessionId: '', recheck: false };
    await request.post('/__fixture/snapshot?project=cec', { data: { messages: [message], outbox: [{ id: 'message:avery-original', role: 'cto', ticket: '', title: 'Avery’s reply needs Office recovery', detail: 'Context exceeded the input limit', status: 'open', url: '', createdAt: '', updatedAt: '' }] } });
    let posts = 0; await page.route('**/api/commands?project=cec', async route => { posts++; expect(route.request().postDataJSON()).toEqual({ action: 'recover-cto-input', messageId: message.id }); await route.abort(); });
    await page.goto('/'); await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.getByRole('button',{name:/^Needs your reply/}).click(); await page.locator('[data-outbox-item]').click();
    const followup = page.locator('[data-cto-input-followup]'); await expect(followup).toContainText('Your message was retained');
    await followup.getByRole('button', { name: 'Recover original message' }).click(); await expect(followup.getByRole('alert')).toContainText('do not send your original message again');
    await expect(followup.getByRole('button', { name: 'Recovery requested — check status' })).toBeDisabled(); expect(posts).toBe(1);
});

test('a stale outbox answer refreshes its question without losing the typed draft or submitting again', async ({ page, request }) => {
    const feature = discoveryFeature('cec', 'Changed intake', 'Synthetic stale answer');
    await request.post('/__fixture/snapshot?project=cec', { data: { features: [feature], outbox: [], featurePlanning: { assessment: true, progression: 'automatic', policyDigest: 'fixture' } } });
    await page.goto('/'); const dialog = page.locator('dialog[data-office-question-dialog]'); await expect(dialog).toBeVisible(); await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /^Open your outbox,/ }).click(); await page.locator('[data-outbox-question]').click();
    const form = page.getByRole('region', { name: 'Question round' }); await form.getByLabel('Your answer', { exact: true }).fill('Keep the authored Page Fields.');
    let posts = 0; await page.route(`**/api/features/${feature.id}?project=cec&officeWide=1`, async route => { posts++; feature.paused = true; await request.post('/__fixture/snapshot?project=cec', { data: { features: [feature] } }); await route.fulfill({ status: 409, json: { code: 'changed-precondition', error: 'Ticket left Ready intake' } }); });
    await form.getByRole('button', { name: 'Send answers', exact: true }).click(); await expect(form).toHaveCount(0);
    expect(await page.evaluate(() => Object.values(localStorage).includes('Keep the authored Page Fields.'))).toBe(true); expect(posts).toBe(1);
});

const reply = {id:'fixture-reply',role:'lead',ticket:'',title:'Confirm the test environment',detail:'Choose a fixture environment.',url:'',createdAt:'',updatedAt:''};

async function openAndRemoveResolvedItem(page: Page, request: APIRequestContext) {
    const active = page.locator('[data-inspector-scroll]');
    await active.getByRole('button',{name:'Resolved items 1',exact:true}).click();
    await active.locator('[data-outbox-item]').click();
    await expect(active.locator('[data-outbox-detail]')).toBeVisible();
    expect((await request.post('/__fixture/snapshot',{data:{outbox:[]}})).ok()).toBe(true);
    await expect(active.getByText('This item is no longer in the outbox.',{exact:true})).toBeVisible();
    return active;
}

test('a resolved outbox item stays available for Back focus only', async ({page,request}) => {
    const item = {...reply,status:'open'};
    const publish = async () => expect((await request.post('/__fixture/snapshot',{data:{outbox:[item]}})).ok()).toBe(true);
    await publish();
    await page.goto('/');
    await page.getByRole('button',{name:/^Open your outbox,/}).click();
    await page.getByRole('button',{name:'Needs your reply 1',exact:true}).click();
    const row = page.locator('[data-inspector-scroll] [data-outbox-item]');
    const original = await row.elementHandle();
    await row.click();
    item.status = 'resolved';
    await publish();
    await expect(page.locator('[data-outbox-detail]').getByText('Resolved',{exact:true})).toBeVisible();
    await page.getByRole('button',{name:'Back to Needs your reply',exact:true}).click();
    await expect(row).toBeFocused();
    expect(await original!.evaluate(el => el === document.activeElement)).toBe(true);
    await page.keyboard.press('Tab');
    await expect(row).toHaveCount(0);
    await page.getByRole('button',{name:'Back to Your outbox',exact:true}).click();
    await expect(page.getByRole('button',{name:'Needs your reply 0',exact:true})).toBeVisible();
    const active = await openAndRemoveResolvedItem(page, request);
    await expect(active.getByRole('button')).toHaveCount(0);
    await page.getByRole('button',{name:'Back to Resolved items',exact:true}).click();
    await expect(active.getByText('No items in this group.',{exact:true})).toBeVisible();
});

test('Close dismisses the outbox drawer when the open item is removed', async ({page,request}) => {
    expect((await request.post('/__fixture/snapshot',{data:{outbox:[{...reply,status:'resolved'}]}})).ok()).toBe(true);
    await page.goto('/');
    await page.getByRole('button',{name:/^Open your outbox,/}).click();
    await openAndRemoveResolvedItem(page, request);
    const drawer = page.locator('[data-inspector]');
    await drawer.getByRole('button',{name:'Close details',exact:true}).click();
    await expect(drawer).toHaveCount(0);
});

test('a changed head turns an open approval into readable history', async ({ page, request }) => {
    const project = 'brain', key = 'GH-255', head = 'a'.repeat(40);
    const snapshot = await (await request.get('/api/office?project=brain')).json();
    const job = { id: 'review', key, stage: 'lead-pr', status: 'watching', head, pr: 42,
        prUrl: 'https://example.test/pr/42', mergeApprovalRequired: true };
    const item = { ...reply, id: 'merge-approval:' + job.id, role: 'pm', ticket: key,
        title: 'Approve PR #42 merge', detail: 'Sam’s review passed for the original head. Approve this specific head to queue the merge.',
        status: 'open' };
    const message = { id: 'saved-question', requestId: 'saved-question', actionId: item.id, ticket: key,
        from: 'human', to: 'pm', body: 'Which head did Sam review?', status: 'answered',
        createdAt: '2026-12-03T03:00:00.000Z', recipients: [], receipts: [] };
    const publish = async () => {
        const response = await request.post('/__fixture/snapshot?project=brain', { data: {
            outbox: [item], messages: [message], coordination: { ...snapshot.coordination, jobs: [job] },
        } });
        expect(response.ok()).toBe(true);
    };
    await publish();
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);
    await page.getByRole('button', { name: 'Open your outbox, 1 needs you', exact: true }).click();
    await page.getByRole('button', { name: 'Awaiting approval 1', exact: true }).click();
    const card = page.locator('[data-inspector-scroll] [data-outbox-item]');
    await card.click();
    const detail = page.locator('[data-outbox-detail]');
    const approve = detail.getByRole('button', { name: 'Approve merge of PR #42', exact: true });
    const composer = detail.getByRole('textbox', { name: 'Your reply to Morgan' });
    await expect(approve).toBeVisible();
    await expect(composer).toBeVisible();
    await composer.focus();
    job.head = 'b'.repeat(40);
    item.status = 'resolved';
    await publish();
    await expect(detail.getByText('Resolved', { exact: true })).toBeVisible();
    await expect(approve).toHaveCount(0);
    await expect(composer).toHaveCount(0);
    await expect(detail.getByText('Original approval request', { exact: true })).toBeVisible();
    await expect(detail.getByText(/Sam’s review passed for the original head/)).toBeVisible();
    await expect(detail.getByText(message.body, { exact: true })).toBeVisible();
    await expect(detail).not.toContainText('This item requests merge approval');
    await expect(detail.getByRole('heading', { name: 'Merge approval', exact: true })).toBeFocused();
    await expect(page.getByRole('button', { name: 'Open your outbox, 0 needs you', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Back to Awaiting approval', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(card).toBeFocused();
    await expect(card).toContainText('Resolved');
    await expect(card).not.toContainText(/Approve PR #42 merge|This item requests merge approval/);
});

for (const action of ['superseded delivery', 'folded adoption'] as const) {
test(`a ${action} keeps the saved conversation and restores focus`, async ({ page, request }) => {
    const project = 'brain', ticket = 'GH-255', at = '2026-12-03T03:00:00.000Z';
    const adoption = action === 'folded adoption';
    const item = { ...reply, id: adoption ? 'dependabot:41' : 'ticket-job:old-delivery', role: 'pm', ticket, status: 'open',
        createdAt: at, updatedAt: at };
    const message = { id: 'saved-delivery-question', requestId: 'saved-delivery-question', actionId: item.id, ticket,
        from: 'human', to: 'pm', body: 'Which browser test failed?', status: 'answered',
        createdAt: at, recipients: [], receipts: [] };
    const decision = { state: 'blocked', decision: true, phase: 'Needs your decision', visit: 'original', owner: 'You', next: '' };
    const publish = async (outbox: object[]) => expect((await request.post('/__fixture/snapshot?project=brain', {
        data: { outbox, messages: [message] },
    })).ok()).toBe(true);
    await publish([adoption ? item : { ...item, delivery: decision }]);
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);
    await page.getByRole('button', { name: 'Open your outbox, 1 needs you', exact: true }).click();
    const group = adoption ? 'Needs your reply' : 'Needs your decision';
    await page.getByRole('button', { name: group + ' 1', exact: true }).click();
    const card = page.locator('[data-inspector-scroll] [data-outbox-item]');
    await card.click();
    const detail = page.locator('[data-outbox-detail]');
    const composer = detail.getByRole('textbox', { name: 'Your reply to Morgan' });
    const send = detail.getByRole('button', { name: 'Send reply', exact: true });
    await composer.fill('I can check the test setup.');
    await expect(send).toBeEnabled();
    await composer.focus();

    const resolved = { ...item, status: 'resolved' };
    await publish(adoption ? [resolved, { ...item, id: 'ticket-job:current-delivery',
        title: 'Review the delivery and adoption', delivery: decision, adoptionDecision: true }] : [resolved]);
    await expect(detail.getByText(message.body, { exact: true })).toBeVisible();
    await expect(composer).toHaveCount(0);
    await expect(send).toHaveCount(0);
    if (adoption) {
        await expect(detail).toContainText('Reply received');
        await expect(detail).not.toContainText(/Handled|Help resolve the blocker/);
    }
    await expect(detail.getByRole('heading', { name: item.title, exact: true })).toBeFocused();
    await page.getByRole('button', { name: 'Back to ' + group, exact: true }).click();
    await expect(card).toBeFocused();
    await expect(card).toContainText('Resolved');
});
}

test('a QA reply stays with the original stop across interruption, a second stop and replacement of the candidate', async ({ page, request }) => {
    const project = 'brain', ticket = 'GH-255', id = 'qa', at = '2026-12-03T03:00:00.000Z';
    const job = { id, key: ticket, stage: 'validate', status: 'blocked', requestedAt: at, steps: [], head: 'a'.repeat(40),
        stop: { at, kind: 'unclassified' }, detail: 'Verification stopped at the browser test.', pr: 0, prUrl: '' };
    const delivery = { visit: 'first', phase: 'Stopped · verification', state: 'blocked', owner: '', next: '', operation: '' };
    const item = { id: 'ticket-job:' + id, role: 'pm', status: 'open', ticket, title: 'Verify the changes', detail: job.detail,
        createdAt: at, updatedAt: at, url: '', delivery };
    const messages: Record<string, unknown>[] = [];
    async function publish() {
        const response = await request.post('/__fixture/snapshot?project=brain', { data: { outbox: [item], messages,
            teamQueue: [{ project, projectName: 'Brain', job, progress: delivery }], pmQueue: [], progression: [] } });
        expect(response.ok()).toBe(true);
    }
    await publish();
    await page.emulateMedia({ forcedColors: 'active' });
    await page.route('**/api/messages?project=brain', async route => {
        const message = route.request().postDataJSON();
        messages.push({ ...message, requestId: message.id, from: 'human', to: 'pm', status: 'queued', createdAt: at,
            sessionId: '', error: '', recipients: [], receipts: [] });
        await publish();
        await route.fulfill({ status: 202, json: { accepted: true, id: message.id } });
    });
    await page.goto('/');
    await page.getByLabel('Office project').selectOption(project);
    const dock = page.getByRole('button', { name: 'Open your outbox, 0 needs you', exact: true });
    await dock.click();
    await page.getByRole('button', { name: 'Stopped 1', exact: true }).click();
    const card = page.locator('[data-inspector-scroll] [data-outbox-item]');
    await expect(card).toContainText(delivery.phase);
    await card.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(card).toBeFocused();
    await expect(card).toHaveCSS('outline-style', 'solid');
    await expect(card).toHaveCSS('outline-width', '3px');
    const groupOperation = 'Original verification evidence recovered.';
    const groupAnnouncements = await watchAnnouncements(page, groupOperation);
    delivery.operation = groupOperation;
    await publish();
    await expect.poll(groupAnnouncements).toEqual([{ page: 'drawer', text: ticket + ' · ' + delivery.phase + ' · ' + groupOperation }]);
    await expect(card).toBeFocused();
    await publish();
    item.title = 'Verify the saved changes';
    await publish();
    await expect(card).toContainText(item.title);
    expect(await groupAnnouncements()).toHaveLength(1);
    await expect(card).toBeFocused();
    await page.keyboard.press('Enter');
    const detail = page.locator('[data-outbox-detail]');
    const reply = detail.getByRole('textbox', { name: 'Your reply to Morgan' });
    delivery.operation = '';
    await reply.fill('What happened during verification?');
    await detail.getByRole('button', { name: 'Send reply', exact: true }).dblclick();
    await expect(detail).toContainText('Queued ·');
    expect(messages).toMatchObject([{ deliveryVisit: 'first', actionId: item.id, recheck: false }]);
    messages[0].status = 'interrupted';
    await publish();
    await expect(detail).toContainText('Interrupted ·');
    messages[0].status = 'answered';
    await publish();
    const log = detail.getByRole('log', { name: 'Team conversation' });
    await expect(log).toContainText('Reply received');
    const phase = 'Needs your decision · verification';
    await page.evaluate(phase => {
        const inspector = document.querySelector('[data-inspector-scroll]')!;
        const announcements: string[] = [];
        const observer = new MutationObserver(records => {
            const regions = new Set(records.map(record => (record.target instanceof Element ? record.target : record.target.parentElement)
                ?.closest('[role="status"], [role="log"]')).filter(Boolean));
            for (const region of regions)
                if (region?.textContent?.includes(phase)) announcements.push(region.getAttribute('role') + ': ' + region.textContent);
        });
        observer.observe(inspector, { subtree: true, childList: true, characterData: true });
        Object.assign(window, { deliveryAnnouncements: announcements });
    }, phase);
    Object.assign(delivery, { phase, decision: true });
    await publish();
    const announcements = () => page.evaluate(() => (window as Window & { deliveryAnnouncements?: string[] }).deliveryAnnouncements);
    const phaseAnnouncement = 'status: ' + ticket + ' · ' + phase + ' · Reply received';
    await expect.poll(announcements).toEqual([phaseAnnouncement]);
    await expect(log).not.toContainText(phase);
    await reply.focus();
    const next = 'Confirm the changed retry time at 4:30 AM.';
    delivery.next = next;
    await publish();
    const nextAnnouncement = 'status: ' + ticket + ' · ' + phase + ' · ' + next + ' · Reply received';
    await expect.poll(announcements).toEqual([phaseAnnouncement, nextAnnouncement]);
    await expect(reply).toBeFocused();
    await expect(log).not.toContainText(next);
    await publish();
    item.title = 'Verify the current changes';
    await publish();
    await expect(detail.getByRole('heading', { name: item.title })).toBeVisible();
    expect(await announcements()).toEqual([phaseAnnouncement, nextAnnouncement]);
    await expect(reply).toBeFocused();
    messages.push({ ...messages[0], id: 'reply-from-morgan', from: 'pm', to: 'pm', body: 'Morgan confirmed the original QA stop.' });
    await publish();
    await expect(log).toContainText('Morgan confirmed the original QA stop.');
    await expect(log).toHaveAttribute('aria-live', 'polite');
    await expect(log).toHaveAttribute('aria-relevant', /additions/);
    Reflect.deleteProperty(delivery, 'decision');
    delivery.phase = 'Stopped · verification';
    await reply.fill('Unsent draft about the first stop');
    job.stop.at = '2026-12-03T04:00:00.000Z';
    delivery.visit = 'next-stop';
    delivery.operation = 'Board move verified. The delivery stage still needs verification.';
    messages[0].status = 'answered';
    await publish();
    await expect(reply).toHaveValue('');
    await expect(detail).toContainText('Reply received · earlier delivery stop');
    await expect(detail).toContainText('Board move verified');
    await expect(detail).toContainText('Stopped · verification');
    await expect(detail).not.toContainText(/Handled|Finished/);
    await reply.fill('Unsent draft about the second stop');
    job.head = 'b'.repeat(40);
    Object.assign(delivery, { visit: 'new-head', operation: '' });
    await publish();
    await expect(reply).toHaveValue('');
    await reply.focus();
    await expect(reply).toBeFocused();
    item.status = 'watching';
    Object.assign(delivery, { phase: 'Waiting · stopped issue card', state: 'waiting', owner: 'Office', next: 'Reconcile the stopped issue card.' });
    await publish();
    await expect(detail).toContainText(delivery.phase);
    const outboxAnnouncement = page.locator('[data-inspector-scroll] span[role="status"][aria-atomic="true"]');
    await expect(outboxAnnouncement).toContainText('Check the stopped issue card.');
    await expect(outboxAnnouncement).not.toContainText('Reconcile');
    await expect(reply).toHaveCount(0);
    await expect(detail).toContainText('Reply received · earlier delivery stop');
    await expect(detail.getByRole('heading', { name: item.title })).toBeFocused();
    const back = page.getByRole('button', { name: 'Back to Stopped', exact: true });
    await back.focus();
    await page.keyboard.press('Enter');
    await expect(card).toBeFocused();
    expect(await groupAnnouncements()).toHaveLength(1);
    expect(await card.evaluate(el => el.matches(':focus-visible') && parseFloat(getComputedStyle(el).outlineWidth) > 0 &&
        getComputedStyle(el).outlineStyle !== 'none')).toBe(true);
    await expect(card).toContainText(delivery.phase);
    await expect(card).not.toContainText('Reply received');
    expect(messages.filter(message => message.from === 'human')).toHaveLength(1);
    await page.reload();
    await page.getByLabel('Office project').selectOption(project);
    await expect(dock).toBeVisible();
    await page.getByRole('button', { name: /^PM queue \d+:/ }).click();
    const queue = page.getByRole('complementary', { name: 'PM queue', exact: true });
    await queue.getByRole('button', { name: 'Brain 1', exact: true }).click();
    await queue.getByRole('button', { name: /^Waiting for the next step/ }).click();
    const waiting = queue.getByRole('region', { name: 'Waiting for the next step' });
    await expect(waiting).toContainText(delivery.phase);
    await expect(waiting).toContainText('Check the stopped issue card.');
    const pmAnnouncement = queue.locator('span[role="status"][aria-atomic="true"]');
    await pmAnnouncement.evaluate(region => {
        region.setAttribute('data-announcements', '0');
        new MutationObserver(() => {
            if (region.textContent?.includes('Check the stopped issue card.'))
                region.setAttribute('data-announcements', String(Number(region.getAttribute('data-announcements')) + 1));
        }).observe(region, { childList: true, characterData: true, subtree: true });
    });
    delivery.phase = 'Waiting · stopped issue card check';
    await publish();
    await expect(pmAnnouncement).toContainText('Check the stopped issue card.');
    await expect(pmAnnouncement).not.toContainText('Reconcile');
    await expect(pmAnnouncement).toHaveAttribute('data-announcements', '1');
    job.detail = 'Updated saved verification notes.';
    await publish();
    await expect(waiting).toContainText(job.detail);
    await expect(pmAnnouncement).toHaveAttribute('data-announcements', '1');
    await dock.click();
    await page.getByRole('button', { name: 'With the team 1', exact: true }).click();
    await expect(card).toContainText(delivery.phase);
    await card.click();
    await expect(detail).toContainText('Reply received · earlier delivery stop');
    await expect(reply).toHaveCount(0);
});

async function watchAnnouncements(page: Page, phrase: string) {
    await page.evaluate(phrase => {
        const entries: { page: string; text: string }[] = [];
        const selector = '[role="status"]';
        const observer = new MutationObserver(records => {
            const regions = new Set<Element>();
            for (const record of records) {
                const region = (record.target instanceof Element ? record.target : record.target.parentElement)?.closest(selector);
                if (region) regions.add(region);
                for (const node of record.addedNodes) if (node instanceof Element) {
                    if (node.matches(selector)) regions.add(node);
                    node.querySelectorAll(selector).forEach(element => regions.add(element));
                }
            }
            for (const region of regions) if (region.isConnected && !region.closest('[aria-hidden="true"]')) {
                const text = region.textContent ?? '';
                if (text.toLowerCase().includes(phrase.toLowerCase())) {
                    entries.push({ page: region.closest('[data-inspector-scroll]') ? 'drawer' : 'office', text });
                }
            }
        });
        observer.observe(document.body, { subtree: true, childList: true, characterData: true });
        Object.assign(window, { observedDeliveryStatuses: entries });
    }, phrase);
    return () => page.evaluate(() => (window as Window & { observedDeliveryStatuses?: { page: string; text: string }[] }).observedDeliveryStatuses);
}

const commentCause = 'GitHub hasn’t confirmed the comment on GH-5';
const commentNext = 'Check the original change in GitHub before continuing. The Office won’t send it again.';
const deliveryAnnouncements: {
    name: string;
    deliveryToasts: boolean;
    ticket: string;
    stage: string;
    jobStatus: string;
    outboxStatus: string;
    progress: Omit<DeliveryProgress, 'visit'>;
    phrase: string;
    expected: string;
}[] = [
    ...[true, false].map(deliveryToasts => ({
        name: `verified closeout is announced once with delivery toasts ${deliveryToasts ? 'enabled' : 'disabled'}`,
        deliveryToasts, ticket: 'GH-255', stage: 'closeout', jobStatus: 'completed', outboxStatus: 'resolved',
        progress: { state: 'passed' as const, phase: 'Finished · closeout verified', owner: '', next: '' },
        phrase: 'closeout verified', expected: deliveryToasts ? 'issue and board closeout verified' : 'Finished · closeout verified',
    })),
    {
        name: 'a scheduled publication retry is announced once with delivery toasts enabled',
        deliveryToasts: true, ticket: 'GH-255', stage: 'draft', jobStatus: 'blocked', outboxStatus: 'watching',
        progress: { state: 'waiting' as const, phase: 'Waiting · automatic retry of publication', owner: 'Office',
            next: 'Office scheduled a publication retry at noon.', retryAt: '2026-12-03T17:00:00.000Z' },
        phrase: 'publication retry', expected: 'Waiting · automatic retry of publication. Next: Office scheduled a publication retry at noon.',
    },
    {
        name: 'an unconfirmed GitHub comment is announced once with delivery toasts disabled',
        deliveryToasts: false, ticket: 'GH-5', stage: 'closeout', jobStatus: 'blocked', outboxStatus: 'open',
        progress: { state: 'blocked' as const, phase: 'Stopped · closing out merged work', owner: '', cause: commentCause, next: commentNext },
        phrase: 'Check the original change in GitHub',
        expected: ['GH-5', 'Stopped · closing out merged work', commentCause, commentNext, 'Reply received'].join(' · '),
    },
];

for (const scenario of deliveryAnnouncements) {
    test(scenario.name, async ({ page, request }) => {
        const { deliveryToasts, ticket, stage } = scenario;
        await setPreferences(request, { deliveryToasts });
        const project = 'brain', id = 'delivery', at = '2026-12-03T03:00:00.000Z';
        const snapshot = await (await request.get('/api/office?project=brain')).json();
        const job = { id, key: ticket, stage, status: 'working', requestedAt: at, steps: [], head: 'a'.repeat(40),
            detail: stage === 'draft' ? 'Publishing the PR.' : 'Verifying issue and board closeout.', pr: 176, prUrl: '',
            retry: undefined as { nextAt: string } | undefined };
        const delivery = { visit: stage, phase: `Working · ${stage}`, state: 'working', owner: 'Morgan', next: '' };
        const item = { id: 'ticket-job:' + id, role: 'pm', ticket, status: 'watching', title: 'Verify closeout',
            detail: job.detail, createdAt: at, updatedAt: at, url: '', delivery };
        const messages: TeamMessage[] = [{ id: 'original-closeout-question', requestId: 'original-closeout-question',
            from: 'human', to: 'pm', status: 'answered', sessionId: '', recheck: false, error: '', recipients: [], receipts: [],
            ticket, actionId: item.id, deliveryVisit: delivery.visit, body: 'Has this closed?', createdAt: at }];
        async function publish() {
            const response = await request.post('/__fixture/snapshot?project=brain', { data: {
                coordination: { ...snapshot.coordination, jobs: [job] }, outbox: [item], messages,
                teamQueue: [{ project, projectName: 'Brain', job, progress: delivery }], pmQueue: [], progression: [],
            } });
            expect(response.ok()).toBe(true);
        }
        await publish();
        await page.goto('/');
        await page.getByLabel('Office project').selectOption(project);
        await page.getByRole('button', { name: 'Open your outbox, 0 needs you', exact: true }).click();
        await page.getByRole('button', { name: 'With the team 1', exact: true }).click();
        await page.locator('[data-inspector-scroll] [data-outbox-item]').click();
        const detail = page.locator('[data-outbox-detail]');
        await expect(detail).toContainText(delivery.phase);
        const announcements = await watchAnnouncements(page, scenario.phrase);

        job.status = scenario.jobStatus;
        if (scenario.progress.retryAt) job.retry = { nextAt: scenario.progress.retryAt };
        item.status = scenario.outboxStatus;
        Object.assign(delivery, scenario.progress);
        await publish();
        await expect(detail).toContainText(delivery.phase);
        await expect.poll(announcements).toEqual([{
            page: deliveryToasts ? 'office' : 'drawer',
            text: scenario.progress.cause ? scenario.expected : expect.stringContaining(scenario.expected),
        }]);
        await publish();
        item.title = 'Updated delivery title';
        await publish();
        await expect(detail.getByRole('heading', { name: item.title })).toBeVisible();
        expect(await announcements()).toHaveLength(1);
    });
}

test('saved work refusals explain what to check and keep continuation unavailable', async ({ page, request }) => {
    const { tickets: [example] } = await (await request.get('/api/office?project=cec')).json();
    const implementation = { ...example, key: 'CEC-154', pilot: true, stage: 'implement', activity: 'blocked',
        commit: '', branch: '', worktree: '', prId: 0, blocker: 'Implementation stopped.',
        results: { implement: { outcome: 'blocked', receipts: [{ action: 'implement', uncertain: true, verified: false }] } } };
    const plan = { ...example, key: 'CEC-155', pilot: true, stage: 'plan', activity: 'blocked',
        blocker: 'Saved implementation plan is required', results: { plan: { outcome: 'passed', summary: 'The plan.' } },
        savedPlanRecoveryFailure: { detail: 'Office artifact reconciliation required; do not rerun the plan.' } };
    const data = { tickets: [implementation, plan], deliveryQueue: [],
        workLog: [{ id: 'saved-worker', ticket: implementation.key, stage: 'implement', status: 'failed', provider: 'claude',
            failure: { category: 'uncertain-effect' } }],
        outbox: [implementation, plan].map(ticket => ({ id: 'ticket:' + ticket.key + ':' + ticket.stage, role: 'developer',
            ticket: ticket.key, title: ticket.key + ' needs follow-up', detail: ticket.blocker, status: 'open', url: '', createdAt: '', updatedAt: '' })) };
    expect((await request.post('/__fixture/snapshot?project=cec', { data })).ok()).toBe(true);
    await page.route('**/api/jira/saved-implementation?*', route => route.fulfill({
        json: { available: false, reason: 'Untracked source must be reconciled before copying the draft' },
    }));
    await page.goto('/');
    await page.getByRole('button', { name: /^Open your outbox,/ }).click();
    await page.getByRole('button', { name: /^Needs your reply/ }).click();
    const item = (key: string) => page.locator('[data-outbox-item]').filter({ hasText: key });
    await item(implementation.key).click();
    const saved = page.locator('[data-saved-implementation-followup]');
    await saved.getByRole('button', { name: 'Review saved work' }).click();
    await expect(saved.getByRole('status')).toHaveText('Check the untracked source before copying the draft');
    await expect(saved.getByRole('button', { name: 'Apply decision' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Back to Needs your reply' }).click();
    await item(plan.key).click();
    const savedPlan = page.locator('[data-saved-plan-followup]');
    await expect(savedPlan.getByRole('status')).toHaveText('Check the saved plan files before continuing. Do not rerun the plan.');
    await expect(savedPlan.getByRole('button', { name: 'Check saved plan' })).toBeDisabled();
    expect(await (await request.get('/__fixture/writes')).json()).toEqual([]);
});
