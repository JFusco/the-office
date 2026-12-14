import { test,expect } from './fixture-test';
import { fixtureMode } from './support';

test.skip(!fixtureMode,'Uses a scripted discussion in the isolated Office');
test('a desk opens a scoped employee and an investigation in Brain',async({page})=>{
    await page.goto('/');
    await page.getByRole('button',{name:/Visit Riley/}).click();
    await page.getByRole('button',{name:/Professional profile/}).click();
    const profile=page.getByRole('region',{name:'Professional profile'});
    await expect(profile.getByText(/Check where keyboard focus returns/)).toBeVisible();
    await profile.getByRole('button',{name:'Explore in Brain',exact:true}).click();
    await expect(page.getByRole('region',{name:'Selected node'})).toContainText('Riley');
});
test('a phone can read each voice, expand the evidence and follow a meeting into Brain',async({page})=>{
    await page.setViewportSize({width:390,height:844});
    await page.goto('/');
    await page.locator('[data-scene-label="meeting"]').click();
    await page.getByRole('button',{name:/Where should focus return/}).click();
    const panel=page.getByRole('region',{name:'Employee discussions'});
    await expect(panel.getByRole('listitem')).toHaveCount(3);
    await panel.getByText(/Sources ·/).first().click();
    await expect(panel.getByText(/Fixture · keyboard walkthrough/)).toBeVisible();
    expect(await panel.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBe(true);
    await panel.getByRole('button',{name:'Explore in Brain'}).click();
    await expect(page.getByRole('region',{name:'Selected node'})).toContainText('Where should focus return');
});
test('selecting a person keeps the same graph mounted and shows the saved record',async({page})=>{
    await page.goto('/');
    await page.locator('header').getByRole('button',{name:'Brain',exact:true}).click();
    await page.getByRole('navigation',{name:'Brain views'}).getByRole('button',{name:'Brain',exact:true}).click();
    const frame=await page.locator('[data-brain-map-frame]').elementHandle();
    await page.getByRole('navigation',{name:'Explore employees'}).getByText('Riley').click();
    await expect(page.getByRole('region',{name:'Selected node'})).toContainText('Riley');
    await expect(page.getByText('Loading connections…')).toHaveCount(0);
    expect(await frame?.evaluate(e=>e.isConnected)).toBe(true);
});

test('the Outbox closes a deferred delivery and accepts into Harper without publishing',async({page,request})=>{
    await request.post('/__fixture/employee');
    await request.post('/__fixture/snapshot?project=brain',{data:{outbox:[],featureQuestions:[]}});
    await page.goto('/');
    await page.locator('header select').selectOption('brain');
    await expect(page.getByText('Brain · FLOORS',{exact:true})).toBeVisible();
    await page.getByRole('button',{name:/Open your outbox, 2 needs you/}).click();
    const panel=page.getByRole('region',{name:'Employee discussions'});
    await expect(panel.getByText('Decisions for you')).toBeVisible();
    await expect(page.getByText('Nothing needs you right now.')).toHaveCount(0);
    await panel.getByRole('button',{name:/Should this deferred delivery/}).click();
    await panel.getByRole('textbox').fill('Close the deferred delivery.');
    await panel.getByRole('button',{name:'Decline',exact:true}).click();
    await panel.getByRole('button',{name:/Where should focus return/}).click();
    await panel.getByRole('button',{name:'Accept and send to Harper'}).click();
    await expect(page.getByText('Nothing needs you right now.')).toBeVisible();
    const saved=await (await request.get('/api/knowledge/team?project=brain')).json();
    expect(saved.suggestions.focus).toMatchObject({filed:false,exact:true});
    expect(saved.team.inquiries[0]).toMatchObject({state:'accepted',harperId:saved.suggestions.focus.id});
    expect(saved.team.inquiries[1].state).toBe('declined');
    expect(await (await request.get('/__fixture/writes')).json()).toEqual([]);
});

test('project trial, history and Office limits are separate and usable at phone width', async({ page, request }) => {
    await page.goto('/');
    await page.locator('header select').selectOption('brain');
    await expect(page.getByText('Brain · FLOORS',{exact:true})).toBeVisible();
    await page.getByRole('button',{name:'Office settings'}).click();
    await page.getByRole('button',{name:/Project settings/}).click();
    await page.getByRole('button',{name:/Employee initiative/}).click();

    const mode=page.getByRole('combobox',{name:'Project mode'});
    const trial=page.getByRole('region',{name:'Delivery trial'});
    const office=page.getByRole('region',{name:'Office-wide activity'});
    await mode.selectOption('propose');
    await expect(trial.getByText('In progress',{exact:true})).toBeVisible();
    await expect(mode.locator('option[value=limited]')).toBeDisabled();
    await expect(trial.getByRole('progressbar',{name:'Days in trial'})).toHaveAttribute('max','14');
    await expect(trial.getByRole('progressbar',{name:'Proposals assessed'})).toHaveAttribute('max','3');
    const requirements=trial.locator('summary');
    const reasons=(await (await request.get('/api/knowledge/team?project=brain')).json()).trial.reasons;
    await expect(trial.getByRole('listitem')).toHaveCount(0);
    await requirements.click();
    await expect(trial.getByRole('listitem')).toHaveText(reasons);
    for(const width of [390,320]) {
        await page.setViewportSize({width,height:844});
        for(const region of [trial,office])
            await expect.poll(()=>region.evaluate(el=>el.scrollWidth<=el.clientWidth && el.getBoundingClientRect().right<=innerWidth)).toBe(true);
    }
    await requirements.click();
    const history=page.getByRole('region',{name:'Experience'});
    await history.getByRole('button',{name:'Preview verified history'}).click();
    await expect(history.getByText(/passed steps without/)).toBeVisible();
    await history.getByRole('button',{name:/Import and keep current|Refresh experience/}).click();
    await expect(history.getByRole('button',{name:'Refresh experience'})).toBeVisible();
    await history.getByRole('button',{name:'Hide preview'}).click();
    await office.getByRole('button',{name:'Pause employee initiative'}).click();
    await expect(office.getByRole('button',{name:'Resume employee initiative'})).toBeVisible();
    const limit=office.getByRole('spinbutton',{name:'Meetings daily limit'});
    await limit.fill('1');
    await office.getByRole('button',{name:'Save daily limits'}).click();
    await expect.poll(async()=> (await (await request.get('/api/knowledge/team?project=brain')).json()).control)
        .toMatchObject({paused:true,limits:{meetings:1}});
    await office.getByRole('button',{name:'Resume employee initiative'}).click();
    await expect(office.getByRole('button',{name:'Pause employee initiative'})).toBeVisible();
    await expect(mode).toHaveValue('propose');
});
