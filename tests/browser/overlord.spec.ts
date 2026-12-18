import { test, expect, type Page } from './fixture-test';
import { entriesSettled, evidence, fixtureMode } from './support';
import type { OverlordCase } from '../../src/contracts/overlord-cases';

const at = '2026-12-18T16:31:00.000Z';
const item: OverlordCase = {
    project:'brain', projectName:'Brain', kind:'delivery', id:'a'.repeat(64), workId:'job', revision:'b'.repeat(64),
    outboxIds:['ticket-job:job'], key:'GH-12', stage:'review', at, nextAt:null, state:'active', owner:'Overlord',
    action:'Checking the PR description', finding:'The latest merge changed which sources are shared.',
    next:'Verify the rollback steps against the latest commit.', retrospective:'', lessons:[],
    events:[{at, actor:'Overlord', action:'Checked the published commit', detail:'The PR still describes the previous result.', receipt:'proof-1'}],
};
const complete: OverlordCase = {...item, id:'c'.repeat(64), key:'GH-10', workId:'other', outboxIds:[], state:'verified',
    action:'Completion verified', next:'Original owner verified completion.', retrospective:'The review confirmed the corrected description.',
    lessons:[{id:'lesson', statement:'Preserve sources still used by other profiles.', check:'Review the remaining references.', status:'active', delivered:true, application:'confirmed'}]};

async function shot(page: Page, name:string) {
    await entriesSettled(page);
    await page.screenshot({path:evidence('overlord-'+name+'.png')});
}
test.skip(!fixtureMode, 'Synthetic cases only');

test('Overlord follows a case, rejects stale controls, and links the verified retrospective without changing projects', async ({page}) => {
    let current = item;
    const changes: unknown[] = [];
    await page.route('**/api/overlord/cases', async route => {
        if (route.request().method() === 'POST') {
            const change = route.request().postDataJSON();
            changes.push(change);
            if (changes.length === 2) return route.fulfill({status:409,json:{error:'stale'}});
            current = {...item, state:change.paused ? 'paused' : 'active', revision:'e'.repeat(64)};
        }
        await route.fulfill({json:{cases:[current, {...item, id:'d'.repeat(64), workId:'other-project', project:'other',
            projectName:'Other project',state:'waiting',action:'Waiting for a dependency',next:'Check again after the next release.'},complete]}});
    });
    await page.goto('/');
    const trigger = page.getByRole('button',{name:'Overlord · 1 in progress'});
    const picker = page.getByLabel('Office project');
    await trigger.focus();
    await trigger.press('Enter');
    const selected = await picker.inputValue();
    const drawer = page.locator('[data-inspector-scroll]');
    const row = drawer.getByRole('button',{name:/Brain · GH-12/});
    await expect(row).toBeVisible();
    await shot(page,'overview');
    await row.press('Enter');
    await expect(drawer).toContainText(item.finding);
    await shot(page,'details');
    await drawer.getByText('View evidence').click();
    await expect(drawer).toContainText('proof-1');
    await drawer.getByRole('button',{name:'Pause takeover'}).click();
    await drawer.getByRole('button',{name:'Resume takeover'}).click();
    await expect(drawer.getByRole('alert')).toContainText('case changed');
    expect(changes).toEqual([{project:item.project,id:item.id,revision:item.revision,paused:true},
        {project:item.project,id:item.id,revision:'e'.repeat(64),paused:false}]);
    await page.getByRole('button',{name:'Back to Overlord'}).click();
    await drawer.getByRole('button',{name:'Lessons',exact:true}).click();
    await drawer.getByRole('button',{name:/Brain · GH-10/}).click();
    await drawer.getByRole('button',{name:'View in Office Brain'}).click();
    await expect(page.getByRole('heading',{name:'Retrospectives'})).toBeVisible();
    await expect(page.locator('[data-office-brain]')).toContainText(complete.lessons[0].statement);
    await expect(page.locator('[data-office-brain]')).toContainText('Later use verified');
    await shot(page,'retrospective');
    await page.getByRole('button',{name:'View original case'}).click();
    await expect(drawer).toContainText('Brain · GH-10');
    await expect(picker).toHaveValue(selected);
});

test('a narrow screen can open the same case from the original PM and outbox records', async ({page,request}) => {
    await page.setViewportSize({width:390,height:844});
    const state = await(await request.get('/api/office?project=brain')).json();
    state.teamQueue = [{project:item.project,projectName:item.projectName,job:{id:item.workId,key:item.key,status:'blocked',
        stage:'lead-pr',requestedAt:at,detail:'Description needs review',pr:32}}];
    state.outbox = [{id:item.outboxIds[0],status:'open',ticket:item.key,title:'Check the description',detail:'Check the shared sources.',role:'pm',url:''}];
    await page.route('**/api/overlord/cases',r => r.fulfill({json:{cases:[item]}}));
    expect((await request.post('/__fixture/snapshot?project=brain',{data:{teamQueue:state.teamQueue,outbox:state.outbox}})).ok()).toBe(true);
    await page.goto('/');
    await page.getByLabel('Office project').selectOption('brain');
    const drawer = page.locator('[data-inspector-scroll]');
    await expect(page.getByRole('button',{name:'Overlord · 1 in progress'})).toBeInViewport();
    await page.getByRole('button',{name:/^PM queue /}).click();
    await expect(drawer.getByRole('button',{name:/Overlord is taking over/})).toBeVisible();
    await shot(page,'queue');
    await drawer.getByRole('button',{name:/Overlord is taking over/}).click();
    await expect(drawer).toContainText(item.finding);
    expect(await drawer.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await shot(page,'narrow');
    await page.getByRole('button',{name:'Close details'}).click();
    await page.getByRole('button',{name:/Open your outbox/}).click();
    await drawer.getByRole('button',{name:'With Overlord 1'}).click();
    await shot(page,'outbox');
    await drawer.getByRole('button',{name:/Overlord is taking over/}).click();
    await expect(drawer).toContainText(item.finding);
});
