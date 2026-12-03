#!/usr/bin/env node
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const sharp = require(process.env.SHARP_MODULE || 'sharp');

const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'exports');
const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:8788').replace(/\/$/, '');
const requestedIds = process.env.EXPORT_ASSETS ? process.env.EXPORT_ASSETS.split(',') : null;

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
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
    assert.equal(assets.filter(asset => asset.id !== 'og').length, 8, 'Expected eight Meta ad cards');
    for (const asset of assets.filter(asset => !requestedIds || requestedIds.includes(asset.id))) {
      await page.setViewportSize({ width: asset.width, height: asset.height });
      await page.goto(`${baseUrl}/ads/index.html?asset=${asset.id}`, { waitUntil: 'networkidle' });
      const ready = await page.evaluate(() => window.URA_AD_READY);
      assert.equal(ready.imagesReady, true, `${asset.id}: sprites not loaded`);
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
          headlineOverflow: Array.from(board.querySelectorAll('.headline span')).some(line => line.scrollWidth > bounds.width - line.getBoundingClientRect().left)
        };
      });
      assert.equal(state.width, asset.width, `${asset.id}: wrong artboard width`);
      assert.equal(state.height, asset.height, `${asset.id}: wrong artboard height`);
      assert.equal(state.overflow, false, `${asset.id}: page overflow`);
      assert.equal(state.headlineOverflow, false, `${asset.id}: headline clips horizontally`);
      assert.equal(state.copyOverflow, false, `${asset.id}: text exceeds artboard bounds`);
      assert.equal(state.fontLoaded, true, `${asset.id}: local Japanese font not loaded`);
      const filename = asset.id === 'og' ? 'og-image.png' : `${asset.id}.png`;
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
      const completeReport = assets.map(asset => ({ ...asset, file: `exports/${asset.id === 'og' ? 'og-image' : asset.id}.png` }));
      const adAssets = completeReport.filter(asset => asset.id !== 'og');
      const cacheBust = Date.now();
      const ogAsset = completeReport.find(asset => asset.id === 'og');
      const ogCard = `<section class="og"><header><strong>OG｜${ogAsset.title}</strong><small>1200 × 630</small></header><img src="${baseUrl}/${ogAsset.file}?v=${cacheBust}" alt="${ogAsset.title}"></section>`;
      const cards = adAssets.map(asset => `<section><header><strong>${asset.title}</strong><small>${asset.width} × ${asset.height}</small></header><img src="${baseUrl}/${asset.file}?v=${cacheBust}" alt="${asset.title}"></section>`).join('');
      await page.setViewportSize({ width: 1520, height: 1080 });
      await page.setContent(`<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>@font-face{font-family:JP;src:url('${baseUrl}/assets/fonts/NotoSansJP-Variable.woff2');font-weight:100 900}*{box-sizing:border-box}body{margin:0;background:#f4f3f0;color:#101010;font-family:JP,sans-serif;padding:36px 50px}h1{font-size:27px;margin:0 0 30px;padding-bottom:18px;border-bottom:3px solid #e60012;letter-spacing:-.045em}.grid{display:grid;grid-template-columns:repeat(4,340px);gap:32px 20px}.grid section{min-width:0}.grid header{height:48px;display:flex;flex-direction:column;justify-content:start;gap:3px}.grid strong{font-size:16px;line-height:1.25;letter-spacing:-.03em}.grid small{font:12px Arial,sans-serif;color:#666}.grid img{display:block;width:340px;height:auto;outline:1px solid #ddd}.og{margin-top:35px;width:720px}.og header{display:flex;flex-direction:column;gap:4px;margin-bottom:12px}.og strong{font-size:17px}.og small{font:12px Arial,sans-serif;color:#666}.og img{display:block;width:720px;height:auto;outline:1px solid #ddd}</style></head><body><h1>裏適性診断　広告案</h1><main class="grid">${cards}</main>${ogCard}</body></html>`, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images, image => image.decode()));
      });
      const contact = await page.screenshot({ fullPage: true, animations: 'disabled' });
      await sharp(contact).removeAlpha().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(path.join(outputDir, 'contact-sheet.png'));
      await fs.writeFile(path.join(outputDir, 'manifest.json'), JSON.stringify({ version: 3, assets: completeReport, contactSheet: 'exports/contact-sheet.png' }, null, 2) + '\n');
      const contactMetadata = await sharp(path.join(outputDir, 'contact-sheet.png')).metadata();
      process.stdout.write(`contact-sheet.png: ${contactMetadata.width} × ${contactMetadata.height}\n`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  process.stderr.write(`${error.stack || error}\n`);
  process.exitCode = 1;
});
