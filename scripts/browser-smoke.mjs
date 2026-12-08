import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
const browser=await chromium.launch({headless:true});
const url=pathToFileURL(resolve('index.html')).href;
mkdirSync('qa-screenshots',{recursive:true});
let assertions=0;
function check(x,msg){assert.ok(x,msg);assertions++;}
try{
 for(const [name,viewport,language] of [['desktop',{width:1440,height:900},'en'],['mobile',{width:390,height:844},'en'],['rtl',{width:1024,height:768},'ar']]){
  const page=await browser.newPage({viewport,reducedMotion:'no-preference'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://fonts.googleapis.com/**',r=>r.abort());
  await page.goto(url);
  await page.evaluate(({language})=>{localStorage.setItem('lsb-lang',language);localStorage.setItem('lsb-theme','dark')},{language});
  await page.reload();
  await page.locator('#stat-companies').waitFor({state:'visible'});
  check(await page.locator('#stat-companies').textContent()==='928','company count');
  check(await page.locator('#stat-sectors').textContent()==='14','sector count');
  check(await page.locator('html').getAttribute('data-theme')==='dark','dark theme');
  check(await page.locator('html').getAttribute('lang')===language,'language');
  check(await page.locator('#runtime-error').isHidden(),'no initialization error');
  check(await page.locator('.builder').isVisible(),'builder visible');
  check(await page.locator('.how .steps li').count()===5,'five guide steps');
  check(await page.locator('.how-note').isVisible(),'batch explanation visible');
  check(await page.locator('.builder').evaluate(e=>getComputedStyle(e).opacity)==='1','visible opacity');
  check(await page.locator('.batch-open').first().getAttribute('href').then(x=>x?.startsWith('https://www.linkedin.com/search/results/people/')),'direct LinkedIn URL');
  check(await page.locator('.batch-open').first().getAttribute('target')==='_blank','opens new tab');
  check(await page.locator('.batch-copy').count()===await page.locator('.batch-open').count(),'paired buttons');
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
  await page.screenshot({path:'qa-screenshots/'+name+'-dark.png',fullPage:true});
  if(name==='desktop'){
   const card=page.locator('.stat').first();
   const before=await card.evaluate(e=>e.getBoundingClientRect().y);
   await card.hover();await page.waitForTimeout(330);
   const after=await card.evaluate(e=>e.getBoundingClientRect().y);
   check(before-after>=7,'floating 8px hover');
   await page.mouse.move(2,2);await page.waitForTimeout(330);
   check(Math.abs(await card.evaluate(e=>e.getBoundingClientRect().y)-before)<1,'hover returns');
  }
  await page.locator('#theme').click();
  check(await page.locator('html').getAttribute('data-theme')==='light','theme switch');
  check(await page.locator('.builder').isVisible(),'light builder visible');
  await page.screenshot({path:'qa-screenshots/'+name+'-light.png',fullPage:true});
  if(name==='desktop'){const card=page.locator('.stat').first();const y=await card.evaluate(e=>e.getBoundingClientRect().y);await card.hover();await page.waitForTimeout(330);check(y-await card.evaluate(e=>e.getBoundingClientRect().y)>=7,'light mode float');await page.mouse.move(2,2);}
  await page.locator('#picker-sector .select-trigger').click();
  check(await page.locator('#picker-sector .select-trigger').getAttribute('aria-expanded')==='true','dropdown open');
  await page.locator('#picker-sector .drop-option').filter({hasText:language==='ar'?'المقاولات الكهروميكانيكية':'MEP Contractors'}).first().click();
  check((await page.locator('#count').textContent()).includes('140'),'MEP count');
  check(await page.locator('.batch-open').first().getAttribute('href').then(x=>x?.includes('currentCompany=')),'native exact link');
  check(await page.locator('#search-batches').isVisible(),'visible batch list');
  check(await page.locator('#batch-list a').count()===26,'MEP batch count');
  check(await page.locator('.footer-row').count()===0,'no footer');
  check(await page.locator('#stat-visits').isVisible(),'visits card');
  check(await page.locator('#visits-image').isHidden(),'no external counter on local QA');
  check(await page.locator('.batch-copy').count()===await page.locator('.batch-open').count(),'all rows paired');
  check(errors.length===0,'no page errors: '+errors.join(';'));
  await page.close();
 }
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'});
 await page.goto(url);
 check(await page.locator('.builder').isVisible(),'reduced motion visible');
 check(await page.locator('.stat').first().evaluate(e=>getComputedStyle(e).transform)==='none','reduced motion stable');
 await page.locator('#picker-sector .select-trigger').click();
 check(await page.locator('#picker-sector .select-trigger .chev').evaluate(e=>getComputedStyle(e).transform)!=='none','open arrow orientation preserved');
 await page.close();
 console.log(assertions+' real Chromium browser checks passed');
}finally{await browser.close();}
