import { evidenceOfGap } from './fixtures/lesson-coverage';
import { expect, test } from './fixture-test';
import { setPreferences } from './support';

const at = new Date().toISOString();
const lesson = (id: string, statement: string, status: 'active' | 'retired' = 'active') => ({ id, kind: 'pitfall', statement, detail: '', stages: ['implement'], paths: [], status, evidence: [{ kind: 'pr', ref: `pr:${id}`, url: 'https://github.com/JFusco/brain/pull/7', detail: 'PR #7' }], sourceRetrospectiveId: 'r1', createdAt: at, updatedAt: at });

test('Harper opens from the dock, retires a lesson with focus kept, and saves the retrospective setting', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  const brain = await (await request.get('/api/office?project=brain')).json();
  await request.post('/__fixture/snapshot?project=brain', { data: {
    agents: [...brain.agents, { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [lesson('l1', 'Regenerate the catalog before review'), lesson('l2', 'Retry the flaky link check once')] },
  } });
  await page.goto('/');
  await page.getByLabel('Office project').selectOption('brain');
  await page.getByRole('button', { name: 'Visit Harper, 2 active lessons, knowledge engineer' }).click();
  const drawer = page.getByRole('complementary', { name: 'Knowledge engineer' });
  await page.getByRole('button',{name:/^Lessons/}).click();
  await page.getByRole('button',{name:/^Active lessons/}).click();
  await expect(page.locator('[data-inspector-scroll]').getByRole('heading', { name: /Active lessons/ })).toContainText('2');

  await drawer.getByRole('button', { name: 'Retire lesson: Retry the flaky link check once' }).click();
  await expect(page.locator('[data-inspector-scroll]').getByRole('heading', { name: /Active lessons/ })).toContainText('1');
  await expect(page.locator('[data-inspector-scroll]').getByRole('heading', { name: /Active lessons/ })).toBeFocused();
  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Retrospectives/}).click();
  await expect(drawer.getByText('Retired lessons (1)')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Visit Harper, 1 active lesson, knowledge engineer' })).toBeVisible();
  await drawer.getByText('Retired lessons (1)').click();
  await expect(drawer.getByText('retired by you')).toBeVisible();
  await drawer.getByRole('button', { name: 'Reactivate lesson: Retry the flaky link check once' }).click();
  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Active lessons/}).click();
  await expect(page.locator('[data-inspector-scroll]').getByRole('heading', { name: /Active lessons/ })).toContainText('2');
  await expect(page.getByRole('button', { name: 'Visit Harper, 2 active lessons, knowledge engineer' })).toBeVisible();

  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Lesson settings/}).click();
  const save = drawer.getByRole('button', { name: 'Save', exact: true });
  await expect(save).toBeDisabled();
  await drawer.getByLabel('Let Harper write retrospectives for this project').uncheck();
  await save.click();
  await expect.poll(async () => (await (await request.get('/api/office?project=brain')).json()).knowledge.enabled).toBe(false);
  await expect(save).toBeDisabled();
});

test('the Lessons title is centered in the drawer header and truncates clear of Back and Close', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  const brain = await (await request.get('/api/office?project=brain')).json();
  await request.post('/__fixture/snapshot?project=brain', { data: {
    agents: [...brain.agents, { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [lesson('l1', 'Regenerate the catalog before review')] },
  } });
  await page.goto('/');
  await page.getByLabel('Office project').selectOption('brain');
  await page.getByRole('button', { name: 'Visit Harper, 1 active lesson, knowledge engineer' }).click();
  const drawer = page.getByRole('complementary', { name: 'Knowledge engineer' });
  await page.getByRole('button',{name:/^Lessons/}).click();
  const current = drawer.locator('[data-drawer-heading]:not([inert])');
  await expect(current.getByRole('heading', { name: 'Lessons', exact: true })).toBeFocused();
  const title = current.getByRole('heading');
  const back = current.getByRole('button', { name: 'Back to Harper' }), close = drawer.getByRole('button', { name: 'Close details' });
  const header = current.locator('xpath=../..');
  const boxes = async () => ({ header: (await header.boundingBox())!, title: (await title.boundingBox())!, back: (await back.boundingBox())!, close: (await close.boundingBox())! });
  const before = await boxes();
  expect(Math.abs((before.title.x + before.title.width / 2) - (before.header.x + before.header.width / 2))).toBeLessThanOrEqual(1);
  expect(before.back.x + before.back.width).toBeLessThan(before.title.x);
  expect(before.title.x + before.title.width).toBeLessThan(before.close.x);

  await title.evaluate(element => { element.textContent = 'Lessons learned from every retrospective Harper has written for this project so far'; });
  const after = await boxes();
  expect(await title.evaluate(element => element.scrollWidth > element.clientWidth && getComputedStyle(element).textOverflow)).toBe('ellipsis');
  expect(after.back).toEqual(before.back);
  expect(after.close).toEqual(before.close);
  expect(after.back.x + after.back.width).toBeLessThan(after.title.x);
  expect(after.title.x + after.title.width).toBeLessThan(after.close.x);
});

