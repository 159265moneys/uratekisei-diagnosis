(function () {
  'use strict';

  const portrait = (sheet, quadrant, label) => `<div class="portrait s${sheet} q${quadrant}" role="img" aria-label="${label}"></div>`;
  const types = [
    { sheet: 0, quadrant: 0, name: ['ぺこぺこ', '無双'], gap: ['腰は低い。', '実力は高い。'] },
    { sheet: 1, quadrant: 0, name: ['ローマの', '番長'], gap: ['圧は強い。', '面倒見はいい。'] },
    { sheet: 1, quadrant: 1, name: ['もちもち', '密偵'], gap: ['頼まれる前に、', 'もう終わってる。'] },
    { sheet: 0, quadrant: 1, name: ['不憫な', '忠犬'], gap: ['能力は一軍。', '扱いは雑。'] }
  ];
  const top = (page = '') => `<div class="topline"><div class="brand">裏適性診断</div><span class="top-meta">${page || '全20問・16タイプ'}</span></div>`;
  const footer = () => `<div class="ad-footer"><div class="footer-meta"><b>20</b><span>問でわかる<br>全16タイプ</span></div><div class="footer-action"><span class="footer-benefit">裏タイプ・隠れた強み・適職</span><div class="fake-button">自分の裏タイプを診断<i aria-hidden="true">→</i></div></div></div>`;
  const typeGrid = (compact = false) => `<div class="type-grid${compact ? ' compact' : ''}">${types.map((type, i) => `<div class="type-panel type-panel-${i}"><div class="type-portrait-frame">${portrait(type.sheet,type.quadrant,type.name.join(''))}</div><div class="type-panel-copy"><h2>${type.name.map(line => `<span>${line}</span>`).join('')}</h2>${compact ? '' : `<p>${type.gap.map(line => `<span>${line}</span>`).join('')}</p>`}</div></div>`).join('')}</div>`;
  const name = (first, last) => `<div class="type-name"><span>${first}</span><strong>${last}</strong></div>`;
  const chips = items => `<div class="weapon-chips">${items.map(item => `<span>${item}</span>`).join('')}</div>`;
  const next = text => `<div class="next-strip"><span>${text}</span><b aria-hidden="true">→</b></div>`;
  const assets = [
    {
      id: 'feed-01', title: '不憫な忠犬｜実力と扱い', width: 1080, height: 1350, classes: 'feed-01 dark',
      html: `${top()}<h1 class="headline"><span>実力はある。</span><span class="accent">扱いは、雑。</span></h1><div class="main-portrait">${portrait(0,1,'不憫な忠犬')}</div><div class="red-panel">${name('不憫な','忠犬')}<p class="character-role">引き受けたら、<br>最後までやり切る。</p>${chips(['実行力','問題解決','責任感'])}</div><div class="value-line"><span>仕事のクセから、</span><strong>自分の型と適職へ。</strong></div>${footer()}`
    },
    {
      id: 'feed-02', title: 'もちもち密偵｜段取りが武器', width: 1080, height: 1350, classes: 'feed-02',
      html: `${top()}<h1 class="headline"><span>頼まれる前に、</span><span class="accent">もう終わってる。</span></h1><div class="main-portrait">${portrait(1,1,'もちもち密偵')}</div><div class="red-panel">${name('もちもち','密偵')}<p class="character-role">気配りの顔をした、<br>段取りの達人。</p>${chips(['先回り','手配力','実務の精度'])}</div><div class="value-line"><strong>その段取り力が、活きる仕事へ。</strong></div>${footer()}`
    },
    {
      id: 'feed-03', title: '仕事中のあなた、じつは何者？', width: 1080, height: 1350, classes: 'feed-03 four-types',
      html: `${top()}<h1 class="headline"><span>仕事中のあなた、</span><span class="accent">じつは何者？</span></h1>${typeGrid()}<div class="value-line"><strong>あなたは、どのタイプ？</strong><span>隠れた強みも、適職も。</span></div>${footer()}`
    },
    {
      id: 'carousel-01', title: 'あなたは、どのタイプ？', width: 1080, height: 1080, classes: 'carousel-01 square four-types',
      html: `${top('1 / 5')}<h1 class="headline"><span>仕事中のあなた、</span><span class="accent">じつは何者？</span></h1>${typeGrid()}${next('あなたは、どのタイプ？')}`
    },
    {
      id: 'carousel-02', title: 'もちもち密偵の人物像', width: 1080, height: 1080, classes: 'carousel-02 square',
      html: `${top('2 / 5')}<h1 class="headline"><span>頼まれる前に、</span><span class="accent">もう終わってる。</span></h1><div class="main-portrait">${portrait(1,1,'もちもち密偵')}</div><div class="red-panel"><span class="section-label">こんな裏タイプ</span>${name('もちもち','密偵')}<p class="character-role">気配りの顔をした、<br>段取りの達人。</p><p class="role-detail">会議室も、資料も。<br>誰かが困る前に、<br>揃っている。</p></div>${next('隠れた武器は？')}`
    },
    {
      id: 'carousel-03', title: 'もちもち密偵の武器と適職', width: 1080, height: 1080, classes: 'carousel-03 square dark result-preview',
      html: `${top('3 / 5')}<h1 class="headline"><span>隠れた武器は、</span><span class="accent">段取りの技術。</span></h1><div class="preview-portrait"><span class="section-label">もちもち密偵</span>${portrait(1,1,'もちもち密偵')}</div><ol class="weapon-list"><li><b>先回り</b><span>必要なものを、先に揃える。</span></li><li><b>手配力</b><span>人・物・予定の抜けを拾う。</span></li><li><b>実務の精度</b><span>次に動ける状態まで整える。</span></li></ol><div class="career-strip"><div><span class="section-label">向いている仕事</span><h2>営業支援</h2></div><p>受注・在庫・日程を<br>つなぐ仕事。</p></div>`
    },
    {
      id: 'carousel-04', title: '不憫な忠犬の武器と適職', width: 1080, height: 1080, classes: 'carousel-04 square result-preview',
      html: `${top('4 / 5')}<h1 class="headline"><span>能力は一軍。</span><span class="accent">扱いは雑。</span></h1><div class="main-portrait">${portrait(0,1,'不憫な忠犬')}</div><div class="red-panel"><span class="section-label">こんな裏タイプ</span>${name('不憫な','忠犬')}${chips(['実行力','問題解決','責任感'])}</div><div class="career-strip"><div><span class="section-label">向いている仕事</span><h2>プロジェクト推進</h2></div><p>詰まりを見つけ、<br>前へ進める。</p></div>`
    },
    {
      id: 'carousel-05', title: '20問で裏タイプと適職へ', width: 1080, height: 1080, classes: 'carousel-05 square dark',
      html: `${top('5 / 5')}<h1 class="headline"><span>20問で、</span><span>自分の<span class="inline-accent">裏タイプ</span>へ。</span></h1>${typeGrid(true)}<div class="result-values"><span>人物像</span><span>隠れた強み</span><span>適職候補</span></div><div class="final-button">自分の裏タイプを診断<i aria-hidden="true">→</i></div><div class="final-meta"><span>全20問</span><span>16タイプ</span><span>裏適性診断</span></div>`
    },
    {
      id: 'og', title: '仕事中のあなた、じつは何者？', width: 1200, height: 630, classes: 'og-card',
      html: `${top()}<h1 class="headline"><span>仕事中のあなた、</span><span class="accent">じつは何者？</span></h1>${typeGrid(true)}<div class="og-value">裏タイプ・隠れた強み・適職がわかる<i aria-hidden="true">→</i></div>`
    }
  ];

  window.URA_AD_ASSETS = assets.map(({id,title,width,height}) => ({id,title,width,height}));
  const app = document.getElementById('app');
  const selectedId = new URLSearchParams(location.search).get('asset');
  const selected = assets.find(asset => asset.id === selectedId);
  function renderArtboard(asset, id = '') {
    return `<article ${id ? `id="${id}"` : ''} class="artboard ${asset.classes}" aria-label="${asset.title}">${asset.html}</article>`;
  }
  if (selected) {
    document.body.classList.add('export-mode');
    document.body.style.width = `${selected.width}px`;
    document.body.style.height = `${selected.height}px`;
    document.title = `${selected.title}｜裏適性診断`;
    app.innerHTML = renderArtboard(selected, 'creative-artboard');
    document.documentElement.dataset.asset = selected.id;
  } else {
    function card(asset) {
      return `<section class="creative-card"><a class="preview-stage ${asset.height === 1080 ? 'square-preview' : asset.id === 'og' ? 'og-preview' : ''}" data-width="${asset.width}" href="?asset=${asset.id}" aria-label="${asset.title}を開く">${renderArtboard(asset)}</a><div class="creative-info"><strong>${asset.title}</strong><div class="creative-links"><a href="?asset=${asset.id}" target="_blank" rel="noopener">拡大</a><a href="../exports/${asset.id === 'og' ? 'og-image' : asset.id}.png" download>PNG</a></div></div></section>`;
    }
    app.innerHTML = `<div class="gallery"><header class="gallery-header"><div><span class="gallery-brand">裏適性診断</span><h1>広告素材</h1></div><a class="gallery-home" href="../">診断を開く</a></header><nav class="gallery-nav" aria-label="広告の種類"><a href="#feed">フィード</a><a href="#carousel">カルーセル</a><a href="#og">OG</a></nav><section id="feed" class="gallery-section"><h2>フィード<small>1080 × 1350</small></h2><div class="gallery-grid">${assets.filter(x => x.id.startsWith('feed')).map(card).join('')}</div></section><section id="carousel" class="gallery-section"><h2>カルーセル<small>1080 × 1080 / 全5枚</small></h2><div class="gallery-grid carousel-grid">${assets.filter(x => x.id.startsWith('carousel')).map(card).join('')}</div></section><section id="og" class="gallery-section"><h2>OG<small>1200 × 630</small></h2><div class="og-gallery">${assets.filter(x=>x.id==='og').map(card).join('')}</div></section></div>`;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) entry.target.style.setProperty('--scale', entry.contentRect.width / Number(entry.target.dataset.width));
    });
    document.querySelectorAll('.preview-stage').forEach(stage => observer.observe(stage));
  }
  const usedSpriteSheets = [...new Set(Array.from(document.querySelectorAll('.portrait'), element => Number(element.className.match(/\bs(\d)\b/)[1])))];
  window.URA_AD_READY = Promise.all([
    document.fonts.ready,
    ...usedSpriteSheets.map(index => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = `../assets/sprites/agents-v2-${index}.webp`;
    }))
  ]).then(results => {
    const imagesReady = results.slice(1).every(Boolean);
    document.documentElement.dataset.assetsReady = String(imagesReady);
    document.documentElement.dataset.ready = 'true';
    return { imagesReady };
  });
})();
