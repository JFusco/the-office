import {officeTime} from '../../src/contracts/office-time';
import {expect,test} from './fixture-test';
import {evidence,fixtureMode} from './support';

test('IT separates current session access from retained shutdown investigations and preserves their original diagnostics',async({page,request})=>{
 const now=Date.now(),s=await(await request.get('/api/office?project=cec')).json();
 const cases=[145,149,151].map((ticket,index)=>({id:`case-${ticket}`,source:{kind:'worker',id:`worker-${ticket}`,requestId:`request-${ticket}`,ticket:`GH-${ticket}`,failureKind:'surviving-subprocesses',workerIds:[]},status:'blocked',attempts:3,createdAt:new Date(now-2*86400000).toISOString(),updatedAt:new Date(now-86400000-index*60000).toISOString(),nextAt:'',lastError:'',report:{summary:'Saved diagnosis',cause:'unknown',evidence:[],recommendation:'Obtain original records',blocker:'Original helper evidence unavailable',officeFix:{status:'blocked',reason:'Original helper evidence unavailable',owner:'Office and provider maintainers'}}}));
 const followUps=[{id:'session-visibility',owner:'Morgan',detail:'Saved session source diagnostic'},...cases.map(entry=>({id:entry.id,owner:'Morgan',detail:`Original technical diagnostic for ${entry.source.ticket}`}))];
 s.it={projectId:'cec',checkedAt:new Date(now).toISOString(),nextCheckAt:'',status:'needs-attention',followUps,investigations:cases,services:[],recoveries:{},reports:[]};
 await page.clock.install({time:now});
 await page.route('**/api/office*',route=>route.fulfill({json:s}));await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(s)}\n\n`}));
 let checks=0;await page.route('**/api/commands*',route=>{checks++;return route.fulfill({json:{ok:true}});});
 await page.route('**/api/service-health*',route=>route.fulfill({json:{checkedAt:s.it.checkedAt,services:[],context:'Synthetic fixture',it:s.it}}));
 await page.goto('/');await page.getByRole('button',{name:'Service health',exact:true}).click();await page.getByRole('button',{name:/^IT follow-ups/}).click();
 const current=page.getByRole('region',{name:'Ellis IT specialist',exact:true});
 await expect(current.getByText('Active-session check unavailable',{exact:true})).toBeVisible();
 await expect(current.getByText(/Work that needs a complete check reports its own block/)).toBeVisible();
 await expect(current.getByText('3 earlier worker investigations remain unresolved',{exact:true})).toBeVisible();
 await expect(current.getByRole('region',{name:'Unresolved worker investigations'})).toBeVisible();
 await expect(current.getByText('Original technical diagnostic for GH-145',{exact:true})).toBeHidden();
 await current.getByText('View investigation records',{exact:true}).click();
 await expect(current.getByText('GH-145 · shutdown investigation',{exact:true})).toBeVisible();
 await expect(current.getByText(/Investigation updated:/)).toHaveCount(3);
 const updated=officeTime(cases[0].updatedAt);
 await expect(current.getByText(`Investigation updated: ${updated}.`,{exact:false})).toBeVisible();
 await expect(current.getByText(/3 of 3 diagnosis attempts used/)).toHaveCount(3);
 await current.getByText('Original diagnostic',{exact:true}).first().click();
 await expect(current.getByText('Original technical diagnostic for GH-145',{exact:true})).toBeVisible();
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:evidence('it-investigations-clear-mobile.png'),fullPage:true});expect(checks).toBe(0);
 await page.clock.fastForward(165000);await expect(current.getByText('Update overdue',{exact:true})).toBeVisible();
 await expect(current.getByText('Active-session check unavailable',{exact:true})).toHaveCount(0);
 await expect(current.getByRole('region',{name:'Unresolved worker investigations'})).toHaveCount(0);expect(checks).toBe(0);
});

test('current IT diagnostics do not repeat historical findings and expire when refresh fails',async({page,request})=>{
 const now=Date.now(),s=await(await request.get('/api/office?project=cec')).json();
 s.it={projectId:'cec',checkedAt:new Date(now).toISOString(),nextCheckAt:'',status:'monitoring',followUps:[],services:[],recoveries:{},reports:[{id:'old',at:new Date(now-86400000).toISOString(),status:'retrying',summary:'Historical GH-310 follow-up',actions:[],followUps:[{id:'native-delivery:old',owner:'IT',detail:'GH-310 historical waiting record'}],notified:[],fingerprint:''}]};
 await page.clock.install({time:now});
 await page.route('**/api/office*',route=>route.fulfill({json:s}));await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(s)}\n\n`}));
 let calls=0;await page.route('**/api/service-health*',route=>++calls===1?route.fulfill({json:{checkedAt:s.it.checkedAt,services:[],context:'Synthetic fixture',it:s.it}}):route.fulfill({status:503,json:{error:'Synthetic unavailable'}}));
 await page.goto('/');await page.getByRole('button',{name:'Service health',exact:true}).click();await page.getByRole('button',{name:/^IT follow-ups/}).click();
 const current=page.getByRole('region',{name:'Ellis IT specialist',exact:true});await expect(current.getByText('No current IT follow-up.',{exact:true})).toBeVisible();await expect(current.getByText(/GH-310/)).toHaveCount(0);
 await page.getByRole('button',{name:/^Back to /}).click();await page.getByRole('button',{name:/^Report history/}).click();await expect(page.getByText(/GH-310 historical waiting record/)).toBeVisible();
 await page.getByRole('button',{name:/^Back to /}).click();await page.getByRole('button',{name:/^IT follow-ups/}).click();await page.clock.fastForward(165000);await expect(current.getByText('Update overdue',{exact:true})).toBeVisible();await expect(current.getByText(/current status is unverified/)).toBeVisible();await expect(current.getByText('No current IT follow-up.',{exact:true})).toHaveCount(0);await page.getByRole('button',{name:/^Back to /}).click();await page.getByRole('button',{name:/^Report history/}).click();await expect(page.getByText(/GH-310 historical waiting record/)).toBeVisible();
});

