const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const base=process.env.BASE_URL||'http://127.0.0.1:8788/';const root=path.join(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();const errors=[],checks=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 const ready=()=>page.evaluate(()=>URA_READY);
 const shot=(file,fullPage=true)=>page.screenshot({path:path.join(root,'exports',file),fullPage,animations:'disabled'});
 const card=i=>page.locator(`.question-card[data-index="${i}"]`);
 const waitCards=n=>page.waitForFunction(n=>document.querySelectorAll('.question-card').length===n,n);
 const waitView=name=>page.waitForFunction(name=>document.body.dataset.view===name,name);
 try{
  await page.goto(base);await ready();
  for(const [width,height]of[[320,568],[375,667],[390,844],[768,1024],[1366,768],[1440,1000]]){
   await page.setViewportSize({width,height});const button=await page.locator('#start-button').boundingBox();assert(button.y+button.height<=height,`${width}x${height} CTA below fold`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const gapSize=await page.locator('.case-copy p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize));assert(gapSize>=12);
   const bounds=await page.locator('.case-copy p').evaluateAll(es=>es.map(e=>({text:e.scrollWidth,box:e.clientWidth})));assert(bounds.every(b=>b.text<=b.box+2),`${width}: teaser text clipping`);
   if(width===320)await shot('preview-mobile-small.png');if(width===390)await shot('preview-mobile.png');if(width===1440)await shot('preview-desktop.png');
  }
  checks.push('start CTA fully visible in six viewports; teaser text at least 12px');
  await page.setViewportSize({width:390,height:844});await page.locator('#start-button').click();await waitCards(1);
  assert.equal(await page.getByRole('button',{name:'次へ',exact:true}).count(),0);assert(await page.locator('#quiz-finish').isHidden());
  await card(0).locator('input[value="2"]').click();await waitCards(2);await page.waitForTimeout(500);
  assert(await card(0).locator('input[value="2"]').isChecked());assert.equal(await page.locator('#answered-count').textContent(),'1');await shot('preview-question.png');
  await card(1).locator('input[value="1"]').click();await waitCards(3);await page.waitForTimeout(450);
  await card(0).scrollIntoViewIfNeeded();await card(0).locator('input[value="-1"]').focus();const oldScroll=await page.evaluate(()=>scrollY);await card(0).locator('input[value="-1"]').click();await page.waitForTimeout(450);
  assert.equal(await page.locator('.question-card').count(),3);assert.equal(await page.locator('#answered-count').textContent(),'2');assert(Math.abs(await page.evaluate(()=>scrollY)-oldScroll)<3,'past answer moved the page');checks.push('new answers append exactly one card; past answers remain and edit without scrolling');
  await card(2).locator('input[value="3"]').click();await card(2).locator('input[value="-3"]').click();await page.waitForTimeout(400);assert.equal(await page.locator('.question-card').count(),4);assert.equal(await page.locator('#answered-count').textContent(),'3');checks.push('rapid answer changes do not skip questions or duplicate cards');
  await page.reload();await page.locator('#start-button').click();await waitCards(4);assert(await card(0).locator('input[value="-1"]').isChecked());checks.push('reload preserves answer history and resumes at the first unanswered card');
  const fixture=await page.evaluate(()=>{const t=URA_DATA.types[5];return URA_DATA.questions.map(q=>{const i=URA_DATA.dimensions.findIndex(d=>d.id===q.axis),d=URA_DATA.dimensions[i];return(t.code[i]===d.positiveCode?3:-3)*(q.reverse?-1:1)})});
  for(let i=0;i<20;i++){if(i>=4)await waitCards(i+1);await card(i).locator(`input[value="${fixture[i]}"]`).click()}
  await waitCards(20);assert.equal(await page.locator('#answered-count').textContent(),'20');assert(await page.locator('#finish-button').isEnabled());
  await page.reload();await page.locator('#start-button').click();await waitCards(20);assert(await page.locator('#finish-button').isEnabled());checks.push('all 20 answers can be reviewed and survive reload before completion');
  await page.locator('#home-button').click();await page.locator('#leave-dialog button[value="leave"]').click();await waitView('home');await page.locator('#start-button').click();await waitCards(20);await page.locator('#home-button').click();await page.keyboard.press('Escape');await waitView('quiz');assert(!(await page.locator('#leave-dialog').evaluate(e=>e.open)));
  await page.locator('#finish-button').click();await waitView('analysis');await page.waitForTimeout(850);await shot('preview-analysis.png');await waitView('result');assert.equal(await page.locator('#result-name').textContent(),'もちもち密偵');
  await ready();await shot('preview-result.png');await page.locator('.result-poster').screenshot({path:path.join(root,'exports/preview-result-poster.png'),animations:'disabled'});
  assert((await page.locator('#result-description').textContent()).length>50);assert.equal(await page.locator('.weapon').count(),3);assert((await page.locator('#result-blindspot').textContent()).length>30);assert.equal(await page.locator('#result-career').textContent(),'営業支援');
  assert.equal(await page.locator('.career-direction').count(),2);assert(await page.locator('.career-blur-copy').first().evaluate(e=>e.inert&&e.getAttribute('aria-hidden')==='true'));
  assert(!/エンタメ|登録不要|年収・求人はサンプル/.test(await page.locator('body').innerText()));checks.push('result reveals personality, three strengths, a concrete scene, useful advice and one complete career before the gate');
  await page.locator('.line-button').first().click();assert(await page.locator('#line-dialog').evaluate(e=>e.open));await page.locator('#line-dialog .button').click();await page.locator('#share-button').click();await page.waitForFunction(()=>!document.getElementById('toast').hidden);assert((await page.evaluate(()=>navigator.clipboard.readText())).includes('type=QKSA'));
  checks.push('LINE placeholder and sharing work; hidden careers have readable directions and accessible locking');
  await page.locator('#retry-button').click();await waitCards(1);assert.equal(await page.locator('#answered-count').textContent(),'0');await card(0).locator('input[value="3"]').focus();const keyboardScroll=await page.evaluate(()=>scrollY);await page.keyboard.press('3');await waitCards(2);await page.waitForTimeout(350);assert.equal(await page.evaluate(()=>document.activeElement.value),'1');assert(Math.abs(await page.evaluate(()=>scrollY)-keyboardScroll)<3);await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'question-2');checks.push('keyboard selection preserves focus; Enter advances to the appended question without a Next button');
  const allTypes=await page.evaluate(()=>URA_DATA.types.map(t=>({name:t.name,code:t.code,id:t.id})));
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});for(const type of allTypes){await page.goto(`${base}?type=${type.code}`);await ready();assert.equal(await page.locator('#result-name').textContent(),type.name);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));const free=await page.locator('#result-career').textContent();const locked=await page.locator('.career-blur-copy h3').allTextContents();assert.equal(locked.length,2);assert(!locked.includes(free));assert.equal(await page.locator('.weapon').count(),3);}}
  checks.push('all 16 complete result layouts fit four viewport widths; free and locked careers never duplicate');
  await page.goto(base+'?type=invalid');await waitView('home');
  const reduced=await context.newPage();await reduced.emulateMedia({reducedMotion:'reduce'});await reduced.addInitScript(()=>sessionStorage.setItem('uratekisei-answers-v1',JSON.stringify(Array(20).fill(0))));await reduced.goto(base);await reduced.locator('#start-button').click();await reduced.locator('#finish-button').click();await reduced.waitForFunction(()=>document.body.dataset.view==='result');await reduced.close();checks.push('reduced-motion completion works');
  assert.deepEqual(errors,[]);const report={version:'v3',passed:true,checks,errors,checkedAt:new Date().toISOString()};fs.writeFileSync(path.join(root,'docs/browser-qa.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