test('Harper works on CEC too: office proposals, AGENTS.md filing and the weekly roll-up', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  const jiraFixture = await (await request.get('/api/office')).json();
  const proposal = { id: 'p1', projectId: 'cec', rollupId: 'rollup:2026-11-06', kind: 'process', statement: 'Run the wiki build before every review', detail: 'Two projects drifted.', stages: ['review'], status: 'proposed', createdAt: at };
  await request.post('/__fixture/snapshot?project=cec', { data: {
    agents: [...jiraFixture.agents, { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    officeKnowledge: { proposals: [proposal], lessons: [] },
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], officeProposals: [proposal],
      lessons: [lesson('n1', 'Commit generated artifacts'), { ...lesson('s1', 'Use the shared fixture data'), scope: 'project', revision: 1, repositoryInstruction: { status: 'proposed' } },
        { ...lesson('h1', 'An observation with incomplete evidence'), tier: 'hypothesis' }],
      rollups: [{ id: 'rollup:2026-11-06', weekEnding: '2026-11-06', summary: 'Two runs shipped; one park waited a day.', officeProposalIds: ['p1'], at, metrics: { from: at, to: at, completed: 2, retired: 0, parked: 1, repairBudgets: 0, repairAttempts: 3, reroutes: 1, ciRepairs: 0, medianQueueMinutes: 4, medianBlockHours: 26, stillParked: 0, retrospectives: 3, lessonsAdded: 2, lessonsRetired: 0 } }] },
  } });
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Visit Harper, 2 to review, 2 active lessons, knowledge engineer', exact: true });
  await expect(opener).toContainText('2 to review');
  await opener.click();
  const drawer = page.getByRole('complementary', { name: 'Knowledge engineer' });
  await page.getByRole('button',{name:/^Conversation/}).click();
  await expect(drawer.getByRole('textbox', { name: /Message Harper/ })).toBeVisible();
  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:'Lessons 2 to review',exact:true}).click();
  await expect(drawer.getByRole('button',{name:'Suggested changes 1 to review',exact:true})).toBeVisible();
  await expect(drawer.getByRole('button',{name:'Shared lessons 1 to review for promotion',exact:true})).toBeVisible();
  await expect(drawer.getByRole('button',{name:'Observations 1',exact:true})).toBeVisible();
  await page.getByRole('button',{name:/^Weekly report/}).click();
  await expect(drawer.getByRole('table', { name: /Delivery metrics/ })).toContainText('26');
  await expect(drawer.getByText('Two runs shipped; one park waited a day.')).toBeVisible();

  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Shared lessons/}).click();
  await drawer.getByRole('button', { name: 'Accept office-wide lesson: Run the wiki build before every review' }).click();
  await expect(drawer.getByRole('button', { name: 'Retire office-wide lesson: Run the wiki build before every review' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Visit Harper, 1 to review, 2 active lessons, knowledge engineer' })).toContainText('1 to review');
  const brain = await (await request.get('/api/office?project=brain')).json();
  expect(brain.officeKnowledge.lessons.map((l: { statement: string }) => l.statement)).toContain('Run the wiki build before every review');

  // CEC is not a GitHub project: the suggestion can be declined but not filed.
  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Suggested changes/}).click();
  await expect(drawer.getByRole('button', { name: /^File issue/ })).toHaveCount(0);
  await drawer.getByRole('button', { name: 'Decline AGENTS.md suggestion: Use the shared fixture data' }).click();
  await expect(drawer.getByRole('button', { name: /^Decline AGENTS.md suggestion/ })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /^Visit Harper,/ }).click();
  await page.getByRole('button', { name: /^Lessons/ }).click();
  await drawer.getByRole('button', { name: 'Suggested changes 0 to review', exact: true }).click();
  await drawer.getByText('Declined filings (1)').click();
  const reopen = page.waitForRequest(req => req.url().includes('/api/commands') && req.method() === 'POST');
  await drawer.getByRole('button', { name: 'Reopen for review: Use the shared fixture data' }).click();
  expect((await reopen).postDataJSON()).toMatchObject({ action: 'reopen-lesson-filing', lessonId: 's1', lessonRevision: 1 });
  await expect(drawer.getByRole('button', { name: 'Decline AGENTS.md suggestion: Use the shared fixture data' })).toBeVisible();
  await drawer.getByRole('button', { name: 'Decline AGENTS.md suggestion: Use the shared fixture data' }).click();
  await expect(drawer.getByText('Declined filings (1)')).toBeVisible();
  await page.getByRole('button',{name:'Back to Lessons'}).click();

  await page.getByRole('button',{name:/^Active lessons/}).click();
  await expect(drawer.getByRole('button', { name: 'Retire lesson: Commit generated artifacts' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Visit Harper, 2 active lessons, knowledge engineer' })).toBeVisible();

  await request.post('/__fixture/snapshot?project=brain', { data: {
    agents: [...brain.agents.filter((agent: { id: string }) => agent.id !== 'knowledge'), { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [],
      lessons: [{ ...lesson('brain-suggestion', 'Check the approved references'), repositoryInstruction: { status: 'proposed' } }] },
  } });
  await page.getByLabel('Office project').selectOption('brain');
  await expect(page.getByRole('button', { name: 'Visit Harper, 1 to review, 1 active lesson, knowledge engineer', exact: true })).toContainText('1 to review');
});

test('a GitHub AGENTS.md suggestion files with one click and links the issue', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  const brain = await (await request.get('/api/office?project=brain')).json();
  await request.post('/__fixture/snapshot?project=brain', { data: {
    agents: [...brain.agents, { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [{ ...lesson('s2', 'Regenerate the catalog before committing'), scope: 'project', revision: 3, repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(3, 'pr:s2') } }] },
  } });
  await page.goto('/');
  await page.getByLabel('Office project').selectOption('brain');
  await page.getByRole('button', { name: /^Visit Harper, / }).click();
  const drawer = page.getByRole('complementary', { name: 'Knowledge engineer' });
  await page.getByRole('button',{name:/^Lessons/}).click();
  await page.getByRole('button',{name:/^Suggested changes/}).click();
  await expect(drawer.getByText('Confirmed gap', { exact: true })).toBeVisible();
  await expect(drawer.getByText('Updates still skip the version check.', { exact: false })).toBeVisible();
  const stale = await request.post('/api/commands?project=brain', { data: { action: 'file-lesson-issue', lessonId: 's2', lessonRevision: 2 } });
  expect(stale.status()).toBe(409);
  const submitted = page.waitForRequest(req => req.url().includes('/api/commands') && req.method() === 'POST');
  await drawer.getByRole('button', { name: 'File issue: Regenerate the catalog before committing' }).click();
  expect((await submitted).postDataJSON()).toEqual({ action: 'file-lesson-issue', lessonId: 's2', lessonRevision: 3, lessonCoverageId: 'check' });
  await expect(drawer.getByRole('link', { name: /Issue filed/ })).toHaveAttribute('href', 'https://github.com/JFusco/brain/issues/999');
  await page.getByRole('button',{name:'Back to Lessons',exact:true}).click();
  await expect(drawer.getByRole('button',{name:'Suggested changes 0 to review',exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Visit Harper, 1 active lesson, knowledge engineer',exact:true})).toBeVisible();
});

test('merge posts can go to a Slack channel and tag people by member ID', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Office settings' }).click();
  await page.getByRole('button',{name:/^.*Project settings/}).click();
  await page.getByRole('button',{name:/^Notifications/}).click();
  await page.getByLabel('Post to a channel when a watched PR merges').check();
  await page.getByLabel('Channel ID').fill('c0deliver');
  await page.getByLabel('Channel name').fill('#delivery');
  await page.getByLabel('Workspace ID').fill('T09KF5BJR');
  await page.getByLabel('People to tag (optional)').fill('U111AAA\nu222bbb, U111AAA');
  await page.getByRole('button', { name: 'Save merge channel' }).click();
  await expect.poll(async () => (await (await request.get('/api/office')).json()).coordination.notices.policy.channel).toMatchObject({ enabled: true, channelId: 'C0DELIVER', channelName: 'delivery', workspaceId: 'T09KF5BJR', mentionIds: ['U111AAA', 'U222BBB'] });
});

test('Harper shows active guidance, original failure history, uncertain publication and learning coverage', async ({ page, request }) => {
  await setPreferences(request, { reducedMotion: true, quality: 'low' });
  const brain = await (await request.get('/api/office?project=brain')).json();
  await request.post('/__fixture/snapshot?project=brain', { data: { agents: [...brain.agents, { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }], knowledge: {
    enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [{ ...lesson('active-review', 'Keep the exact source receipt'), tier: 'guidance', revision: 3 }],
    followups: [{ id: 'incident', source: { kind: 'message', id: 'original' }, key: 'GH-9', owner: 'Morgan', nextAction: 'Verify the original effect', disposition: 'unknown', history: [{ at, disposition: 'unresolved', fingerprint: 'old' }], evidence: [{ kind: 'learning', ref: 'source', url: '', detail: 'Original failure: response lost' }] }],
    improvements: [{ id: 'fix', change: 'Check the marker', status: 'uncertain', detail: 'The original create must not be resent' }],
    rollups: [{ id: 'rollup:2026-11-06', weekEnding: '2026-11-06', summary: 'Observed activity; application unknown.', learning: { coverage: { status: 'partial', startedAt: '2026-11-03T12:00:00Z' }, assignments: 1, eligibleAssignments: 1, exposedAssignments: 1, eligiblePairs: 1, exposedPairs: 1, omittedPairs: 0, resolved: 0, unresolved: 0, unknown: 1 }, officeProposalIds: [], at, metrics: { completed: 0, parked: 0, repairAttempts: 0, reroutes: 0, ciRepairs: 0, medianBlockHours: null, lessonsAdded: 1 } }],
  } } });
  await page.goto('/'); await page.getByLabel('Office project').selectOption('brain');
  await page.getByRole('button', { name: /^Visit Harper, / }).click();
  const drawer = page.getByRole('complementary', { name: 'Knowledge engineer' });
  await page.getByRole('button',{name:/^Lessons/}).click();
  await page.getByRole('button',{name:/^Active lessons/}).click();
  await expect(drawer.getByText('guidance · revision 3')).toBeVisible();
  await page.getByRole('button',{name:/^Back to /}).click();
  await page.getByRole('button',{name:/^Weekly report/}).click();
  await expect(drawer.getByText('Partial learning coverage: recorded since Nov 3, 2026 at 7:00:00 AM EST.')).toBeVisible();
  await page.getByRole('button',{name:/^Back to /}).click();
  await expect(drawer.getByText('The original create must not be resent')).toBeVisible();
  await drawer.getByText('Original history (1)').click();
  await expect(drawer.getByText('Original failure: response lost')).toBeVisible();
});

test('filing a lesson shows submission, durable progress, and the confirmed issue link', async ({ page, request }) => {
  const project = 'brain';
  const original = await (await request.get('/api/office?project=brain')).json();
  const suggestion = { ...lesson('file-feedback', 'Check the release notes'), scope: 'project', revision: 1, repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(1, 'pr:file-feedback') } };
  const publish = (status?: 'working' | 'completed' | 'blocked', id = 'file-request', revision = 1) => request.post('/__fixture/snapshot?project=brain', { data: {
    agents: [...original.agents.filter((agent: { id: string }) => agent.id !== 'knowledge'),
      { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [
      status === 'completed' ? { ...suggestion, revision, repositoryInstruction: { status: 'filed', issueUrl: 'https://github.com/JFusco/brain/issues/999' } } : {
        ...suggestion, revision, repositoryInstruction: { status: 'proposed', coverage: evidenceOfGap(revision, 'pr:file-feedback') },
      },
    ] },
    coordination: { ...original.coordination, requests: status ? [
      { id, action: 'file-lesson-issue', key: '', head: suggestion.id, lessonRevision: id === 'file-request' ? 1 : 2, requestedAt: at, status, detail: 'GitHub could not be reached. Try again.', lane: 'operations' },
    ] : [] },
  } });
  expect((await publish()).ok()).toBe(true);
  let release!: () => void;
  const holding = new Promise<void>(resolve => { release = resolve; });
  let writes = 0;
  await page.route('**/api/commands?project=brain', async route => {
    const id = ++writes === 1 ? 'file-request' : 'file-retry';
    await holding;
    await route.fulfill({ status: 202, json: { accepted: true, id } });
  });
  await page.goto('/');
  await page.getByLabel('Office project').selectOption(project);
  const openSuggestions = async () => {
    await page.getByRole('button', { name: /^Visit Harper,/ }).click();
    await page.getByRole('button', { name: /^Lessons/ }).click();
    await page.getByRole('button', { name: /^Suggested changes/ }).click();
  };
  await openSuggestions();
  const shown = page.locator('[data-inspector-scroll]');
  await shown.getByRole('button', { name: 'File issue: Check the release notes' }).press('Enter');
  const submitting = shown.getByRole('button', { name: 'Submitting issue…: Check the release notes' });
  await expect(submitting).toHaveAttribute('aria-busy', 'true');
  await expect(submitting.locator('[data-office-loader]')).toBeVisible();
  await submitting.press('Enter');
  await expect(shown.getByRole('button', { name: /^Decline AGENTS.md suggestion/ })).toBeDisabled();
  release();
  await expect(shown.getByRole('button', { name: 'Queued to file issue…: Check the release notes' })).toBeDisabled();
  expect(writes).toBe(1);
  await page.keyboard.press('Escape');
  await openSuggestions();
  await expect(shown.getByRole('button', { name: 'Queued to file issue…: Check the release notes' })).toBeDisabled();
  const decline = shown.getByRole('button', { name: /^Decline AGENTS.md suggestion/ });
  await expect(decline).toBeDisabled();
  expect((await publish('blocked')).ok()).toBe(true);
  await expect(shown.getByRole('alert')).toContainText('GitHub could not be reached.');
  const file = shown.getByRole('button', { name: 'File issue: Check the release notes' });
  await expect(file).toBeEnabled();
  await expect(decline).toBeEnabled();
  // A new review can arrive in the same browser while the previous receipt is still in memory.
  expect((await publish('blocked', 'file-request', 2)).ok()).toBe(true);
  await expect(shown.getByRole('alert')).toHaveCount(0);
  await expect(file).toBeEnabled();
  await file.press('Enter');
  await expect(shown.getByRole('button', { name: 'Queued to file issue…: Check the release notes' })).toBeDisabled();
  await expect(shown.getByRole('alert')).toHaveCount(0);
  expect(writes).toBe(2);
  expect((await publish('working', 'file-retry', 2)).ok()).toBe(true);
  const working = shown.getByRole('button', { name: 'Filing issue…: Check the release notes' });
  await expect(working).toBeDisabled();
  await expect(shown.getByRole('link', { name: /Issue filed/ })).toHaveCount(0);

  await page.keyboard.press('Escape');
  await openSuggestions();
  await expect(working).toBeDisabled();
  await working.focus();
  expect((await publish('completed', 'file-retry', 2)).ok()).toBe(true);
  const link = shown.getByRole('link', { name: /Issue filed/ });
  await expect(link).toHaveAttribute('href', 'https://github.com/JFusco/brain/issues/999');
  await expect(link).toBeFocused();
  await expect(shown.getByRole('status').filter({ hasText: 'Issue filed.' })).toBeAttached();
});

test('accepting a shared lesson shows progress, a failed attempt, and a verified confirmation', async ({ page, request }) => {
  const snapshot = await (await request.get('/api/office')).json();
  const proposal = { id: 'accept-feedback', projectId: 'cec', rollupId: 'r1', kind: 'process', statement: 'Check the approved examples', detail: '', stages: ['implement'], status: 'proposed', createdAt: at };
  const second = { ...proposal, id: 'accept-other', statement: 'Follow the current checklist' };
  const third = { ...proposal, id: 'accept-later', statement: 'Check the next handoff' };
  const publish = (state: 'pending' | 'accepted' | 'declined') => request.post('/__fixture/snapshot?project=cec', { data: {
    agents: [...snapshot.agents.filter((agent: { id: string }) => agent.id !== 'knowledge'),
      { id: 'knowledge', name: 'Harper', title: 'Knowledge engineer', activity: 'idle', task: 'Ready', ticket: '', sessionId: '', lastSeen: at }],
    knowledge: { enabled: true, consumed: [], pending: [], retrospectives: [], lessons: [] },
    officeKnowledge: state === 'pending'
      ? { proposals: [proposal, second, third], lessons: [] }
      : { proposals: [{ ...proposal, status: 'accepted' }, { ...second, status: state === 'declined' ? 'declined' : 'proposed' }, third],
          lessons: [{ ...lesson(proposal.id, proposal.statement), scope: 'office', tier: 'guidance', revision: 1, paths: [] }] },
  } });
  expect((await publish('pending')).ok()).toBe(true);
  let release!: () => void;
  const holding = new Promise<void>(resolve => { release = resolve; });
  let releaseLast!: () => void;
  const holdingLast = new Promise<void>(resolve => { releaseLast = resolve; });
  let writes = 0;
  await page.route('**/api/commands?project=cec', async route => {
    expect(route.request().postDataJSON().action).toBe('accept-office-lesson');
    if (++writes === 1) {
      await holding;
      await route.fulfill({ status: 409, json: { error: 'The Office could not record this decision. Try again.' } });
    } else {
      if (writes === 3) await holdingLast;
      await route.fulfill({ status: 202, json: { accepted: true } });
    }
  });
  await page.goto('/');
  await page.getByRole('button', { name: /^Visit Harper,/ }).click();
  await page.getByRole('button', { name: /^Lessons/ }).click();
  await page.getByRole('button', { name: /^Shared lessons/ }).click();
  const shown = page.locator('[data-inspector-scroll]');
  const accept = shown.getByRole('button', { name: 'Accept office-wide lesson: Check the approved examples' });
  const acceptOther = shown.getByRole('button', { name: 'Accept office-wide lesson: Follow the current checklist' });
  await accept.click();
  const accepting = shown.getByRole('button', { name: 'Accepting lesson…: Check the approved examples' });
  await expect(accepting.locator('[data-office-loader]')).toBeVisible();
  await expect(accepting).toBeDisabled();
  await expect(acceptOther).toBeDisabled();
  release();
  await expect(shown.getByRole('alert')).toContainText('Try again.');
  await expect(accept).toBeEnabled();
  await expect(acceptOther).toBeEnabled();
  await accept.click();
  await expect(shown.getByRole('button', { name: 'Updating shared lessons…: Check the approved examples' })).toBeDisabled();
  await expect(acceptOther).toBeDisabled();
  await expect(shown.getByText('Shared lesson accepted and available to every project.')).toHaveCount(0);
  expect((await publish('accepted')).ok()).toBe(true);
  await expect(shown.getByText('Shared lesson accepted and available to every project.')).toBeVisible();
  await expect(shown.getByRole('button', { name: 'Retire office-wide lesson: Check the approved examples' })).toBeVisible();
  expect(writes).toBe(2);

  await expect(acceptOther).toBeEnabled();
  await acceptOther.click();
  await expect(shown.getByRole('button', { name: 'Accepting lesson…: Follow the current checklist' })).toBeDisabled();
  await expect(shown.getByText('Shared lesson accepted and available to every project.')).toHaveCount(0);
  expect((await publish('declined')).ok()).toBe(true);
  await expect(shown.getByText('This shared lesson was already declined.')).toBeVisible();
  const acceptLater = shown.getByRole('button', { name: 'Accept office-wide lesson: Check the next handoff' });
  await expect(acceptLater).toBeDisabled();
  releaseLast();
  await expect(acceptLater).toBeEnabled();
  expect(writes).toBe(3);
});
