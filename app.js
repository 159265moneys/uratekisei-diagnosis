(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const { questions, types } = globalThis.URA_DATA;
  const config = globalThis.URA_CONFIG;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'uratekisei-answers-v1';
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let answers = Array(20).fill(null);
  let index = 0;
  let view = 'home';
  let currentType = null;
  let pendingAdvance = null;
  let animationFrame = null;
  let keyboardSelection = false;
  let toastTimeout;

  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length === 20 && saved.every(v => v === null || Number.isInteger(v) && v >= -3 && v <= 3)) answers = saved;
  } catch (_) { /* Private browsing may disable storage. */ }

  const imagePromises = new Map();
  function preloadSheet(sheet) {
    if (imagePromises.has(sheet)) return imagePromises.get(sheet);
    const promise = new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => {
        document.documentElement.classList.add('no-avif');
        image.onerror = () => resolve(false);
        image.src = `assets/sprites/agents-v2-${sheet}.webp`;
      };
      image.src = `assets/sprites/agents-v2-${sheet}.avif`;
    });
    imagePromises.set(sheet, promise);
    return promise;
  }
  const requestedType = new URLSearchParams(location.search).get('type');
  const linkedType = types.find(type => type.code === requestedType);
  const initialSheets = linkedType ? [Math.floor(linkedType.id / 4)] : [];
  const heroImage = $('hero-image');
  const heroReady = new Promise(resolve => {
    const fallback = () => {
      const source = heroImage.closest('picture').querySelector('source');
      if (source) source.remove();
      else resolve(false);
    };
    heroImage.addEventListener('load', () => resolve(true), { once: true });
    heroImage.addEventListener('error', fallback);
    if (heroImage.complete) {
      if (heroImage.naturalWidth) resolve(true);
      else fallback();
    }
  });
  globalThis.URA_READY = Promise.all([document.fonts.ready, heroReady, ...initialSheets.map(preloadSheet)]);

  function persist() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(answers)); } catch (_) {}
  }
  function answeredCount() { return answers.filter(v => v !== null).length; }
  function cancelPending() { clearTimeout(pendingAdvance); pendingAdvance = null; }
  function setView(next) {
    cancelPending();
    if (animationFrame) { cancelAnimationFrame(animationFrame); animationFrame = null; }
    view = next;
    document.body.dataset.view = next;
    ['home', 'quiz', 'analysis', 'result'].forEach(name => { $(`${name}-screen`).hidden = name !== next; });
    $('home-button').hidden = next === 'home' || next === 'analysis';
    $('home-button').setAttribute('aria-label', next === 'quiz' ? '診断を終了してトップへ' : 'トップへ');
    document.querySelector('meta[name="theme-color"]').content = next === 'analysis' ? '#03080e' : '#ffffff';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function clearResultURL() {
    const url = new URL(location.href);
    url.searchParams.delete('type');
    history.replaceState(null, '', url);
  }
  function goHome() {
    clearResultURL();
    setView('home');
    refreshStartLabel();
    $('start-button').focus({ preventScroll: true });
  }
  function refreshStartLabel() {
    const resumable = answeredCount() > 0;
    $('start-button').textContent = resumable ? '診断を再開する' : '診断をはじめる';
  }
  function start(restart = false) {
    if (restart) { answers = Array(20).fill(null); persist(); }
    clearResultURL();
    const firstUnanswered = answers.findIndex(v => v === null);
    index = firstUnanswered < 0 ? 19 : firstUnanswered;
    keyboardSelection = false;
    setView('quiz');
    renderQuestion(true);
  }
  function renderQuestion(focus = false) {
    const question = questions[index];
    const count = answeredCount();
    $('question-area').classList.remove('question-enter');
    void $('question-area').offsetWidth;
    $('question-area').classList.add('question-enter');
    $('question-number').textContent = `第${String(index + 1).padStart(2, '0')}問`;
    $('question-text').textContent = question.text;
    $('answered-count').textContent = count;
    $('quiz-progress').setAttribute('aria-valuenow', count);
    $('quiz-progress').setAttribute('aria-valuetext', `${20}問中${count}問回答済み`);
    $('progress-fill').style.width = `${count * 5}%`;
    const labels = ['とてもそう思う', 'そう思う', 'ややそう思う', 'どちらでもない', 'あまりそう思わない', 'そう思わない', 'まったくそう思わない'];
    const sizes = [70, 58, 46, 35, 46, 58, 70];
    $('answer-scale').innerHTML = [3, 2, 1, 0, -1, -2, -3].map((value, i) => {
      const choice = value > 0 ? '#e60012' : value < 0 ? '#252525' : '#999999';
      return `<label class="answer-option" style="--size:${sizes[i]}px;--choice:${choice}" title="${labels[i]}"><input type="radio" name="answer-${question.id}" value="${value}" aria-label="${labels[i]}" ${answers[index] === value ? 'checked' : ''}><span class="answer-dot" aria-hidden="true"></span></label>`;
    }).join('');
    $('answer-scale').querySelectorAll('input').forEach(input => {
      input.addEventListener('change', () => selectAnswer(Number(input.value)));
    });
    $('back-button').disabled = index === 0;
    updateControls();
    if (focus) $('question-text').focus({ preventScroll: true });
  }
  function updateControls() {
    const selected = answers[index] !== null;
    const last = index === 19;
    $('finish-button').hidden = !last;
    $('finish-button').disabled = answeredCount() !== 20;
    $('next-button').hidden = last || !selected;
    $('quiz-hint').hidden = selected || last;
    $('quiz-hint').textContent = '';
  }
  function selectAnswer(value) {
    if (view !== 'quiz') return;
    cancelPending();
    answers[index] = value;
    persist();
    const count = answeredCount();
    $('answered-count').textContent = count;
    $('quiz-progress').setAttribute('aria-valuenow', count);
    $('quiz-progress').setAttribute('aria-valuetext', `20問中${count}問回答済み`);
    $('progress-fill').style.width = `${count * 5}%`;
    updateControls();
    if (index < 19 && !keyboardSelection) pendingAdvance = setTimeout(nextQuestion, reducedMotion.matches ? 170 : 310);
  }
  function nextQuestion() {
    cancelPending();
    if (view !== 'quiz' || answers[index] === null || index >= 19) return;
    index += 1;
    renderQuestion(true);
  }
  function previousQuestion() {
    cancelPending();
    if (index > 0) { index -= 1; renderQuestion(true); }
  }
  function complete() {
    if (view !== 'quiz' || answeredCount() !== 20) return;
    const result = globalThis.URA_SCORE(answers);
    currentType = result.type;
    setView('analysis');
    $('analysis-percent').textContent = '00';
    $('analysis-fill').style.width = '0%';
    $('analysis-status').textContent = '照合中';
    $('analysis-title').setAttribute('tabindex', '-1');
    $('analysis-title').focus({ preventScroll: true });
    runAnalysis(result);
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
  function showResult(type, updateURL = true) {
    currentType = type;
    setView('result');
    $('result-name').textContent = type.name;
    const portrait = $('result-portrait');
    portrait.className = `portrait sprite-${Math.floor(type.id / 4)} cell-${type.id % 4}`;
    portrait.setAttribute('aria-label', `${type.name}のイラスト`);
    const salary = type.salaryPreview;
    $('locked-content').innerHTML = `<div class="locked-summary"><h3>あなたの裏の強み</h3><p>${escapeHTML(type.description)}</p></div><div class="locked-grid"><div><h3>向いている仕事</h3><p>${type.careers.map(escapeHTML).join(' / ')}</p></div><div><h3>参考年収・サンプル</h3><p class="locked-salary">${salary.min}〜${salary.max}<small>万円</small></p></div></div><div class="locked-job"><h3>求人サンプル</h3><p>${escapeHTML(type.jobs[0].title)}</p><span>${type.suitableEnvironment.map(escapeHTML).join('　')}</span></div>`;
    if (updateURL) {
      const url = new URL(location.href);
      url.searchParams.set('type', type.code);
      history.replaceState(null, '', url);
    }
    $('result-name').focus({ preventScroll: true });
  }
  function showToast(message) {
    clearTimeout(toastTimeout);
    $('toast').textContent = message;
    $('toast').hidden = false;
    toastTimeout = setTimeout(() => { $('toast').hidden = true; }, 2800);
  }
  async function share() {
    if (!currentType) return;
    const url = new URL(config.siteUrl || location.href);
    url.searchParams.set('type', currentType.code);
    const text = `裏適性診断の結果は「${currentType.name}」でした。 #裏適性診断`;
    if (navigator.share) {
      try { await navigator.share({ title: '裏適性診断', text, url: url.href }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(`${text}\n${url.href}`); showToast('結果のリンクをコピーしました'); }
    catch (_) { showToast('このページのURLをシェアできます'); }
  }
  function lineCTA() {
    let target;
    try { target = new URL(config.lineUrl); } catch (_) {}
    if (target && target.protocol === 'https:' && /(^|\.)(line\.me|lin\.ee)$/.test(target.hostname)) {
      window.open(target.href, '_blank', 'noopener,noreferrer');
    } else $('line-dialog').showModal();
  }
  function requestHome(event) {
    if (view === 'analysis') { event?.preventDefault(); return; }
    event?.preventDefault();
    if (view === 'quiz') { $('leave-dialog').returnValue = 'cancel'; $('leave-dialog').showModal(); }
    else goHome();
  }
  $('start-button').addEventListener('click', () => start());
  $('back-button').addEventListener('click', previousQuestion);
  $('next-button').addEventListener('click', nextQuestion);
  $('finish-button').addEventListener('click', complete);
  $('retry-button').addEventListener('click', () => start(true));
  $('share-button').addEventListener('click', share);
  $('line-button').addEventListener('click', lineCTA);
  $('home-button').addEventListener('click', requestHome);
  document.querySelector('.brand').addEventListener('click', requestHome);
  $('leave-dialog').addEventListener('close', () => { if ($('leave-dialog').returnValue === 'leave') goHome(); });
  $('answer-scale').addEventListener('pointerdown', () => { keyboardSelection = false; });
  $('answer-scale').addEventListener('keydown', event => {
    keyboardSelection = true;
    if (event.key === 'Enter') { event.preventDefault(); if (index === 19) complete(); else nextQuestion(); }
  });
  document.addEventListener('keydown', event => {
    if (view !== 'quiz' || $('leave-dialog').open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (/^[1-7]$/.test(event.key)) {
      event.preventDefault();
      keyboardSelection = true;
      const input = $('answer-scale').querySelectorAll('input')[Number(event.key) - 1];
      input.checked = true; input.focus(); selectAnswer(Number(input.value));
    }
  });
  refreshStartLabel();
  if (linkedType) showResult(linkedType, false);
})();