test('project switches discard a newer health response from the previous project while the new check waits',async({page,request})=>{
 const now=Date.now(),cec=await(await request.get('/api/office?project=cec')).json(),cms=await(await request.get('/api/office?project=cms-field-vocabulary')).json();
 const it=(projectId:string,followUps:any[]=[])=>({projectId,checkedAt:new Date(now-30000).toISOString(),nextCheckAt:'',status:followUps.length?'retrying':'monitoring',followUps,services:[],recoveries:{},reports:[]});
 cec.it=it('cec',[{id:'source',owner:'IT',detail:'CEC-only diagnostic'}]);cms.it=it('cms-field-vocabulary');
 const choose=(url:string)=>new URL(url).searchParams.get('project')==='cms-field-vocabulary'?cms:cec;
 await page.route('**/api/office*',route=>route.fulfill({json:choose(route.request().url())}));await page.route('**/api/events*',route=>route.fulfill({contentType:'text/event-stream',body:`event: snapshot\ndata: ${JSON.stringify(choose(route.request().url()))}\n\n`}));
 let release!:()=>void;const pending=new Promise<void>(resolve=>{release=resolve;});
 await page.route('**/api/service-health*',async route=>{const s=choose(route.request().url());if(s===cms)await pending;try{await route.fulfill({json:{checkedAt:new Date(now).toISOString(),services:[],context:'Synthetic fixture',it:{...s.it,checkedAt:new Date(now).toISOString()}}});}catch{}});
 await page.goto('/');await page.getByRole('button',{name:'Service health',exact:true}).click();await page.getByRole('button',{name:/^IT follow-ups/}).click();await expect(page.getByText(/CEC-only diagnostic/)).toBeVisible();
 await page.getByLabel('Office project').selectOption('cms-field-vocabulary');await expect(page.getByRole('button',{name:'GitHub operations',exact:true})).toBeVisible();
 if(!await page.getByRole('region',{name:'Ellis IT specialist',exact:true}).isVisible())await page.getByRole('button',{name:'Service health',exact:true}).click();await page.getByRole('button',{name:/^IT follow-ups/}).click();
 const current=page.getByRole('region',{name:'Ellis IT specialist',exact:true});await expect(current.getByText('No current IT follow-up.',{exact:true})).toBeVisible();await expect(page.getByText(/CEC-only diagnostic/)).toHaveCount(0);release();
 await expect(current.getByText('Monitoring',{exact:true})).toBeVisible();
});

test('a blocked Ellis desk opens the matching outbox record', async ({ page, request }) => {
 test.skip(!fixtureMode, 'Uses the synthetic Office snapshot');
 const stamp = new Date().toISOString();
 const detail = 'The original handoff is missing execution evidence.';
 const it = { projectId: 'cec', checkedAt: stamp, reports: [], followUps: [{ id: 'investigation', owner: 'Morgan', detail: 'Original diagnostic' }],
  investigations: [{ id: 'investigation', source: { requestId: 'vendor-review' } }] };
 const outbox = [{ id: 'maintenance:vendor-review', status: 'open', title: 'Verify vendor review', detail, role: 'pm', ticket: '', url: '', createdAt: stamp, updatedAt: stamp }];
 expect((await request.post('/__fixture/snapshot?project=cec', { data: { it, outbox } })).ok()).toBe(true);
 await page.goto('/');
 await page.getByRole('button', { name: 'Visit Ellis, IT specialist', exact: true }).click();
 const reason = page.getByRole('region', { name: 'Why Ellis is blocked' });
 await expect(reason).toContainText(detail);
 await expect(reason).toContainText('Follow-up owner: Morgan');
 await reason.getByRole('button', { name: 'Open outbox item' }).click();
 await expect(page.getByRole('heading', { name: 'Verify vendor review', exact: true, level: 2 })).toBeVisible();
});

test('Ellis gives one short explanation for repeated reports and expands the original evidence on demand', async ({ page, request }) => {
 test.skip(!fixtureMode, 'Uses the synthetic Office snapshot');
 const followUps = Array.from({ length: 12 }, (_, i) => ({
  id: String(i), owner: 'Morgan', detail: 'Worker ' + i + ' reported workspace routing discovery failed. Full investigation notes.'
 }));
 const investigations = followUps.map(({ id }) => ({ id, source: { requestId: 'learning:' + id } }));
 const it = { projectId: 'cec', checkedAt: new Date().toISOString(), reports: [], followUps, investigations };
 expect((await request.post('/__fixture/snapshot?project=cec', { data: { it } })).ok()).toBe(true);
 await page.goto('/');
 await page.getByRole('button', { name: 'Visit Ellis, IT specialist', exact: true }).click();
 const reason = page.getByRole('region', { name: 'Why Ellis is blocked' });
 await expect(reason.getByText('Morgan needs to review 12 follow-ups.')).toBeVisible();
 await expect(reason.getByText(/trouble finding their workspace/)).toBeVisible();
 const detail = reason.getByText(/Worker 11 reported/);
 await expect(detail).toBeHidden();
 await reason.getByText('Follow-up details (12)').press('Enter');
 await expect(detail).toBeVisible();
 await reason.getByText('Follow-up details (12)').click();
 await expect(detail).toBeHidden();
});
