(function () {
  'use strict';

  const portrait = (sheet, quadrant, label) => `<div class="portrait s${sheet} q${quadrant}" role="img" aria-label="${label}"></div>`;
  const top = (right, red = false) => `<div class="topline"><div class="brand">裏適性診断</div><span class="${red ? 'chapter' : 'meta-label'}">${right}</span></div>`;
  const footer = () => `<div class="ad-footer"><div class="footer-brand"><small>20問 / 16タイプ</small>裏適性診断</div><div class="fake-button">診断する</div></div>`;
  const cast = () => `<div class="cast">${portrait(1,0,'ローマの番長')}${portrait(0,0,'ぺこぺこ無双')}${portrait(1,1,'もちもち密偵')}${portrait(0,1,'不憫な忠犬')}</div>`;

  const assets = [
    {
      id: 'feed-01', title: '任務と評価', width: 1080, height: 1350, classes: 'feed-01',
      html: `${top('YOUR HIDDEN TALENT')}<div class="edge-rule"></div><h1 class="headline"><span>任務は完遂。</span><span>評価は</span><span>据え置き。</span></h1><div class="dossier-lines"></div><div class="quiet-stamp">MISSION COMPLETE</div>${portrait(0,1,'不憫な忠犬')}<div class="type-label"><small>YOUR SECRET TYPE</small>不憫な忠犬</div><div class="evaluation">能力は一軍。扱いは雑。</div>${footer()}`
    },
    {
      id: 'feed-02', title: '助かったの代償', width: 1080, height: 1350, classes: 'feed-02 dark',
      html: `${top('YOUR HIDDEN TALENT')}<h1 class="headline"><span>「助かった」の数だけ、</span><span>仕事が増える。</span></h1><div class="halo"></div>${portrait(1,1,'もちもち密偵')}<div class="notification n1"><i></i>これもお願い！</div><div class="notification n2"><i></i>ついでに…</div><div class="notification n3"><i></i>助かった！</div><div class="type-label">もちもち密偵</div>${footer()}`
    },
    {
      id: 'feed-03', title: 'まだ機密', width: 1080, height: 1350, classes: 'feed-03 dark',
      html: `${top('URATEKISEI')}<div class="vertical-rule"></div><div class="quiet-stamp">TOP SECRET</div><h1 class="headline"><span>その才能、</span><span>まだ機密。</span></h1><div class="type-count"><span><b>20</b> 問</span><span>×</span><span><b>16</b> タイプ</span></div>${cast()}${footer()}`
    },
    {
      id: 'carousel-01', title: '裏の顔', width: 1080, height: 1080, classes: 'carousel-01 square',
      html: `${top('01 / 05',true)}<div class="circle-motif"></div><h1 class="headline"><span>あなたの</span><span>裏の顔、</span><span>何タイプ？</span></h1>${cast()}<div class="carousel-strip"><span>20問 × 16タイプ</span><small>SWIPE TO DISCOVER</small></div>`
    },
    {
      id: 'carousel-02', title: 'もちもち密偵', width: 1080, height: 1080, classes: 'carousel-02 square',
      html: `${top('02 / 05',true)}<h1 class="headline"><span>もちもち</span><span>密偵。</span></h1><div class="quote-mark">“</div>${portrait(1,1,'もちもち密偵')}<p class="caption"><span>気が利く、で</span><span>片づけるには</span><span><strong>有能すぎる。</strong></span></p>`
    },
    {
      id: 'carousel-03', title: '不憫な忠犬', width: 1080, height: 1080, classes: 'carousel-03 square dark',
      html: `${top('03 / 05',true)}<div class="giant-ring"></div><h1 class="headline"><span>能力は一軍。</span><span>扱いは雑。</span></h1><div class="quiet-stamp">ACE IN THE SHADOWS</div>${portrait(0,1,'不憫な忠犬')}<div class="type-label">不憫な忠犬</div>`
    },
    {
      id: 'carousel-04', title: 'ローマの番長', width: 1080, height: 1080, classes: 'carousel-04 square red',
      html: `${top('04 / 05',true)}<h1 class="headline"><span>責任ばかりで、</span><span>権限が足りない。</span></h1><div class="big-bars"></div>${portrait(1,0,'ローマの番長')}<div class="type-label">ローマの番長</div>`
    },
    {
      id: 'carousel-05', title: '次の職場へ', width: 1080, height: 1080, classes: 'carousel-05 square dark',
      html: `${top('05 / 05',true)}<h1 class="headline"><span>次は、才能が</span><span>バレる職場へ。</span></h1>${cast()}<div class="final-cta"><strong>裏適性を診断する</strong><span>20問 / 16タイプ</span></div>`
    },
    {
      id: 'og', title: 'その才能、まだ機密。', width: 1200, height: 630, classes: 'og-card dark',
      html: `${top('YOUR HIDDEN TALENT')}<div class="og-glow"></div><h1 class="headline"><span>その才能、</span><span>まだ機密。</span></h1><div class="og-meta"><span><strong>20</strong> 問</span><span>×</span><span><strong>16</strong> タイプ</span></div><div class="og-cast">${portrait(1,0,'ローマの番長')}${portrait(0,0,'ぺこぺこ無双')}${portrait(1,1,'もちもち密偵')}</div>`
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
      return `<section class="creative-card"><a class="preview-stage ${asset.height === 1080 ? 'square-preview' : ''}" style="display:block" href="?asset=${asset.id}" aria-label="${asset.title}を開く">${renderArtboard(asset)}</a><div class="creative-info"><strong>${asset.title}</strong><div class="creative-links"><a href="?asset=${asset.id}" target="_blank" rel="noopener">表示</a><a href="../exports/${asset.id}.png" download>PNG</a></div></div></section>`;
    }
    app.innerHTML = `<div class="gallery"><header class="gallery-header"><div><span class="gallery-kicker">URATEKISEI / CREATIVE FILES</span><h1>広告クリエイティブ</h1></div><a class="gallery-home" href="../">診断を開く</a></header><section class="gallery-section"><h2>フィード<small>1080 × 1350</small></h2><div class="gallery-grid">${assets.filter(x => x.id.startsWith('feed')).map(card).join('')}</div></section><section class="gallery-section"><h2>カルーセル<small>1080 × 1080 / 5 CARDS</small></h2><div class="gallery-grid carousel-grid">${assets.filter(x => x.id.startsWith('carousel')).map(card).join('')}</div></section></div>`;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) entry.target.style.setProperty('--scale', entry.contentRect.width / 1080);
    });
    document.querySelectorAll('.preview-stage').forEach(stage => observer.observe(stage));
  }
  window.URA_AD_READY = Promise.all([
    document.fonts.ready,
    ...[0,1].map(index => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = `../assets/sprites/agents-${index}.webp`;
    }))
  ]).then(results => {
    const imagesReady = results.slice(1).every(Boolean);
    document.documentElement.dataset.assetsReady = String(imagesReady);
    document.documentElement.dataset.ready = 'true';
    return { imagesReady };
  });
})();
