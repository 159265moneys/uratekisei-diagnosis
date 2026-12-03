const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=process.env.BASE_URL || 'http://127.0.0.1:8788/';
const root=path.join(__dirname,'..');

(async()=>{
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,permissions:['clipboard-read','clipboard-write']});
 const page=await context.newPage();const errors=[];const checks=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 const ready=async()=>{await page.evaluate(()=>URA_READY)};
 const shot=async name=>page.screenshot({path:path.join(root,'exports',name),fullPage:true,animations:'disabled'});
 const view=async expected=>page.waitForFunction(v=>document.body.dataset.view===v,expected);
 const question=async number=>page.waitForFunction(n=>document.getElementById('question-number').textContent===`QUESTION ${String(n).padStart(2,'0')}`,number);
 const overflow=async label=>{const sizes=await page.evaluate(()=>({w:innerWidth,s:document.documentElement.scrollWidth}));assert(sizes.s<=sizes.w+1,`${label} overflow ${sizes.s}/${sizes.w}`)};
 try {
  await page.goto(base);await ready();await overflow('mobile home');await shot('preview-mobile.png');
  await page.locator('#start-button').click();await view('quiz');await question(1);assert(await page.locator('#back-button').isDisabled());
  assert(await page.locator('#finish-button').isHidden());await shot('preview-question.png');
  await page.locator('input[value="3"]').click();await question(2);
  await page.locator('#back-button').click();await question(1);assert(await page.locator('input[value="3"]').isChecked());
  await page.locator('input[value="-1"]').click();await question(2);
  await page.reload();await page.locator('#start-button').click();await question(2);checks.push('partial reload resumes');
  const fixture=await page.evaluate(()=>{const target=URA_DATA.types[5];return URA_DATA.questions.map(q=>{const axis=URA_DATA.dimensions.findIndex(d=>d.id===q.axis);let v=target.code[axis]===URA_DATA.dimensions[axis].positiveCode?3:-3;return q.reverse?-v:v})});
  await page.locator('#back-button').click();await question(1);
  // Repair the first response, then finish all twenty via the real controls.
  for(let i=0;i<20;i++){
   await question(i+1);
   await page.locator(`input[value="${fixture[i]}"]`).click();
   if(i<19){
    // A previously selected value does not emit change; the explicit Next button supports this.
    if(await page.locator('#next-button').isVisible()) await page.locator('#next-button').click();
   }
  }
  assert.equal(await page.locator('#quiz-progress').getAttribute('aria-valuenow'),'20');
  assert(await page.locator('#finish-button').isEnabled());
  await page.reload();await page.locator('#start-button').click();await question(20);assert(await page.locator('#finish-button').isEnabled());checks.push('20 answered reload preserves completion');
  await page.locator('#home-button').click();await page.locator('#leave-dialog button[value="leave"]').click();await view('home');
  await page.locator('#start-button').click();await question(20);await page.locator('#home-button').click();await page.keyboard.press('Escape');await view('quiz');assert(!(await page.locator('#leave-dialog').evaluate(e=>e.open)));checks.push('exit/cancel/Escape is stable across reopen');
  await page.locator('#finish-button').click();await view('analysis');await page.waitForTimeout(900);await shot('preview-analysis.png');await view('result');
  assert.equal(await page.locator('#result-name').textContent(),'もちもち密偵');await shot('preview-result.png');checks.push('20 answers → animated analysis → expected result');
  assert(await page.locator('#locked-content').evaluate(e=>e.inert && e.getAttribute('aria-hidden')==='true'));checks.push('blurred details excluded from accessibility tree');
  await page.locator('#line-button').click();assert(await page.locator('#line-dialog').evaluate(e=>e.open));assert(await page.getByRole('heading',{name:'LINE連携準備中'}).isVisible());await page.locator('#line-dialog .button').click();checks.push('placeholder LINE CTA returns to result');
  await page.locator('#share-button').click();await page.waitForFunction(()=>!document.getElementById('toast').hidden);assert((await page.evaluate(()=>navigator.clipboard.readText())).includes('type=QKSA'));checks.push('share copies correct deep link');
  await page.locator('#retry-button').click();await question(1);assert.equal(await page.locator('#answered-count').textContent(),'0');
  await page.locator('input[value="3"]').focus();await page.keyboard.press('3');await page.waitForTimeout(400);await question(1);assert(await page.locator('input[value="1"]').isChecked());await page.keyboard.press('Enter');await question(2);checks.push('keyboard selection waits for explicit Enter');
  const allTypes=await page.evaluate(()=>URA_DATA.types.map(t=>({code:t.code,name:t.name})));
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:width<700?844:1000});
   for(const type of allTypes){await page.goto(`${base}?type=${type.code}`);await ready();assert.equal(await page.locator('#result-name').textContent(),type.name);await overflow(`result${type.code}@${width}`)}
   await page.goto(base);await ready();await overflow(`home@${width}`);
   if(width===1440)await shot('preview-desktop.png');
  }
  checks.push('all 16 results fit 320/390/768/1440px');
  await page.goto(`${base}?type=invalid`);await view('home');checks.push('invalid result code falls back to home');
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto(`${base}?type=QKSA`);await page.locator('#retry-button').click();
  for(let i=0;i<20;i++){await question(i+1);await page.locator('input[value="0"]').click();if(i<19)await question(i+2)}
  await page.locator('#finish-button').click();await view('result');checks.push('reduced-motion flow completes');
  assert.deepEqual(errors,[]);
  const report={passed:true,checks,errors,checkedAt:new Date().toISOString()};
  fs.writeFileSync(path.join(root,'docs/browser-qa.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
