(function () {
  'use strict';

  const scene = (file, label, extra = '') => `<img class="scene ${extra}" src="../assets/ads-v5/${file}.webp?v=5" alt="${label}" width="1536" height="1024" decoding="sync">`;
  const brand = () => '<div class="brand">裏適職診断</div>';
  const diagnosis = () => '<p class="diagnosis-title">裏適職診断</p>';
  const issue = page => `<div class="comic-signature">${brand()}<span class="page-number">${page} / 5</span></div>`;
  const cta = label => `<div class="ad-cta"><span>${label}</span></div>`;
  const value = '<p class="value">20問｜強み3つ・向いている職種と理由</p>';
  const assets = [
    {
      id: 'feed-01', title: '転職したい。でも、何に？', width: 1080, height: 1350, classes: 'feed-01',
      html: `<h1 class="headline"><span>転職したい。</span><span class="accent">でも、何に？</span></h1>${diagnosis()}${scene('search', '自宅の机で次の仕事を考え、ノートの空白を前に手が止まる男性')}<p class="bridge thought">どの職種から、<br>探せばいい？</p><div class="conversion">${value}${cta('裏適職診断をはじめる')}${brand()}</div>`
    },
    {
      id: 'feed-02', title: '私の強みは、えーっと……。', width: 1080, height: 1350, classes: 'feed-02',
      html: `<h1 class="headline"><span>私の強みは、</span><span class="accent">えーっと……。</span></h1>${diagnosis()}${scene('strengths', '自分の強みを考え、白いノートの上でペンが止まる女性')}<p class="notebook-label">強み</p><p class="bridge">いつもの働き方、<br>何が強みになる？</p><div class="conversion"><p class="value">20問で、あなたの強み3つ。<br>向いている仕事と、その理由。</p>${cta('裏適職診断をはじめる')}${brand()}</div>`
    },
    {
      id: 'feed-03', title: 'どうしろと。', width: 1080, height: 1350, classes: 'feed-03 approved',
      html: '<img class="approved-image" src="../exports/feed-03.png?v=5" alt="どうしろと。自分で判断して。勝手に決めないで。あなたなら、どうする？ 20問で、強みと適職を診断。裏適性診断" width="1080" height="1350" decoding="sync">'
    },
    {
      id: 'carousel-01', title: '転職したい。でも、何ができる？', width: 1080, height: 1080, classes: 'carousel-01 square',
      html: `<h1 class="headline"><span>転職したい。</span><span class="accent">でも、何ができる？</span></h1>${diagnosis()}${scene('search', '次にどんな仕事ができるか考え、空白のノートを前に手が止まる男性')}${issue(1)}`
    },
    {
      id: 'carousel-02', title: 'やってきたのは、手配と確認ばかり。', width: 1080, height: 1080, classes: 'carousel-02 square',
      html: `${scene('coordination', '同じ男性が予定表と手配書を見比べ、日程や手配の抜けを確認している')}<span class="example-label">たとえば</span><h1 class="headline thought"><span>やってきたのは、</span><span>手配と確認ばかり。</span></h1>${issue(2)}`
    },
    {
      id: 'carousel-03', title: '日程・人・モノをつなぐ。それは、「段取り」の力。', width: 1080, height: 1080, classes: 'carousel-03 square',
      html: `${scene('recognition', '予定表と手配書を並べ、対応する行を指して顔を上げる同じ男性')}<p class="paper-label recognition-schedule">日程</p><p class="paper-label recognition-arrangement">手配</p><h1 class="headline"><span class="connection">日程・人・モノをつなぐ。</span><span class="recognition">それは、</span><span class="insight"><em>「段取り」</em>の力。</span></h1>${issue(3)}`
    },
    {
      id: 'carousel-04', title: 'その力が活きる仕事に、営業支援という候補。', width: 1080, height: 1080, classes: 'carousel-04 square',
      html: `<h1 class="headline"><span class="role-intro">その力が活きる仕事に、</span><span><em>営業支援</em>という候補。</span></h1>${scene('support', '同じ男性が受注書や在庫の確認、日程表をつなぐ仕事の使い道を想像する')}<p class="paper-label support-order">受注</p><p class="paper-label support-schedule">日程</p><p class="role-bridge">受注・在庫・日程をつなぐ仕事。</p>${issue(4)}`
    },
    {
      id: 'carousel-05', title: 'あなたの強みは、どの仕事で活きる？', width: 1080, height: 1080, classes: 'carousel-05 square',
      html: `<h1 class="headline"><span>あなたの強みは、</span><span class="accent">どの仕事で活きる？</span></h1>${diagnosis()}${scene('search', '自宅で次の仕事と自分の強みについて考える同じ男性')}<div class="conversion">${value}${cta('裏適職診断をはじめる')}${issue(5)}</div>`
    }
  ];

  window.URA_AD_ASSETS = assets.map(({ id, title, width, height }) => ({ id, title, width, height }));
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
    document.title = `${selected.title}｜裏適職診断`;
    app.innerHTML = renderArtboard(selected, 'creative-artboard');
    document.documentElement.dataset.asset = selected.id;
  } else {
    const card = asset => `<section class="creative-card"><a class="preview-stage ${asset.height === 1080 ? 'square-preview' : ''}" data-width="${asset.width}" href="?asset=${asset.id}&v=5" aria-label="${asset.title}を開く">${renderArtboard(asset)}</a><div class="creative-info"><strong>${asset.id === 'feed-03' ? '<span class="asset-status">採用済み</span>' : ''}${asset.title}</strong><div class="creative-links"><a href="?asset=${asset.id}&v=5" target="_blank" rel="noopener">拡大</a><a href="../exports/${asset.id}.png?v=5" download>PNG</a></div></div></section>`;
    app.innerHTML = `<div class="gallery"><header class="gallery-header"><div><span class="gallery-brand">裏適職診断</span><h1>広告素材</h1></div><a class="gallery-home" href="../">診断を開く</a></header><nav class="gallery-nav" aria-label="広告の種類"><a href="#feed">フィード</a><a href="#carousel">カルーセル</a></nav><section id="feed" class="gallery-section"><h2>フィード<small>1080 × 1350</small></h2><div class="gallery-grid">${assets.filter(asset => asset.id.startsWith('feed')).map(card).join('')}</div></section><section id="carousel" class="gallery-section"><h2>カルーセル<small>1080 × 1080 / 全5枚</small></h2><div class="gallery-grid carousel-grid">${assets.filter(asset => asset.id.startsWith('carousel')).map(card).join('')}</div></section></div>`;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) entry.target.style.setProperty('--scale', entry.contentRect.width / Number(entry.target.dataset.width));
    });
    document.querySelectorAll('.preview-stage').forEach(stage => observer.observe(stage));
  }
  window.URA_AD_READY = Promise.all([
    document.fonts.ready,
    ...Array.from(document.images, image => image.decode().then(() => true, () => false))
  ]).then(results => {
    const imagesReady = results.slice(1).every(Boolean);
    document.documentElement.dataset.assetsReady = String(imagesReady);
    document.documentElement.dataset.ready = 'true';
    return { imagesReady };
  });
})();
