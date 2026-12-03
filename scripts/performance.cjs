const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs');
const path=require('node:path');
const base=process.env.BASE_URL || 'http://127.0.0.1:8788/';
(async()=>{
 const browser=await chromium.launch({headless:true});
 const runs=[];
 try {
  for(let i=0;i<3;i++){
   const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
   const page=await context.newPage();
   const cdp=await context.newCDPSession(page);
   await cdp.send('Network.enable');
   await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
   await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   await page.addInitScript(()=>{
    window.__metrics={lcp:0,cls:0,longTasks:[]};
    new PerformanceObserver(list=>{for(const e of list.getEntries())window.__metrics.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
    new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true});
    new PerformanceObserver(list=>{for(const e of list.getEntries())window.__metrics.longTasks.push(e.duration)}).observe({type:'longtask',buffered:true});
   });
   await page.goto(base,{waitUntil:'domcontentloaded'});
   await page.evaluate(()=>URA_READY);
   await page.waitForTimeout(1400);
   const result=await page.evaluate(()=>{
    const resources=performance.getEntriesByType('resource').map(e=>({file:new URL(e.name).pathname.split('/').pop(),bytes:e.encodedBodySize,transfer:e.transferSize}));
    const documentBytes=performance.getEntriesByType('navigation')[0].encodedBodySize;
    return {...window.__metrics,documentBytes,totalBytes:documentBytes+resources.reduce((n,r)=>n+r.bytes,0),fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,resources,resourceBytes:resources.reduce((n,r)=>n+r.bytes,0),mainThreadBlocking:window.__metrics.longTasks.reduce((n,d)=>n+Math.max(0,d-50),0)};
   });
   runs.push(result);await context.close();
  }
  const median=key=>[...runs].sort((a,b)=>a[key]-b[key])[1][key];
  const report={url:base,conditions:{cache:'cold',viewport:'390x844 @2x',downloadMbps:1.6,latencyMs:150,cpuSlowdown:4,runs:3},median:{lcpMs:Math.round(median('lcp')),fcpMs:Math.round(median('fcp')),cls:Number(median('cls').toFixed(4)),resourceBytes:median('resourceBytes'),documentBytes:median('documentBytes'),totalBytes:median('totalBytes'),mainThreadBlockingMs:Math.round(median('mainThreadBlocking'))},runs,measuredAt:new Date().toISOString()};
  fs.writeFileSync(path.join(__dirname,'../docs/performance.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({conditions:report.conditions,median:report.median,resources:runs[0].resources},null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
