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
