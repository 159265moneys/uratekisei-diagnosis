(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const {questions, types} = globalThis.URA_DATA;
  const details = globalThis.URA_DETAILS;
  const config = globalThis.URA_CONFIG;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'uratekisei-answers-v1';
  const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let answers = Array(20).fill(null), view = 'home', revealed = 0, currentType = null;
  let animationFrame = null, pendingScroll = null, toastTimeout = null, pointerInput = false;
  const startedCards = new Set();
  const events = [];
  globalThis.URA_EVENTS = events;
  function measure(event, detail = {}) {
    const record = {event,version:'v3',...detail,time:Math.round(performance.now())};
    events.push(record);
    window.dispatchEvent(new CustomEvent('ura:measure',{detail:record}));
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if(Array.isArray(saved)&&saved.length===20&&saved.every(v=>v===null||Number.isInteger(v)&&v>=-3&&v<=3))answers=saved;
  } catch (_) {}
  function persist(){try{sessionStorage.setItem(storageKey,JSON.stringify(answers))}catch(_) {}}
  function count(){return answers.filter(v=>v!==null).length}
  const imagePromises=new Map();
  function loadImage(key,avif,webp){
    if(imagePromises.has(key))return imagePromises.get(key);
    const promise=new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(true);image.onerror=()=>{document.documentElement.classList.add('no-avif');image.onerror=()=>resolve(false);image.src=webp};image.src=avif});
    imagePromises.set(key,promise);return promise;
  }
  function preloadSheet(sheet){return loadImage(`sheet-${sheet}`,`assets/sprites/agents-v2-${sheet}.avif`,`assets/sprites/agents-v2-${sheet}.webp`)}
  function preloadPreview(sheet){return loadImage(`preview-${sheet}`,`assets/sprites/preview-v3-${sheet}.avif`,`assets/sprites/preview-v3-${sheet}.webp`)}
  const requestedType=new URLSearchParams(location.search).get('type');
  const linkedType=types.find(t=>t.code===requestedType);
  globalThis.URA_READY=Promise.all([document.fonts.ready,...(linkedType?[preloadSheet(Math.floor(linkedType.id/4))]:[preloadPreview(0),preloadPreview(1)])]);
  function cancelPending(){clearTimeout(pendingScroll);pendingScroll=null}
  function setView(next){
    cancelPending();if(animationFrame){cancelAnimationFrame(animationFrame);animationFrame=null}
    view=next;document.body.dataset.view=next;
    ['home','quiz','analysis','result'].forEach(name=>{$(`${name}-screen`).hidden=name!==next});
    $('home-button').hidden=next==='home'||next==='analysis';
    $('home-button').setAttribute('aria-label',next==='quiz'?'診断を終了してトップへ':'トップへ');
    document.querySelector('meta[name="theme-color"]').content=next==='analysis'?'#03080e':'#101010';
    window.scrollTo({top:0,behavior:'instant'});
  }
  function clearResultURL(){const url=new URL(location.href);url.searchParams.delete('type');history.replaceState(null,'',url)}
  function refreshStart(){ $('start-button').textContent=count()>0?'診断の続きを答える':'自分の裏タイプを診断' }
  function goHome(){clearResultURL();setView('home');refreshStart();$('start-button').focus({preventScroll:true});measure('home_view',{resumable:count()>0})}
  function start(restart=false){
    if(restart){answers=Array(20).fill(null);persist()}
    clearResultURL();setView('quiz');$('question-list').replaceChildren();revealed=0;startedCards.clear();
    const highest=answers.reduce((n,v,i)=>v!==null?i:n,-1);
    appendThrough(Math.min(20,Math.max(1,highest+2)));
    updateProgress();
    const target=answers.findIndex(v=>v===null);
    requestAnimationFrame(()=>scrollToQuestion(target<0?19:target,false));
    measure('diagnosis_start',{resumed:count()>0,answered:count()});
  }
  function appendThrough(total){
    while(revealed<total){
      const i=revealed,q=questions[i];
      const card=document.createElement('article');card.className='question-card';card.dataset.index=i;
      const labels=['とてもそう思う','そう思う','ややそう思う','どちらでもない','あまりそう思わない','そう思わない','まったくそう思わない'];
      const sizes=[56,46,37,28,37,46,56];
      card.innerHTML=`<div class="question-card-top"><span class="question-index">${String(i+1).padStart(2,'0')}</span><span class="question-state">回答する</span></div><h2 id="question-${q.id}" tabindex="-1">${esc(q.text)}</h2><fieldset class="answer-field" aria-labelledby="question-${q.id}"><legend class="sr-only">そう思う度合いを選択</legend><div class="scale-captions" aria-hidden="true"><span>そう思う</span><span>そう思わない</span></div><div class="answer-scale">${[3,2,1,0,-1,-2,-3].map((value,j)=>`<label class="answer-option" style="--size:${sizes[j]}px;--choice:${value>0?'#de1724':value<0?'#292929':'#888'}"><input type="radio" name="answer-${q.id}" value="${value}" data-index="${i}" aria-label="${labels[j]}" ${answers[i]===value?'checked':''}><span class="answer-dot" aria-hidden="true"></span></label>`).join('')}</div><div class="scale-under" aria-hidden="true">どちらでもない</div></fieldset>`;
      $('question-list').append(card);revealed++;
      setCardState(i);
    }
  }
  function setCardState(i){
    const card=$('question-list').children[i];if(!card)return;
    const complete=answers[i]!==null;card.classList.toggle('answered',complete);card.classList.toggle('current',!complete);
    card.querySelector('.question-state').textContent=complete?'回答済み':'回答する';
  }
  function updateProgress(){
    const total=count();$('answered-count').textContent=total;
    $('quiz-progress').setAttribute('aria-valuenow',total);$('quiz-progress').setAttribute('aria-valuetext',`20問中${total}問回答済み`);
    $('progress-fill').style.width=`${total*5}%`;
    $('progress-ticks').innerHTML=answers.map(v=>`<i class="${v!==null?'done':''}"></i>`).join('');
    $('quiz-finish').hidden=total!==20;$('finish-button').disabled=total!==20;
  }
  function scrollToQuestion(i,smooth=true){
    const card=$('question-list').children[i];if(!card)return;
    const top=card.getBoundingClientRect().top+window.scrollY-document.querySelector('.site-header').offsetHeight-document.querySelector('.quiz-progress-panel').offsetHeight-14;
    window.scrollTo({top:Math.max(0,top),behavior:smooth&&!reducedMotion.matches?'smooth':'instant'});
    card.querySelector('h2').focus({preventScroll:true});
  }
  function selectAnswer(i,value,shouldScroll){
    if(view!=='quiz'||!Number.isInteger(value)||value<-3||value>3)return;
    cancelPending();
    const wasUnanswered=answers[i]===null, wasLast=i===revealed-1;
    answers[i]=value;persist();setCardState(i);
    if(wasLast&&i<19)appendThrough(i+2);
    updateProgress();
    if(wasUnanswered){measure('question_answered',{question:i+1,answered:count()});startedCards.add(i)}
    else measure('answer_changed',{question:i+1});
    if(shouldScroll&&wasUnanswered&&wasLast){
      pendingScroll=setTimeout(()=>{
        if(view!=='quiz')return;
        if(i<19)scrollToQuestion(i+1);
        else{$('quiz-finish').scrollIntoView({block:'center',behavior:reducedMotion.matches?'instant':'smooth'});$('finish-button').focus({preventScroll:true})}
      },reducedMotion.matches?80:220);
    }
  }
  function complete(){
    if(view!=='quiz'||count()!==20)return;
    const result=globalThis.URA_SCORE(answers);currentType=result.type;measure('diagnosis_complete',{type:result.type.code});
    setView('analysis');$('analysis-percent').textContent='00';$('analysis-fill').style.width='0%';$('analysis-status').textContent='照合中';
    $('analysis-title').setAttribute('tabindex','-1');$('analysis-title').focus({preventScroll:true});runAnalysis(result);
  }
  function runAnalysis(result) {
    const imageReady = preloadSheet(Math.floor(result.type.id / 4));
    $('answer-matrix').innerHTML = answers.map(value => `<span style="--bar:${36 + Math.abs(value) * 39}px"></span>`).join('');
    const bars = [...$('answer-matrix').children];
    const canvas = $('scan-canvas');
    const context = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    context.scale(dpr, dpr);
    const w = rect.width, h = rect.height;
    const started = performance.now();
    const duration = reducedMotion.matches ? 700 : config.analysisDuration;
    let lastDraw = 0, scanned = -1;
    const frame = now => {
      if (view !== 'analysis') return;
      const ratio = Math.min(1, (now - started) / duration);
      const percent = Math.floor(ratio * 100);
      $('analysis-percent').textContent = String(percent).padStart(2, '0');
      $('analysis-fill').style.width = `${percent}%`;
      const count = Math.min(20, Math.floor(ratio * 21));
      if (count !== scanned) {
        bars.forEach((bar, i) => bar.classList.toggle('scanned', i < count));
        $('analysis-status').textContent = count === 20 ? '判定完了' : `${count} / 20 問`;
        scanned = count;
      }
      if (!reducedMotion.matches && now - lastDraw > 50) {
        context.clearRect(0, 0, w, h);
        const x0 = w * .08, width = w * .84, y0 = h * .34;
        context.strokeStyle = '#5da7d212'; context.lineWidth = 1;
        for (let i = 0; i < 5; i++) {const y = y0 - 80 + i * 40;context.beginPath();context.moveTo(x0,y);context.lineTo(x0+width,y);context.stroke();}
        context.strokeStyle = '#b5e4ff50';context.beginPath();
        answers.slice(0, Math.max(1, count)).forEach((value,i) => {const x=x0+i*width/19,y=y0-value*19;i===0?context.moveTo(x,y):context.lineTo(x,y)});
        context.stroke();
        const x = x0 + ratio * width;
        context.strokeStyle = '#8bd5ff55';context.beginPath();context.moveTo(x,h*.14);context.lineTo(x,h*.48);context.stroke();
        lastDraw = now;
      }
      if (ratio < 1) animationFrame = requestAnimationFrame(frame);
      else { animationFrame = null; imageReady.then(() => { if (view === 'analysis') showResult(result.type); }); }
    };
    animationFrame = requestAnimationFrame(frame);
  }
  function showResult(type,updateURL=true){
    currentType=type;const detail=details[type.id];setView('result');
    $('result-poster').dataset.faction=String(Math.floor(type.id/4));
    const nameLines=[['ぺこぺこ','無双'],['不憫な','忠犬'],['おかん','司令官'],['にこにこ','曲者'],['ローマの','番長'],['もちもち','密偵'],['びびり','ハッカー'],['すまし顔の','スパイ'],['三つ編み','女帝'],['恋する','影武者'],['前のめり','隊長'],['無言の','仕事人'],['砂漠の','ビッグパパ'],['純白の','ツンデレ'],['影の','番頭'],['コワモテ','世話役']][type.id];
    $('result-name').innerHTML=nameLines.map(line=>`<span>${esc(line)}</span>`).join('');
    $('result-name').setAttribute('aria-label',type.name);
    $('poster-overprint').textContent=type.name;$('result-tagline').textContent=type.tagline;$('result-faction').textContent=type.faction;
    $('result-portrait').className=`portrait sprite-${Math.floor(type.id/4)} cell-${type.id%4}`;
    $('result-portrait').setAttribute('aria-label',`${type.name}のイラスト`);
    $('result-quote').textContent=`「${detail.quote}」`;
    $('result-headline').textContent=detail.headline;$('result-description').textContent=type.description;
    $('result-weapons').innerHTML=type.strengths.map((name,i)=>`<article class="weapon"><span class="weapon-number">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(name)}</h3><p>${esc(detail.weaponDetails[i])}</p></div></article>`).join('');
    $('result-scene-title').textContent=detail.sceneTitle;$('result-scene').textContent=detail.scene;$('result-blindspot').textContent=detail.advice;
    $('result-career').textContent=detail.career;$('result-career-reason').textContent=detail.careerReason;
    $('result-career-tags').innerHTML=type.strengths.slice(0,2).map(label=>`<span>${esc(label)}が活きる</span>`).join('');
    const remaining=type.careers.filter(c=>c!==detail.career).slice(0,2);
    const directions={
      'データ分析':'数字から、次の一手を探す','事業企画':'事業の進め方を組み立てる','品質改善':'うまくいかない原因を直す','技術サポート':'困りごとを解決まで運ぶ',
      '事業推進':'関係者を動かし、形にする','運営責任者':'現場全体の判断を引き受ける','新規事業開発':'まだない仕事をつくる','渉外':'組織の外と合意をつくる',
      '営業管理':'人と数字の動きを整える','顧客対応の統括':'対応するチームを支える','物流企画':'物の流れを整える','総務・運営':'組織の毎日を支える',
      '業務自動化':'繰り返す手間を減らす','テクニカルサポート':'技術のつまずきをほどく','業務設計':'仕事が回る仕組みをつくる','営業企画':'売る人が動ける道筋をつくる',
      '提案営業':'相手の課題に案を出す','事業開発':'協力できる相手を見つける','秘書・経営支援':'判断する人の仕事を支える','顧客向け導入支援':'使い始めるまでを伴走する',
      '店舗運営':'人と売場を、その場で動かす','現場ディレクション':'現場の動きをそろえる','制作・実装':'考えたものを形にする','技術インストラクター':'技術を人に伝える',
      '組織開発':'人が育つ仕組みをつくる','地域・事業の運営':'目的のある活動を続ける','経営企画':'数字から事業を考える','事業管理':'事業が続く条件を整える',
      'PMO':'複数の計画を進めやすくする','人事・労務の運営':'働く人の土台を整える','拠点運営支援':'現場が回る状態を支える','カスタマーサポート':'困っている人の窓口になる'
    };
    $('career-locked').innerHTML=remaining.map((name,i)=>`<article class="career-blurred"><span class="career-lock-label">ほかの適職 ${String(i+2).padStart(2,'0')}</span><p class="career-direction">${esc(directions[name]||"強みを別の場面で活かす")}</p><div class="career-blur-copy" inert aria-hidden="true"><h3>${esc(name)}</h3><p>${esc(detail.careerReason)}</p></div><span class="mini-lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg></span></article>`).join('');
    $('result-line-hook').textContent=detail.lineHook;$('environment-preview').textContent=type.suitableEnvironment[0];
    if(updateURL){const url=new URL(location.href);url.searchParams.set('type',type.code);history.replaceState(null,'',url)}
    $('result-name').focus({preventScroll:true});measure('result_view',{type:type.code});
  }
  function showToast(message){clearTimeout(toastTimeout);$('toast').textContent=message;$('toast').hidden=false;toastTimeout=setTimeout(()=>{$('toast').hidden=true},2600)}
  async function share(){
    if(!currentType)return;const url=new URL(config.siteUrl||location.href);url.searchParams.set('type',currentType.code);url.searchParams.set('v','3');
    const text=`仕事中の私は「${currentType.name}」でした。 #裏適性診断`;
    measure('share_click',{type:currentType.code});
    if(navigator.share){try{await navigator.share({title:'裏適性診断',text,url:url.href});return}catch(error){if(error.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(`${text}\n${url.href}`);showToast('結果のリンクをコピーしました')}catch(_){showToast('このページのURLをシェアできます')}
  }
  function lineCTA(event){
    measure('line_click',{type:currentType?.code,position:event.currentTarget.closest('.line-section')?'after_free_career':'after_preview'});
    let target;try{target=new URL(config.lineUrl)}catch(_){}
    if(target&&target.protocol==='https:'&&/(^|\.)(line\.me|lin\.ee)$/.test(target.hostname))window.open(target.href,'_blank','noopener,noreferrer');
    else $('line-dialog').showModal();
  }
  function requestHome(event){event?.preventDefault();if(view==='analysis')return;if(view==='quiz'){$('leave-dialog').returnValue='cancel';$('leave-dialog').showModal()}else goHome()}
  $('start-button').addEventListener('click',()=>start());$('finish-button').addEventListener('click',complete);
  $('retry-button').addEventListener('click',()=>start(true));$('share-button').addEventListener('click',share);
  document.querySelectorAll('.line-button').forEach(button=>button.addEventListener('click',lineCTA));
  $('home-button').addEventListener('click',requestHome);document.querySelector('.brand').addEventListener('click',requestHome);
  $('leave-dialog').addEventListener('close',()=>{if($('leave-dialog').returnValue==='leave')goHome()});
  $('question-list').addEventListener('pointerdown',()=>{pointerInput=true});
  $('question-list').addEventListener('change',event=>{const input=event.target;if(input.matches('input[type="radio"]'))selectAnswer(Number(input.dataset.index),Number(input.value),pointerInput);pointerInput=false});
  $('question-list').addEventListener('keydown',event=>{
    pointerInput=false;const card=event.target.closest('.question-card');if(!card)return;const i=Number(card.dataset.index);
    if(event.key==='Enter'&&answers[i]!==null){event.preventDefault();if(i<19)scrollToQuestion(i+1);else if(count()===20)$('finish-button').focus()}
    if(/^[1-7]$/.test(event.key)&&!event.altKey&&!event.ctrlKey&&!event.metaKey){event.preventDefault();const input=card.querySelectorAll('input')[Number(event.key)-1];input.checked=true;input.focus();selectAnswer(i,Number(input.value),false)}
  });
  refreshStart();if(linkedType)showResult(linkedType,false);else measure('home_view',{resumable:count()>0});
})();
