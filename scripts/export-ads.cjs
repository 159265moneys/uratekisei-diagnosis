#!/usr/bin/env node
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const sharp = require(process.env.SHARP_MODULE || 'sharp');

const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'exports');
const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:8788').replace(/\/$/, '');
const requestedIds = process.env.EXPORT_ASSETS ? process.env.EXPORT_ASSETS.split(',') : null;
const approvedFeed = {
  id: 'feed-03',
  file: path.join(outputDir, 'feed-03.png'),
  sha256: 'ae77605b612b4d4601bda4215639c26ed9f43e898b0af022fe9299be21a039e1'
};

async function verifyApprovedFeed() {
  const bytes = await fs.readFile(approvedFeed.file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), approvedFeed.sha256, 'Approved feed-03 must remain byte-identical');
  const metadata = await sharp(bytes).metadata();
  assert.equal(metadata.width, 1080, 'Approved feed-03: wrong width');
  assert.equal(metadata.height, 1350, 'Approved feed-03: wrong height');
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  await verifyApprovedFeed();
  let browser;
  try {
    browser = await chromium.launch(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH, headless: true }
      : { headless: true });
  } catch (chromeError) {
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      throw chromeError;
    }
  }
  const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const report = [];
  try {
    await page.goto(`${baseUrl}/ads/index.html?asset=feed-01`, { waitUntil: 'networkidle' });
    const assets = await page.evaluate(() => window.URA_AD_ASSETS);
    assert.equal(assets.length, 8, 'Expected exactly eight Meta ad cards');
    assert.deepEqual(assets.map(asset => asset.id), ['feed-01', 'feed-02', 'feed-03', 'carousel-01', 'carousel-02', 'carousel-03', 'carousel-04', 'carousel-05']);
    if (requestedIds) assert.equal(requestedIds.every(id => assets.some(asset => asset.id === id)), true, 'Unknown export asset requested');
    for (const asset of assets.filter(asset => !requestedIds || requestedIds.includes(asset.id))) {
      // This entry displays the accepted PNG. Never screenshot it back into itself.
      if (asset.id === approvedFeed.id) {
        await verifyApprovedFeed();
        report.push({ ...asset, file: 'exports/feed-03.png' });
        process.stdout.write('feed-03.png: preserved approved PNG (1080 × 1350)\n');
        continue;
      }
      await page.setViewportSize({ width: asset.width, height: asset.height });
      await page.goto(`${baseUrl}/ads/index.html?asset=${asset.id}&v=5`, { waitUntil: 'networkidle' });
      const ready = await page.evaluate(() => window.URA_AD_READY);
      assert.equal(ready.imagesReady, true, `${asset.id}: scene images not loaded`);
      const state = await page.evaluate(async () => {
        await document.fonts.load('900 108px "Noto Sans JP"');
        await document.fonts.ready;
        const board = document.getElementById('creative-artboard');
        const bounds = board.getBoundingClientRect();
        const walker = document.createTreeWalker(board, NodeFilter.SHOW_TEXT);
        const copyBounds = [];
        while (walker.nextNode()) {
          if (!walker.currentNode.textContent.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(walker.currentNode);
          for (const rect of range.getClientRects()) copyBounds.push(rect);
        }
        return {
          copyOverflow: copyBounds.some(rect => rect.left < bounds.left - 1 || rect.right > bounds.right + 1 || rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1),
          width: bounds.width,
          height: bounds.height,
          overflow: document.documentElement.scrollWidth > innerWidth,
          fontLoaded: Array.from(document.fonts).some(face => face.family.replaceAll('"','') === 'Noto Sans JP' && face.status === 'loaded'),
          scenes: Array.from(board.querySelectorAll('.scene'), image => ({ file: new URL(image.src).pathname, loaded: image.complete && image.naturalWidth > 0 }))
        };
      });
      assert.equal(state.width, asset.width, `${asset.id}: wrong artboard width`);
      assert.equal(state.height, asset.height, `${asset.id}: wrong artboard height`);
      assert.equal(state.overflow, false, `${asset.id}: page overflow`);
      assert.equal(state.copyOverflow, false, `${asset.id}: text exceeds artboard bounds`);
      assert.equal(state.fontLoaded, true, `${asset.id}: local Japanese font not loaded`);
      assert.equal(state.scenes.every(scene => scene.loaded), true, `${asset.id}: incomplete scene images`);
      const filename = `${asset.id}.png`;
      const filePath = path.join(outputDir, filename);
      const screenshot = await page.locator('#creative-artboard').screenshot({ animations: 'disabled' });
      await sharp(screenshot).removeAlpha().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(filePath);
      const metadata = await sharp(filePath).metadata();
      assert.equal(metadata.width, asset.width);
      assert.equal(metadata.height, asset.height);
      report.push({ ...asset, file: `exports/${filename}` });
      process.stdout.write(`${filename}: ${metadata.width} × ${metadata.height}\n`);
    }
    assert.deepEqual(errors, [], 'Browser runtime errors');
    if (!requestedIds || process.env.REFRESH_CONTACT === '1') {
      const completeReport = assets.map(asset => ({ ...asset, file: `exports/${asset.id}.png` }));
      const cacheBust = Date.now();
      const cards = prefix => completeReport.filter(asset => asset.id.startsWith(prefix)).map(asset => `<section><header><strong>${asset.title}</strong></header><img src="${baseUrl}/${asset.file}?v=${cacheBust}" alt="${asset.title}"></section>`).join('');
      await page.setViewportSize({ width: 1620, height: 1080 });
      await page.setContent(`<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>@font-face{font-family:JP;src:url('${baseUrl}/assets/fonts/NotoSansJP-Ads-v5.woff2');font-weight:100 900}*{box-sizing:border-box}body{margin:0;background:#f4f3f0;color:#101010;font-family:JP,sans-serif;padding:36px 40px 44px}h1{font-size:30px;margin:0 0 26px;padding-bottom:18px;border-bottom:3px solid #e60012;letter-spacing:-.045em}h2{font-size:21px;letter-spacing:-.035em;margin:0 0 12px}h2 small{font:14px Arial,sans-serif;margin-left:16px;color:#666}.grid{display:grid;grid-template-columns:repeat(3,500px);gap:20px}.grid.carousel{grid-template-columns:repeat(5,292px);gap:20px;margin-bottom:0}.carousel-title{margin-top:34px}.grid section{min-width:0}.grid header{height:35px;display:flex;align-items:start}.grid strong{font-size:18px;line-height:1.3;letter-spacing:-.04em}.grid.carousel header{height:46px}.grid.carousel strong{font-size:15px}.grid img{display:block;width:100%;height:auto;outline:1px solid #d2d2cf}</style></head><body><h1>裏適職診断　広告クリエイティブ</h1><h2>フィード<small>1080 × 1350</small></h2><main class="grid">${cards('feed')}</main><h2 class="carousel-title">カルーセル<small>1080 × 1080 / 5枚</small></h2><div class="grid carousel">${cards('carousel')}</div></body></html>`, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images, image => image.decode()));
      });
      const contact = await page.screenshot({ fullPage: true, animations: 'disabled' });
      await sharp(contact).removeAlpha().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(path.join(outputDir, 'contact-sheet.png'));
      await fs.writeFile(path.join(outputDir, 'manifest.json'), JSON.stringify({ version: 5, assets: completeReport, contactSheet: 'exports/contact-sheet.png', preservedAssets: [{ id: approvedFeed.id, sha256: approvedFeed.sha256 }] }, null, 2) + '\n');
      const contactMetadata = await sharp(path.join(outputDir, 'contact-sheet.png')).metadata();
      process.stdout.write(`contact-sheet.png: ${contactMetadata.width} × ${contactMetadata.height}\n`);
    }
  } finally {
    await browser.close();
    await verifyApprovedFeed();
  }
}

main().catch(error => {
  process.stderr.write(`${error.stack || error}\n`);
  process.exitCode = 1;
});
