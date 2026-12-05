import {test,expect} from './fixture-test';
import { evidence } from './support';
test('CTO reviews are compact, weekday-only, and expand goal details on demand (UI fixture)', async ({page, request}) => {

 const state=await(await request.get('/api/office?project=brain')).json();
 const summary='Historical technical evidence with exact commit identifiers and detailed acceptance records. '.repeat(30);
 const report={id:'daily-review',date:'2026-11-03',status:'completed',collectedAt:'2026-11-03T22:00:00Z',detail:summary,conflicts:[],facts:{projects:[{projectId:'cec',project:'CEC',goals:[{id:'g',title:'Content gap scan'}]}]},result:{summary,updates:[{projectId:'cec',goalId:'g',status:null,progress:'The comparison is ready for review.',rationale:'Supporting commit evidence is retained here.',blockers:['Need the approved design.']}],unmapped:[]}};
 state.dailyCTO=[report,{...report,id:'earlier',date:'2026-11-02'}];
 state.ctoGoals=[{id:'completed-goal',projectId:'cec',project:'CEC',mapping:'mapped',title:'Delivered Figma integration',detail:'The complete saved scope.',priority:2,status:'done',updatedAt:'2026-11-03T22:00:00Z'}, {id:'videos',projectId:'cec',project:'CEC',mapping:'mapped',title:'Record video tutorials',detail:'Cover the agreed scenarios.',priority:2,status:'planned',updatedAt:'2026-11-03T22:00:00Z'}];
 await page.route('**/api/office*',route=>route.fulfill({json:state}));
 await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(state)}\n\n`}));
 await page.route('**/api/daily-cto?*',route=>route.fulfill({json:{report}}));
 await page.goto('/');await page.getByLabel('Office project').selectOption('brain');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Open project goals/}).click();
 await expect(page.getByRole('heading',{name:'Goals & ideas',exact:true})).toBeVisible();
 await expect(page.getByRole('button').filter({hasText:'Record video tutorials'})).toBeVisible();
 await expect(page.getByRole('button').filter({hasText:'Delivered Figma integration'})).not.toBeVisible();
 await page.getByText('Completed (1)',{exact:true}).click();
 await page.getByRole('button').filter({hasText:'Delivered Figma integration'}).click();
 await expect(page.getByRole('combobox',{name:'State',exact:true})).toHaveValue('done');
 await expect(page.getByRole('textbox',{name:'Why it matters',exact:true})).toHaveValue('The complete saved scope.');
 await page.getByRole('button',{name:'Cancel edit',exact:true}).click();
 await page.getByRole('button',{name:/^Back to /}).click();
 await page.getByText('Completed (1)',{exact:true}).click();
 await page.getByRole('button',{name:/^Daily review/}).click();
 await expect(page.getByText('Avery reviews every project Monday–Friday at 5 PM Eastern. Weekends are off.')).toBeVisible();
 await expect(page.getByText('Project review · Nov 2, 2026',{exact:true})).not.toBeVisible();
 await expect(page.getByText(summary,{exact:true})).toHaveCount(0);
 await expect(page.getByText('Project review · Nov 3, 2026',{exact:true})).toBeVisible();
 await expect(page.getByText('Review finished',{exact:true}).first()).toBeVisible();
 await page.getByRole('button',{name:'Read recap',exact:true}).first().click();
 await expect(page.getByRole('heading',{name:'Content gap scan',exact:true})).toBeVisible();
 await expect(page.getByText('Need the approved design.',{exact:true})).toBeVisible();
 await expect(page.getByText('Supporting commit evidence is retained here.',{exact:true})).not.toBeVisible();
 await page.getByText('Supporting notes',{exact:true}).click();
 await expect(page.getByText('Supporting commit evidence is retained here.',{exact:true})).toBeVisible();
 await page.getByText('Supporting notes',{exact:true}).click();
 await page.screenshot({path:evidence('office-cto-readable-recap.png')});
 await page.getByText('Original detailed assessment',{exact:true}).click();
 await expect(page.getByText(summary,{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Close recap'}).click();
 await page.getByText('Earlier reviews (1)',{exact:true}).click();
 await expect(page.getByText('Project review · Nov 2, 2026',{exact:true})).toBeVisible();
});
test('existing Goals & Ideas shows CEC goals from Brain and routes edits to CEC (UI fixture)',async({page,request})=>{
 const state=await(await request.get('/api/office?project=brain')).json();const goal={id:crypto.randomUUID(),project:'CEC',projectId:'cec',mapping:'mapped',title:'Designer content gap scan',detail:'Compare new frames with the existing experience.',priority:2,status:'planned',updatedAt:new Date().toISOString(),requestId:'fixture'};state.ctoGoals=[goal];state.goals=[];
 await page.route('**/api/office*',r=>r.fulfill({json:state}));await page.route('**/api/events*',r=>r.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(state)}\n\n`}));let saved:any;
 await page.route('**/api/goals?project=cec',async r=>{saved=r.request().postDataJSON();await r.fulfill({status:200,json:goal});});
 await page.goto('/');await page.getByLabel('Office project').selectOption('brain');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Open project goals/}).click();
 await expect(page.getByRole('heading',{name:'Goals & ideas',exact:true})).toBeVisible();await page.getByRole('button').filter({hasText:'Designer content gap scan'}).click();
 await expect(page.getByRole('combobox',{name:'Project',exact:true})).toHaveValue('cec');await expect(page.getByRole('combobox',{name:'Project',exact:true})).toBeDisabled();
 await page.getByRole('textbox',{name:'Why it matters',exact:true}).fill('Updated CEC requirement');await page.getByRole('button',{name:'Save changes',exact:true}).click();expect(saved).toMatchObject({project:'CEC',detail:'Updated CEC requirement'});await expect(page.getByLabel('Office project')).toHaveValue('brain');
});
test('new CTO goals choose configured projects by canonical ID while preserving the current Office view',async({page,request})=>{
 const writes:any[]=[];
 await page.route('**/api/goals*',async route=>{writes.push({url:route.request().url(),body:route.request().postDataJSON()});await route.fulfill({json:{ok:true}});});
 await page.goto('/');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Open project goals/}).click();
 await page.getByRole('button',{name:/^Add a goal or idea/}).click();
 const project=page.getByRole('combobox',{name:'Project',exact:true});await expect(project).toHaveValue('cec');
 await expect(project.locator('option')).toHaveText(['Choose a configured project','CEC','Brain','CMS field vocabulary']);
 await expect(page.getByRole('textbox',{name:'Project',exact:true})).toHaveCount(0);await project.selectOption('brain');
 await page.getByLabel('Goal',{exact:true}).fill('Synthetic Brain goal');await page.getByRole('button',{name:'Save goal',exact:true}).click();await expect(page.locator('[data-inspector-scroll]').getByText('Goal saved.',{exact:true})).toBeVisible();
 expect(writes).toHaveLength(1);expect(new URL(writes[0].url).searchParams.get('project')).toBe('brain');expect(writes[0].body).toMatchObject({project:'Brain',title:'Synthetic Brain goal'});
 await expect(page.getByLabel('Office project')).toHaveValue('cec');await expect(project).toHaveValue('cec');
});
test('ambiguous legacy goals keep their project label and require mapping instead of silently moving',async({page,request})=>{
 const state=await(await request.get('/api/office')).json();
 state.ctoGoals=[{id:crypto.randomUUID(),project:'Old project name',projectId:'cec',mapping:'unmapped',title:'Legacy goal',detail:'Preserve human scope',priority:2,status:'planned',updatedAt:new Date().toISOString(),requestId:'fixture'}];
 await page.route('**/api/office*',route=>route.fulfill({json:state}));await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(state)}\n\n`}));
 await page.goto('/');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Open project goals/}).click();await page.getByRole('button').filter({hasText:'Legacy goal'}).click();
 await expect(page.getByRole('combobox',{name:'Project',exact:true})).toHaveValue('unmapped');await expect(page.getByRole('combobox',{name:'Project',exact:true})).toBeDisabled();await expect(page.getByRole('button',{name:'Save changes',exact:true})).toBeDisabled();
 await expect(page.getByText('Project mapping needs review before this goal can be saved.',{exact:true})).toBeVisible();expect(await(await request.get('/__fixture/writes')).json()).toEqual([]);
});
test('global Avery history is visible across projects and does not claim to wait for delivery desks (UI fixture)',async({page,request})=>{
 const state=await(await request.get('/api/office?project=brain')).json(),id=crypto.randomUUID();state.ctoMessages=[{id,requestId:id,from:'human',to:'cto',ticket:'',actionId:'',body:'Add these CEC goals',status:'queued',createdAt:new Date().toISOString(),sessionId:'',recheck:false,error:'',recipients:[],receipts:[],contextProject:'CEC'}];state.messages=[];
 await page.route('**/api/office*',r=>r.fulfill({json:state}));await page.route('**/api/events*',r=>r.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(state)}\n\n`}));
 await page.goto('/');await page.getByLabel('Office project').selectOption('brain');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Visit Avery,/}).click();await page.getByRole('button',{name:'Conversation',exact:true}).click();await expect(page.getByText('Add these CEC goals',{exact:true})).toBeVisible();await expect(page.getByText('Queued · Avery will read this after the current CTO reply',{exact:true})).toBeVisible();await expect(page.getByText('Queued · waiting for a free desk',{exact:true})).toHaveCount(0);await page.screenshot({path:evidence('office-global-cto.png')});
});

