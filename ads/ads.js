(function () {
  'use strict';

  const scene = (file, label, extra = '') => `<img class="scene ${extra}" src="../assets/ads-v4/${file}.webp" alt="${label}" width="1536" height="1024" decoding="sync">`;
  const brand = () => '<div class="brand">裏適性診断</div>';
  const issue = page => `<div class="comic-signature">${brand()}<span class="page-number">${page} / 5</span></div>`;
  const cta = (label = '20問で、裏適性を診断') => `<div class="ad-cta">${label}</div>`;
  const assets = [
    {
      id: 'feed-01', title: '説明は機密。締切は本日。', width: 1080, height: 1350, classes: 'feed-01',
      html: `<h1 class="headline"><span>説明は機密。</span><span class="accent">締切は本日。</span></h1>${scene('briefing', '巨大な黒塗りの指令書を渡され、絶句する若手社員')}<div class="paper-stamp">本日中</div><p class="speech briefing-reply">……で、何を？</p><div class="briefing-conversion"><p class="bridge">あなたなら、どうする？</p>${cta('20問で、強みと適職を診断')}${brand()}</div>`
    },
    {
      id: 'feed-02', title: '休んだら、正体がバレた。', width: 1080, height: 1350, classes: 'feed-02',
      html: `<h1 class="headline"><span class="absence-intro">休んだら、</span><span class="absence-reveal">正体がバレた。</span></h1>${scene('absent', '一人の社員の空席を囲み、仕事が止まって困る同僚たち')}<div class="absence-notice">本日休暇</div><p class="bridge">その段取り力、どんな仕事で活きる？</p>${cta()}${brand()}`
    },
    {
      id: 'feed-03', title: 'どうしろと。', width: 1080, height: 1350, classes: 'feed-03 dark',
      html: `<h1 class="headline">どうしろと。</h1>${scene('contradiction', '一人の上司が、部下に矛盾した指示を出す')}<p class="speech order-first">自分で<br>判断して。</p><p class="speech order-second">勝手に<br>決めないで。</p><p class="bridge">あなたなら、どうする？</p>${cta('20問で、強みと適職を診断')}${brand()}`
    },
    {
      id: 'carousel-01', title: '定時で帰る、あの人の正体。', width: 1080, height: 1080, classes: 'carousel-01 square',
      html: `${scene('leave', '淡々と退社する社員と、その背中を不思議そうに見送る同僚')}<h1 class="headline"><span>定時で帰る、</span><span class="accent">あの人の正体。</span></h1>${issue(1)}`
    },
    {
      id: 'carousel-02', title: '明日の資料、昨日できてます。', width: 1080, height: 1080, classes: 'carousel-02 square',
      html: `${scene('report', '資料を頼もうとした同僚へ、完成済みの書類を差し出す社員')}<p class="speech report-request">明日の資料、<br>お願い！</p><p class="speech report-reply">昨日できてます。</p>${issue(2)}`
    },
    {
      id: 'carousel-03', title: 'みんなが頼む前に。', width: 1080, height: 1080, classes: 'carousel-03 square',
      html: `<h1 class="headline">会議室も。日程も。資料も。</h1>${scene('preparation', '会議室を整え、予定を調整し、資料を揃える社員の三つの仕事')}<p class="preparation-reveal">みんなが頼む前に。</p>${issue(3)}`
    },
    {
      id: 'carousel-04', title: 'そして、休暇の日。', width: 1080, height: 1080, classes: 'carousel-04 square',
      html: `<h1 class="headline">そして、<span class="accent">休暇の日。</span></h1>${scene('absent', '空席を前に、止まった仕事を抱えて困る同僚たち')}<div class="absence-notice">本日休暇</div><p class="absence-revelation">この人が<br>やってたのか。</p>${issue(4)}`
    },
    {
      id: 'carousel-05', title: 'あなたが休んだら、何が止まる？', width: 1080, height: 1080, classes: 'carousel-05 square dark',
      html: `<h1 class="headline"><span>あなたが</span><span>休んだら、</span><span class="accent">何が止まる？</span></h1><p class="final-bridge">20問で、隠れた強みと適職を診断。</p>${cta('診断する')}${issue(5)}`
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
    document.title = `${selected.title}｜裏適性診断`;
    app.innerHTML = renderArtboard(selected, 'creative-artboard');
    document.documentElement.dataset.asset = selected.id;
  } else {
    const card = asset => `<section class="creative-card"><a class="preview-stage ${asset.height === 1080 ? 'square-preview' : ''}" data-width="${asset.width}" href="?asset=${asset.id}" aria-label="${asset.title}を開く">${renderArtboard(asset)}</a><div class="creative-info"><strong>${asset.title}</strong><div class="creative-links"><a href="?asset=${asset.id}" target="_blank" rel="noopener">拡大</a><a href="../exports/${asset.id}.png?v=4" download>PNG</a></div></div></section>`;
    app.innerHTML = `<div class="gallery"><header class="gallery-header"><div><span class="gallery-brand">裏適性診断</span><h1>広告素材</h1></div><a class="gallery-home" href="../">診断を開く</a></header><nav class="gallery-nav" aria-label="広告の種類"><a href="#feed">フィード</a><a href="#carousel">カルーセル</a></nav><section id="feed" class="gallery-section"><h2>フィード<small>1080 × 1350</small></h2><div class="gallery-grid">${assets.filter(asset => asset.id.startsWith('feed')).map(card).join('')}</div></section><section id="carousel" class="gallery-section"><h2>カルーセル<small>1080 × 1080 / 全5枚</small></h2><div class="gallery-grid carousel-grid">${assets.filter(asset => asset.id.startsWith('carousel')).map(card).join('')}</div></section></div>`;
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
