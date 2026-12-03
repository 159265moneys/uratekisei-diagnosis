"""Generate the licensed local Japanese font subset from all visible source copy."""
from pathlib import Path
from fontTools import subset

root = Path(__file__).resolve().parents[1]
text = ''.join(path.read_text() for path in root.glob('*.html'))
text += ''.join(path.read_text() for path in root.glob('*.js'))
text += ''.join(path.read_text() for path in (root / 'ads').glob('*.js'))
text += ''.join(path.read_text() for path in (root / 'ads').glob('*.html'))
text += ''.join(chr(i) for i in range(32, 127))
text += '準備中連携閉終了再開丸解詳細適職年収求人比較表全部無料登録結果この自分診断仕事裏才能何者質問そう思うわないどちらでも完了戻るつとコピーしました'
options = subset.Options()
options.flavor = 'woff2'
font = subset.load_font(str(root / 'assets/source/NotoSansJP.ttf'), options)
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)
dest = root / 'assets/fonts/NotoSansJP-Variable.woff2'
subset.save_font(font, str(dest), options)
print(f'{dest.name}: {dest.stat().st_size:,} bytes')

# Only the first-view copy loads initially; other Japanese glyphs load on demand.
critical = '履歴書は、表の顔。仕事のクセで、正体がわかる。裏適性診断全20問16タイプをはじめ再開する無料・登録不要自己理解のためのエンタメ診断'
critical += 'メインへ' + ''.join(chr(i) for i in range(32, 127))
font = subset.load_font(str(root / 'assets/source/NotoSansJP.ttf'), options)
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=critical)
subsetter.subset(font)
critical_dest = root / 'assets/fonts/NotoSansJP-Critical.woff2'
subset.save_font(font, str(critical_dest), options)
css_path = root / 'style.css'
css = css_path.read_text()
if '/* critical-font-start */' in css:
    start = css.index('/* critical-font-start */')
    end = css.index('/* critical-font-end */') + len('/* critical-font-end */')
    css = css[:start] + css[end:]
ranges = ','.join(f'U+{ord(char):X}' for char in sorted(set(critical)))
face = "@font-face{font-family:'Noto Sans JP';src:url('assets/fonts/NotoSansJP-Critical.woff2') format('woff2');font-style:normal;font-weight:100 900;font-display:swap;unicode-range:" + ranges + "}"
position = css.index('\n')
css = css[:position] + '\n/* critical-font-start */\n' + face + '\n/* critical-font-end */' + css[position:]
css_path.write_text(css)
print(f'{critical_dest.name}: {critical_dest.stat().st_size:,} bytes')