test('historical review has a real short summary, named goals, and a separate current completion (UI fixture)', async ({page,request}) => {

 const state=await(await request.get('/api/office?project=cec')).json();
 const title='Create Figma frames from Conductor';
 const summary=`- ${title}: hosted creation worked, but recovery acceptance was missing.\n- No goal completed in this review.`;
 const report={id:'rewritten',date:'2026-11-01',status:'completed',collectedAt:'2026-11-01T22:00:00Z',detail:'Original technical narrative.',conflicts:[],facts:{projects:[{projectId:'cec',project:'CEC',goals:[{id:'frame',title,status:'active'}]}]},briefing:{summary,goals:[{projectId:'cec',goalId:'frame',progress:'Hosted frame creation worked.',blockers:['Next: verify recovery preserves edits.']}]},result:{summary:'Original technical narrative.',updates:[{projectId:'cec',goalId:'frame',status:'active',progress:'Original detailed goal evidence.',rationale:'Retained acceptance proof.',blockers:[]}],unmapped:[]}};
 state.dailyCTO=[{...report,detail:summary}];
 state.ctoGoals=[{id:'frame',projectId:'cec',project:'CEC',mapping:'mapped',title,detail:'Accepted in production.',status:'done',priority:2,requestId:'human',updatedAt:'2026-11-04T18:00:00Z'}];
 await page.route('**/api/office*',route=>route.fulfill({json:state}));
 await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(state)}\n\n`}));
 await page.route('**/api/daily-cto?*',route=>route.fulfill({json:{report}}));
 await page.goto('/');await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();await page.getByRole('button',{name:/^Open project goals/}).click();
 await page.getByRole('button',{name:/^Daily review/}).click();
 await expect(page.getByText('Project review · Nov 1, 2026',{exact:true})).toBeVisible();
 await expect(page.getByText('Review finished',{exact:true})).toBeVisible();
 await expect(page.getByText(`${title}: hosted creation worked, but recovery acceptance was missing.`,{exact:true})).toBeVisible();
 await expect(page.getByText('No goal completed in this review.',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Read recap',exact:true}).click();
 await expect(page.getByRole('heading',{name:title,exact:true})).toBeVisible();
 await expect(page.getByText('Now: Goal complete · Accepted by Joe',{exact:true})).toBeVisible();
 await expect(page.getByText('Next: verify recovery preserves edits.',{exact:true})).toBeVisible();
 await expect(page.getByText('Original detailed goal evidence.',{exact:true})).not.toBeVisible();
 await page.screenshot({path:evidence('office-cto-rewritten-summary.png')});
});

test('completing an open goal preserves the priority row until focus leaves it', async ({page,request}) => {
 const goal = {id:'goal-back',project:'CEC',projectId:'cec',mapping:'mapped',title:'Ship the fixture goal',detail:'Fixture work.',priority:1,status:'active',updatedAt:'2026-11-03T22:00:00Z'};
 const publish = async () => expect((await request.post('/__fixture/snapshot',{data:{ctoGoals:[goal]}})).ok()).toBe(true);
 await publish();
 await page.goto('/');
 await page.getByRole('button',{name:/^Go to Floor 2, CTO Office/}).click();
 await page.getByRole('button',{name:/^Open project goals/}).click();
 const active = page.locator('[data-inspector-scroll]');
 const row = active.getByRole('button',{name:/Ship the fixture goal/});
 const original = await row.elementHandle();
 await row.click();
 await expect(active.getByLabel('State')).toHaveValue('active');
 goal.status = 'done';
 await publish();
 await expect(page.locator('[data-drawer-page="root"]').getByText('Completed (1)',{exact:true})).toHaveCount(1);
 await page.getByRole('button',{name:/^Back to /}).click();
 await expect(row).toBeFocused();
 expect(await original!.evaluate(el => el === document.activeElement)).toBe(true);
 await expect(active.getByRole('heading',{name:'Project priorities 0',exact:true})).toBeVisible();
 await page.keyboard.press('Tab');
 await expect(row).toHaveCount(0);
 await active.getByText('Completed (1)',{exact:true}).click();
 await expect(row).toBeVisible();
});


test('the CTO room opens Avery’s profile and the conversation returns to it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Go to Floor 2, CTO Office/ }).click();
  await page.getByRole('button', { name: 'CTO OFFICE Technology & direction', exact: true }).click();
  const drawer = page.locator('[data-inspector]');
  const active = drawer.locator('[data-inspector-scroll]');
  await expect(active.getByRole('heading', { name: 'Avery', exact: true })).toBeVisible();
  const conversation = active.getByRole('button', { name: 'Conversation', exact: true });
  await conversation.click();
  await expect(active.getByRole('textbox', { name: 'Message Avery', exact: true })).toBeVisible();
  await drawer.getByRole('button', { name: 'Back to Avery', exact: true }).click();
  await expect(conversation).toBeFocused();
  await page.locator('canvas').click({ position: { x: 40, y: 400 } });
  await expect(drawer).toHaveCount(0);
});
