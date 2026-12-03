(function () {
  'use strict';

  const portrait = (sheet, quadrant, label) => `<div class="portrait s${sheet} q${quadrant}" role="img" aria-label="${label}"></div>`;
  const top = (page = '') => `<div class="topline"><div class="brand">裏適性診断</div><span class="${page ? 'page-count' : 'top-meta'}">${page || '20問・16タイプ'}</span></div>`;
  const footer = () => `<div class="ad-footer"><div class="footer-title">裏適性診断</div><div class="fake-button">診断する</div></div>`;
  const wordmark = () => `<h1 class="headline wordmark" aria-label="裏適性診断"><span class="wordmark-main">裏適性</span><span class="wordmark-sub"><i>診</i><i>断</i></span></h1>`;
  const ensemble = () => `<div class="hero-scene"><img class="hero-art" src="../assets/sprites/hero-gekiga.webp" alt="4人の仕事タイプを描いた劇画イラスト"></div>`;
  const assets = [
    {
      id: 'feed-01', title: '仕事と扱い', width: 1080, height: 1350, classes: 'feed-01 dark',
      html: `${top()}<h1 class="headline"><span>仕事はできる。</span><span>扱いは、雑。</span></h1>${portrait(0,1,'不憫な忠犬')}<div class="type-name vertical">不憫な忠犬</div><div class="support-copy">任務は完遂。評価は据え置き。</div>${footer()}`
    },
    {
      id: 'feed-02', title: '助かったの数だけ', width: 1080, height: 1350, classes: 'feed-02',
      html: `${top()}<h1 class="headline"><span>「助かった」の数だけ、</span><span>仕事が増える。</span></h1>${portrait(1,1,'もちもち密偵')}<div class="type-name vertical">もちもち密偵</div><p class="caption"><span>その段取り、</span><span>職務経歴書に</span><span>書ける。</span></p>${footer()}`
    },
    {
      id: 'feed-03', title: '履歴書は表の顔', width: 1080, height: 1350, classes: 'feed-03',
      html: `<div class="poster-copy">履歴書は、表の顔。</div>${wordmark()}${ensemble()}<div class="poster-footer"><strong>20問で診断する</strong><span>全16タイプ</span></div>`
    },
    {
      id: 'carousel-01', title: '履歴書は表の顔', width: 1080, height: 1080, classes: 'carousel-01 square',
      html: `${top('1 / 5')}<div class="poster-copy">履歴書は、表の顔。</div>${wordmark()}${ensemble()}<div class="carousel-strip"><strong>あなたは、何タイプ？</strong><span>20問・16タイプ</span></div>`
    },
    {
      id: 'carousel-02', title: 'もちもち密偵', width: 1080, height: 1080, classes: 'carousel-02 square',
      html: `${top('2 / 5')}<h1 class="headline"><span>また、</span><span>私がやるのか。</span></h1><div class="detail-frame"><img class="detail-image" src="../assets/sprites/mochi-phone-detail.webp" alt="スマホを持つもちもち密偵の手元"></div><p class="caption"><span>その段取り、</span><span>職務経歴書に</span><span>書ける。</span></p><div class="type-name"><span class="name-line">もちもち</span><span class="name-line">密偵</span></div>`
    },
    {
      id: 'carousel-03', title: '不憫な忠犬', width: 1080, height: 1080, classes: 'carousel-03 square dark',
      html: `${top('3 / 5')}<h1 class="headline"><span>仕事はできる。</span><span>扱いは、雑。</span></h1>${portrait(0,1,'不憫な忠犬')}<div class="type-name">不憫な忠犬</div>`
    },
    {
      id: 'carousel-04', title: 'ローマの番長', width: 1080, height: 1080, classes: 'carousel-04 square',
      html: `${top('4 / 5')}<h1 class="headline"><span>責任はある。</span><span>権限はない。</span></h1>${portrait(1,0,'ローマの番長')}<div class="type-name vertical">ローマの番長</div>`
    },
    {
      id: 'carousel-05', title: 'あなたならどう答える', width: 1080, height: 1080, classes: 'carousel-05 square',
      html: `${top('5 / 5')}<div class="question-kicker">あなたなら、どう答える？</div><h1 class="headline"><span>頼まれる前に、</span><span>動いてしまう。</span></h1><div class="choice-scale" aria-hidden="true">${'<i class="choice"></i>'.repeat(7)}</div><div class="choice-labels"><span>そう思う</span><span>そう思わない</span></div>${footer()}`
    },
    {
      id: 'og', title: '裏適性診断', width: 1200, height: 630, classes: 'og-card',
      html: `<div class="og-copy"><span>履歴書は、</span><span>表の顔。</span></div>${wordmark()}<div class="og-meta">20問・16タイプ</div>${ensemble()}`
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
      return `<section class="creative-card"><a class="preview-stage ${asset.height === 1080 ? 'square-preview' : ''}" href="?asset=${asset.id}" aria-label="${asset.title}を開く">${renderArtboard(asset)}</a><div class="creative-info"><strong>${asset.title}</strong><div class="creative-links"><a href="?asset=${asset.id}" target="_blank" rel="noopener">拡大</a><a href="../exports/${asset.id}.png" download>PNG</a></div></div></section>`;
    }
    app.innerHTML = `<div class="gallery"><header class="gallery-header"><div><span class="gallery-brand">裏適性診断</span><h1>広告素材</h1></div><a class="gallery-home" href="../">診断を開く</a></header><nav class="gallery-nav" aria-label="広告の種類"><a href="#feed">フィード</a><a href="#carousel">カルーセル</a></nav><section id="feed" class="gallery-section"><h2>フィード<small>1080 × 1350</small></h2><div class="gallery-grid">${assets.filter(x => x.id.startsWith('feed')).map(card).join('')}</div></section><section id="carousel" class="gallery-section"><h2>カルーセル<small>1080 × 1080 / 全5枚</small></h2><div class="gallery-grid carousel-grid">${assets.filter(x => x.id.startsWith('carousel')).map(card).join('')}</div></section></div>`;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) entry.target.style.setProperty('--scale', entry.contentRect.width / 1080);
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
    })),
    ...Array.from(document.images, img => new Promise(resolve => {
      if (img.complete) resolve(img.naturalWidth > 0);
      else {
        img.addEventListener('load', () => resolve(true), { once: true });
        img.addEventListener('error', () => resolve(false), { once: true });
      }
    }))
  ]).then(results => {
    const imagesReady = results.slice(1).every(Boolean);
    document.documentElement.dataset.assetsReady = String(imagesReady);
    document.documentElement.dataset.ready = 'true';
    return { imagesReady };
  });
})();
