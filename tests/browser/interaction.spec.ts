import { expect, test, type APIRequestContext, type Locator, type Page } from './fixture-test';
import { evidence, setPreferences } from './support';
const full=async(page:Page,request:APIRequestContext)=>{await page.emulateMedia({reducedMotion:'no-preference'});await setPreferences(request,{reducedMotion:false,quality:'low'});await page.addInitScript(()=>{localStorage.setItem('office.floor','delivery');});};
const ready=async(page:Page)=>{await page.goto('/');await expect(page.locator('canvas')).toBeVisible();await expect(page.getByRole('button',{name:/^PM mailbox,/})).toBeVisible({timeout:30000});};
const look=(l:Locator)=>l.evaluate(el=>{const s=getComputedStyle(el);return {property:s.transitionProperty,duration:s.transitionDuration,paint:[s.backgroundColor,s.color,s.borderColor,s.outlineColor,s.textDecorationColor,s.filter].join('|')};});
// Every enabled control in view: links, buttons, form fields, summaries and scene labels.
const CONTROLS='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary';

test('visible controls use scoped 150ms transitions and drawer rows respond instantly',async({page,request})=>{
  await full(page,request);await ready(page);
  const check=async(label:string)=>{
    const bad=await page.evaluate(selector => [...document.querySelectorAll<HTMLElement>(selector)]
      .filter(el => el.checkVisibility({visibilityProperty:true}))
      .map(el => {
        const style = getComputedStyle(el);
        return { name: el.getAttribute('aria-label') || el.textContent?.trim().slice(0, 40) || el.tagName,
          property: style.transitionProperty, duration: style.transitionDuration, instant: el.hasAttribute('data-drawer-row') };
      })
      .filter(control => control.instant ? control.duration !== '0s' : ['all', 'none'].includes(control.property) ||
        !control.duration.split(',').some(duration => duration.trim() === '0.15s')), CONTROLS);
    expect(bad,label).toEqual([]);
  };
  await check('overview');
  for(const button of ['Open PM mailbox','Open your outbox','Chat with Morgan','Azure operations']){await page.getByRole('button',{name:new RegExp(`^${button}`)}).click();await expect(page.getByRole('complementary')).toBeVisible();await check(button);await page.keyboard.press('Escape');}
  await page.getByRole('button',{name:'Office settings'}).click();await expect(page.getByRole('complementary',{name:'Settings'})).toBeVisible();await check('settings');
});
test('representative controls visibly change on hover and show a keyboard focus ring',async({page,request})=>{
  await full(page,request);await ready(page);
  await page.getByRole('button',{name:/^Open PM mailbox,/}).click();
  const drawer=page.getByRole('complementary',{name:'PM mailbox'});
  await page.getByRole('button',{name:/^Project board/}).click();const targets:[string,Locator][]=[['icon button',page.getByRole('button',{name:'Office help'})],['dock button',page.getByRole('button',{name:/^Open your outbox,/})],['scene label',page.getByRole('button',{name:'DEVELOPMENT Implementation'})],
    ['project select',page.getByLabel('Office project')],['link',page.getByRole('link',{name:'Open board: CEC Jira board'})],['summary',drawer.getByText('To Do · 1',{exact:true})]];
  const hovers=async(targets:[string,Locator][])=>{for(const [name,target] of targets){
    await target.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
    let previous:string|undefined;
    await expect.poll(async()=>{const paint=(await look(target)).paint;const stable=paint===previous;previous=paint;return stable;},{timeout:3000,intervals:[100,100,100]}).toBe(true);
    const before=await look(target);
    expect(before.duration,name).toContain('0.15s');
    await target.hover();await expect.poll(async()=>(await look(target)).paint,{message:`${name} hover`,timeout:3000}).not.toBe(before.paint);
  }};
  await hovers(targets);
  // Project form controls now live in the Settings drawer.
  await page.getByRole('button',{name:'Office settings'}).click();const settings=page.getByRole('complementary',{name:'Settings'});await expect(settings).toBeVisible();
  await page.getByRole('button',{name:/^.*Project settings/}).click();await page.getByRole('button',{name:'Automatic triage',exact:true}).click();await hovers([['secondary button',settings.getByRole('button',{name:'Save triage settings'})],['assignee select',settings.getByRole('combobox',{name:'Assignee'})]]);
  await page.keyboard.press('Escape');await page.mouse.move(0,0);
  await page.getByRole('button',{name:'Office help'}).focus();await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab');
  const ring=await page.evaluate(()=>{const s=getComputedStyle(document.activeElement!);return {style:s.outlineStyle,width:s.outlineWidth,visible:document.activeElement!.matches(':focus-visible')};});
  expect(ring).toEqual({style:'solid',width:'3px',visible:true});
});
test('system and Office reduced motion both remove transitions',async({page,request})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await setPreferences(request,{reducedMotion:false});await ready(page);
  expect((await look(page.getByRole('button',{name:'Office help'}))).property).toBe('none');
  await page.emulateMedia({reducedMotion:'no-preference'});await setPreferences(request,{reducedMotion:true});await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-motion','reduced');
  expect((await look(page.getByRole('button',{name:'Office help'}))).property).toBe('none');
  await page.getByRole('button',{name:'Office settings'}).click();await page.getByRole('button',{name:/^Office preferences/}).click();await page.getByLabel('Reduced motion').uncheck();
  await expect(page.locator('html')).toHaveAttribute('data-motion','full');expect((await look(page.getByRole('button',{name:'Office help'}))).property).not.toBe('none');
});
test('settings is non-modal and Escape restores focus to the drawer opener',async({page})=>{
  await ready(page);
  const gear=page.getByRole('button',{name:'Office settings'}),drawer=page.getByRole('complementary',{name:'Settings'}),close=page.getByRole('button',{name:'Close details'});
  await gear.click();await expect(drawer).toBeVisible();await expect(drawer).not.toHaveAttribute('aria-modal');await expect(gear).toHaveAttribute('aria-expanded','true');await expect(close).toBeFocused();
  await page.keyboard.press('Escape');await expect(drawer).toHaveCount(0);await expect(gear).toHaveAttribute('aria-expanded','false');await expect(gear).toBeFocused();
  await gear.click();await expect(drawer).toBeVisible();await close.click();await expect(drawer).toHaveCount(0);await expect(gear).toBeFocused();
  await page.getByRole('button',{name:/^Open PM mailbox,/}).click();await page.getByRole('complementary',{name:'PM mailbox'}).getByRole('button',{name:'Project settings'}).click();
  const project=page.getByRole('complementary',{name:'Project settings'});
  await expect(project.getByRole('button',{name:'Back to PM mailbox'})).toBeVisible();
  await page.keyboard.press('Escape');await expect(project).toHaveCount(0);await expect(page.getByRole('button',{name:/^Open PM mailbox,/})).toBeFocused();
  await expect(page.locator('[aria-modal]')).toHaveCount(0);
});
test('help is a named non-modal panel that takes and returns focus',async({page})=>{
  await ready(page);
  for(const [trigger,title,close] of [['Office help','Office controls','Close help']] as const){
    await page.getByRole('button',{name:trigger}).click();const panel=page.getByRole('dialog',{name:title});
    await expect(panel).toBeVisible();await expect(panel).not.toHaveAttribute('aria-modal');await expect(page.getByRole('button',{name:trigger})).toHaveAttribute('aria-expanded','true');
    await expect(page.getByRole('button',{name:close})).toBeFocused();
    await page.keyboard.press('Escape');await expect(panel).toHaveCount(0);await expect(page.getByRole('button',{name:trigger})).toBeFocused();
    await page.getByRole('button',{name:trigger}).click();await page.getByRole('button',{name:close}).click();await expect(page.getByRole('button',{name:trigger})).toBeFocused();
  }
  await expect(page.locator('[aria-modal]')).toHaveCount(0);
});
test('semantic landmarks, headings, buttons and decorative icons',async({page})=>{
  await ready(page);
  await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
  for(const role of ['banner','main','contentinfo'] as const)await expect(page.getByRole(role)).toHaveCount(1);
  await expect(page.getByRole('navigation',{name:'Office floors'})).toBeVisible();await expect(page.getByRole('region',{name:'Interactive isometric office'})).toBeVisible();
  await expect(page.getByRole('button',{name:'The office, CTO / Delivery: return to office overview'})).toBeVisible();await expect(page.locator('a[href="#"]')).toHaveCount(0);
  expect(await page.locator('svg:not([aria-hidden="true"])').count()).toBe(0);
  expect(await page.locator('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])').count()).toBe(0);
  // Canvas actions have keyboard-reachable HTML equivalents.
  for(const name of [/^PM mailbox,/,/^Your outbox,/,'Review table and team handoffs','DEVELOPMENT Implementation','QA Browser testing','Azure operations',/^Morgan, idle, Project manager/])await expect(page.getByRole('button',{name}).first()).toBeVisible();
  await page.getByRole('button',{name:'Visit Morgan, PM',exact:true}).focus();await page.keyboard.press('Enter');
  await expect(page.getByRole('complementary',{name:'Project manager'})).toBeVisible();await expect(page.getByRole('button',{name:'Close details'})).toBeFocused();
  await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Visit Morgan, PM',exact:true})).toBeFocused();
});
test('hidden floor and travelling scene controls are not focusable',async({page,request})=>{
  await full(page,request);await ready(page);
  const reachable=()=>page.evaluate(()=>[...document.querySelectorAll<HTMLElement>('[data-scene-label]')].filter(el=>{el.focus();return document.activeElement===el;}).map(el=>el.textContent));
  const delivery=await reachable();expect(delivery.some(t=>t?.includes('CTO OFFICE'))).toBe(false);expect(delivery.some(t=>t?.includes('DEVELOPMENT'))).toBe(true);
  // Sample focusability in the same frame the doors report the brief `closed` phase.
  const closed=await page.evaluate(async()=>{
    const doors=document.querySelector<HTMLElement>('[data-elevator-doors]')!;[...document.querySelectorAll<HTMLButtonElement>('nav[aria-label="Office floors"] button')][0].click();
    const until=performance.now()+8000;while(doors.dataset.phase!=='closed'&&performance.now()<until)await new Promise(requestAnimationFrame);
    return {phase:doors.dataset.phase,reachable:[...document.querySelectorAll<HTMLElement>('[data-scene-label]')].filter(el=>{el.focus();return document.activeElement===el;}).length};
  });
  expect(closed).toEqual({phase:'closed',reachable:0});
  await expect(page.locator('[data-elevator-doors]')).toHaveAttribute('data-phase','idle',{timeout:10000});
  const cto=await reachable();expect(cto.some(t=>t?.includes('CTO OFFICE'))).toBe(true);expect(cto.some(t=>t?.includes('DEVELOPMENT'))).toBe(false);
});
test('reflows at 320px and 200% zoom without horizontal scrolling',async({page})=>{
  for(const viewport of [{width:320,height:640},{width:720,height:500}]){
    await page.setViewportSize(viewport);await ready(page);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    // Every header control stays fully on screen; the dock scrolls rather than clipping its controls.
    expect(await page.locator('header').locator('a,button,select').evaluateAll(els=>els.filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.left<0||r.right>innerWidth);}).map(el=>el.getAttribute('aria-label')))).toEqual([]);
    expect(await page.locator('footer').evaluate(el=>el.scrollWidth<=el.clientWidth||getComputedStyle(el).overflowX==='auto')).toBe(true);
    expect(await page.locator('header').evaluate(header=>{const boxes=[...header.querySelectorAll('a,button,select')].map(el=>({label:el.getAttribute('aria-label')||el.textContent,box:el.getBoundingClientRect()})).filter(({box:r})=>r.width>0&&r.height>0);return boxes.flatMap(({label,box:r},i)=>boxes.slice(i+1).filter(({box:other})=>Math.min(r.right,other.right)-Math.max(r.left,other.left)>0.5&&Math.min(r.bottom,other.bottom)-Math.max(r.top,other.top)>0.5).map(other=>({first:label,second:other.label,firstBox:r.toJSON(),secondBox:other.box.toJSON()})));})).toEqual([]);
    await page.getByRole('button',{name:/^Pause office|^Resume office/}).scrollIntoViewIfNeeded();await expect(page.getByRole('button',{name:/^Pause office|^Resume office/})).toBeInViewport();
    await page.getByRole('button',{name:/^Open PM mailbox,/}).click();await expect(page.getByRole('button',{name:'Close details'})).toBeInViewport();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:evidence(`reflow-${viewport.width}.png`)});
  }
});
test('forced colors restore system select chrome and keep focus visible',async({page})=>{
  await page.emulateMedia({forcedColors:'active'});await ready(page);
  const select=page.getByLabel('Office project');await expect(select).toHaveCSS('appearance','auto');
  await expect(select.locator('xpath=following-sibling::*[local-name()="svg"]')).toBeHidden();
  await page.getByRole('button',{name:'Office help'}).focus();await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab');
  expect(await page.evaluate(()=>getComputedStyle(document.activeElement!).outlineStyle)).toBe('solid');
  await page.screenshot({path:evidence('forced-colors.png')});
});
