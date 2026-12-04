"""Build only the advertising font; landing-page font assets stay unchanged."""
from pathlib import Path
from fontTools import subset

root = Path(__file__).resolve().parents[1]
text = ''.join(path.read_text() for path in (root / 'ads').glob('*') if path.suffix in {'.html', '.js'})
text += (root / 'scripts/export-ads.cjs').read_text()
text += ''.join(chr(code) for code in range(32, 127))
options = subset.Options()
options.flavor = 'woff2'
font = subset.load_font(str(root / 'assets/source/NotoSansJP.ttf'), options)
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)
destination = root / 'assets/fonts/NotoSansJP-Ads-v4.woff2'
subset.save_font(font, str(destination), options)
print(f'{destination.name}: {destination.stat().st_size:,} bytes')
