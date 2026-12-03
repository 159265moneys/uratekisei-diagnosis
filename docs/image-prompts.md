# Character sprite prompts

## Revision 2 — Japanese gekiga

User rejected the first illustrated style. Revision 2 is newly drawn Japanese adult gekiga manga: black ink, white skin highlights, controlled screentone and fine hatching, natural adult head/shoulder proportions, sparse red accessory accents only. This is not a recoloring of the earlier art.

Proof sheet: `assets/sprites/agents-v2-1.png` / `.webp`, generated from scratch with the exact prompt preserved in `assets/source/new-v2-proof-prompt.txt`. The older illustration and the provided movie-page screenshot were inspected for identifying props and monochrome adult ensemble mood; neither was supplied as an image-generation reference. No actor photographs were traced.

Preserved identifying elements: mature long-faced detective with heavy eyebrows and jacket; stocky helper with tied hair and smartphone; spectacles and laptop; slim suit and watchful sideways glance. Changed anatomy, eyes, skin, shading and linework throughout.

Generated proof: 1254 × 1254 px RGBA; four 627 × 627 px cells. WebP uses quality 82 and alpha quality 100. The PNG is byte-identical to the native tool image, verified by byte count and FNV hash. A local `view_image` rendering issue can display this transparent monochrome file too dark; native image output is correct. Verify actual browser output as part of final page QA.

### Revision 2 completion

- The approved proof was used only as a drawing-style reference for the remaining three sheets. Exact prompts are `assets/source/new-v2-agents-0-prompt.txt`, `new-v2-agents-2-prompt.txt`, and `new-v2-agents-3-prompt.txt`.
- After review, sheet 1 bottom-left character was edited with image_gen into a round-faced, worried Japanese technician in his thirties, with shorter nose, drooping eyes, spectacles and rounded shoulders. Other three characters were preserved. The red laptop tag was removed. Exact edit prompt: `assets/source/new-v2-sheet1-edit-prompt.txt`.
- Final deliverables: `assets/sprites/agents-v2-0` through `agents-v2-3`, each in PNG, WebP and AVIF. All are 1254 × 1254 and retain alpha.
- Each of the four final PNG sheets was visually inspected. Character age, silhouette and face shape vary deliberately. All generated source images, including the sheet 1 pre-edit proof, are retained.
- Compression compares WebP quality 75/82 (alpha 100) and AVIF quality 55/60 (effort 6, 4:4:4). Selected delivery is **AVIF 60** with **WebP 82** fallback: the two initial hero sheets total **323,394 bytes**, below the 400 KB target. After the final identity edit, the four AVIF sheets total **643,978 bytes**.
- Visual comparison on the revised sheet 1: AVIF 55 softens fine facial and clothing screentones slightly; AVIF 60 preserves them better while remaining within the loading target. WebP 82 retains slightly more fine pen texture than 75. Eyes, hands, hair shapes and outlines remain clearly legible in the selected encodes. AVIF files were decoded to PNG for inspection because `view_image` does not accept AVIF directly.
- No pixel content was edited programmatically. Only format encoding/decoding was used after image_gen.

| Sheet | WebP 75 bytes | WebP 82 bytes | AVIF 55 bytes | AVIF 60 bytes |
|---|---:|---:|---:|---:|
| 0 | 232220 | 279068 | 131473 | 160236 |
| 1 | 252800 | 304268 | 133659 | 163158 |
| 2 | 217002 | 262402 | 117210 | 143242 |
| 3 | 259670 | 312242 | 147368 | 177342 |

### Final detailed artwork corrections

- Dedicated advertising detail: `assets/sprites/mochi-phone-detail.png`, `.webp` and `.avif`. Freshly drawn, not enlarged from a cell. The reference was sheet 1's top-right helper, preserving work jacket, black shirt, smartphone and stocky hands. It shows neck base/shoulders to waist with head and face out of frame. Hand anatomy was checked: two wrists, fingers wrap naturally around the phone, thumbs occlude on its screen side. 1254 × 1254 RGBA; WebP 82 = 526110 bytes, AVIF 60 = 269467 bytes. Exact prompt: `assets/source/new-v2-mochi-detail-prompt.txt`.
- Shared-face concept corrected: sheet 2 top-right now shares the face outline, mature eye/nose shapes, forehead creases, mouth proportions and side-parted hairstyle of sheet 0 top-left. A warmer confident expression, black shirt, red scarf and hand-over-chest pose distinguish the role. Other sheet 2 characters and the 2 × 2 geometry remain preserved. Source sheets were visually inspected, then a local identity edit was performed with image_gen using both sheets as named target/reference. Exact prompt: `assets/source/new-v2-sheet2-identity-prompt.txt`; final source: `assets/source/new-v2-agents-2-final.png`. Common facial identity was visually confirmed in the native result.
- All delivery encodes and `assets/sprites/manifest-v2.json` were updated after this final sheet 2 correction.

### Dedicated hero ensemble

- A new coherent four-person group was drawn for the hero, rather than assembling four existing bust cutouts. References: sheet 0 top-left/top-right and sheet 1 top-left/top-right for the four established identities and clothing only.
- Original drawing: `assets/source/new-v2-hero-gekiga-original.png`; exact prompt: `assets/source/new-v2-hero-gekiga-prompt.txt`.
- Delivery candidate: `assets/sprites/hero-gekiga.png`, `.webp`, `.avif`, native **1536 × 1024** with alpha. WebP quality 84 / alpha quality 100 = **373432 bytes**; AVIF quality 63, effort 6, 4:4:4 = **223916 bytes**.
- Composition: modest central office worker leans forward hugging a folder and looks subtly toward the viewer; tall detective behind left scans outward; stocky helper in the left foreground looks at his phone; the young agent behind right turns his body away and glances over his shoulder. Heads and shoulders are staggered, all four faces remain visible, no repeated arms-crossed poses. Sparse red is confined to the central tie.
- Visual QA confirmed consistent Japanese gekiga linework and the established identities. The framing is tighter than a full knee-up group, ending around waist/thigh level; the site owner reviews this composition before adoption.
- Exterior alpha checked at corners and between figures (sample points all alpha 0). Native preview can show the extraction source's gray backdrop, but delivered file exterior is transparent. No backdrop was removed programmatically.
- A further image_gen background-extraction edit was generated at the reviewer's request (`assets/source/new-v2-hero-gekiga-extracted.png`, exact prompt `new-v2-hero-extraction-prompt.txt`). Both original and edited assets were then rendered in an actual Chromium browser over pure white. Neither showed a gray halo: upper center, figure gaps and exterior were clean white. The apparent gray backdrop was caused by the image preview showing RGB values in transparent regions. The original is preferred to preserve faces and ink lines without generative drift. Browser evidence: `new-v2-hero-white-qa-original.png` and `new-v2-hero-white-qa-extracted.png`.
- Final original WebP and AVIF were also decoded by Chromium on white and captured as `new-v2-hero-white-qa-webp.png` / `new-v2-hero-white-qa-avif.png`; both loaded at 1536 × 1024 with clean negative space.

Mode: built-in `image_gen` (transparent background). Original fictional character illustrations. No external reference images.

## Delivery and verification

- Four generated originals: `assets/source/agents-0-original.png` through `agents-3-original.png`.
- PNG sprite sheets: `assets/sprites/agents-0.png` through `agents-3.png`.
- Web delivery copies: `assets/sprites/agents-0.webp` through `agents-3.webp`, re-encoded with `cwebp -q 88 -alpha_q 100 -m 6`; alpha retained and pixel dimensions unchanged.
- Every sheet is 1254 × 1254 px, RGBA, a 2 × 2 layout with 627 × 627 px cells.
- Reading order: top left, top right, bottom left, bottom right.
- Visual QA: all four local PNGs opened with `view_image`; four distinct, separate portraits on each sheet, no labels or background artwork. Texture and faction rim lighting are consistent.
- PNG structure and transparency verified: zero-alpha background accounts for 38–50% of every sheet; all files have partial-alpha edges.
- No image content was edited programmatically. Originals are preserved; WebP encoding is for web delivery only.

## agents-0.png

```text
Use case: stylized-concept.
Asset type: production character sprite atlas for a Japanese career-personality website.
Primary request: A square 2048-by-2048 transparent PNG with EXACTLY FOUR separate waist-up character cutouts arranged in an exact equal 2 by 2 grid. Each invisible quadrant is 1024x1024. Each character is centered within its own quadrant and completely confined to it with transparent padding on all sides, especially a generous transparent cross gutter. No character overlaps or touches another cell. No text, letters, numbers, border, logos, emblems, watermarks, scenery, discs, frames, floor, or background.
Style: beautifully hand-painted editorial graphic-novel character figurines; slightly caricatured 2.5-head proportions, large expressive faces, convincing adult anatomy, sculpted chunky hair, crisp die-cut silhouettes, visible subtle gouache brush texture, cinematic ivory skin highlights, deep charcoal shadows, strong colored rim light. Refined and funny, premium collectible figurines, not anime, not photo, not pixel art. Consistent eye level three-quarter waist-up framing and physical scale for all four figures. Warm natural skin tones. Original fictional spy-office archetypes. All stand or sit with self-contained arms and props, no guns or weapons.
Transparency: truly transparent alpha around every figure, not a checkerboard drawn into image.
Color palette: charcoal suits, warm ivory highlights, PURPLE-violet rim lighting.
Top left: polite slightly meek middle-aged East Asian businessman, neat black side-parted hair, narrow smiling eyes, humble small smile, dark charcoal suit and off-white shirt, thin muted red tie, slightly bowed posture holding a slim black document folder.
Top right: handsome young East Asian male field agent, short straight black hair, strong jaw, tired yet loyal expression, fitted black tactical jacket without insignia, folded arms, subtly battered-looking but NO injuries, like a talented junior frustrated with his boss.
Bottom left: formidable mature East Asian woman commander, short black bob hair, severe attentive expression, charcoal structured blazer over black blouse, a small plain folder tucked under her arm, one hand resting on waist.
Bottom right: older East Asian man with round genial face, receding short silver-black hair, warm deceptive smile and clever eyes, navy business suit and light shirt, hands loosely joined in front, experienced advisor.
```

## agents-1.png

```text
Use case: stylized-concept.
Asset type: production character sprite atlas for a Japanese career-personality website.
Primary request: A square 2048-by-2048 transparent PNG with EXACTLY FOUR separate waist-up character cutouts arranged in an exact equal 2 by 2 grid. Each invisible quadrant is 1024x1024. Each character is centered within its own quadrant and completely confined to it with transparent padding on all sides, especially a generous transparent cross gutter. No character overlaps or touches another cell. No text, letters, numbers, border, logos, emblems, watermarks, scenery, discs, frames, floor, or background.
Style: beautifully hand-painted editorial graphic-novel character figurines; slightly caricatured 2.5-head proportions, large expressive faces, convincing adult anatomy, sculpted chunky hair, crisp die-cut silhouettes, visible subtle gouache brush texture, cinematic ivory skin highlights, deep charcoal shadows, strong colored rim light. Refined and funny, premium collectible figurines, not anime, not photo, not pixel art. Consistent eye level three-quarter waist-up framing and physical scale for all four figures. Warm natural skin tones. Original fictional spy-office archetypes. All stand or sit with self-contained arms and props, no guns or weapons.
Transparency: truly transparent alpha around every figure, not a checkerboard drawn into image.
Color palette: charcoal, muted tan and navy clothing, warm ivory highlights, COBALT BLUE rim lighting.
Top left: very tall broad-shouldered Mediterranean-looking middle-aged man with long angular face, deep-set eyes, thick dark eyebrows, dark short hair brushed back, short rugged full beard, black open coat and tan open-collar shirt, formidable but protective boss with folded arms.
Top right: lovable very round chubby Central Asian man, warm rounded face, dark hair tied in a tiny top bun, gentle slightly shy smile, chunky blue-and-tan field jacket, holding a smartphone upright in front of his chest, incredibly competent helper.
Bottom left: young East Asian male computer expert with rectangular spectacles, shaggy black hair, focused round face, dark zip hoodie, holding open small black laptop, mildly awkward yet bright expression.
Bottom right: elegant tall lean young East Asian male investigator in well-fitting charcoal business suit and open-collar white shirt, sharply side-parted dark hair, alert sideways glance, long proportions but same portrait scale, one hand straightening sleeve.
```

## agents-2.png

```text
Use case: stylized-concept.
Asset type: production character sprite atlas for a Japanese career-personality website.
Primary request: A square 2048-by-2048 transparent PNG with EXACTLY FOUR separate waist-up character cutouts arranged in an exact equal 2 by 2 grid. Each invisible quadrant is 1024x1024. Each character is centered within its own quadrant and completely confined to it with transparent padding on all sides, especially a generous transparent cross gutter. No character overlaps or touches another cell. No text, letters, numbers, border, logos, emblems, watermarks, scenery, discs, frames, floor, or background.
Style: beautifully hand-painted editorial graphic-novel character figurines; slightly caricatured 2.5-head proportions, large expressive faces, convincing adult anatomy, sculpted chunky hair, crisp die-cut silhouettes, visible subtle gouache brush texture, cinematic ivory skin highlights, deep charcoal shadows, strong colored rim light. Refined and funny, premium collectible figurines, not anime, not photo, not pixel art. Consistent eye level three-quarter waist-up framing and physical scale for all four figures. Warm natural skin tones. Original fictional spy-office archetypes. All stand or sit with self-contained arms and props, no guns or weapons.
Transparency: truly transparent alpha around every figure, not a checkerboard drawn into image.
Color palette: black clothing and warm ivory highlights, AMBER GOLD rim lighting.
Top left: elegant commanding middle-aged East Asian woman with very long single thick black braid draped over one shoulder, black high-collar tailored outfit, raised chin and calm piercing eyes, one hand holding narrow dark folder, silent authority.
Top right: middle-aged East Asian man with slick black side-parted hair, small warm eyes and intense enthusiastic smile, dark satin shirt, wine-red silk scarf, one hand over chest, ardent loyal attention; clearly adult and human.
Bottom left: muscular rugged East Asian male operative with close-cropped black hair, short stubble, square jaw, strong neck, dark canvas utility jacket without badges, one hand on hip, confident decisive expression.
Bottom right: serious bald East Asian man with athletic stocky build, black technical utility jacket with subtle pockets but no insignia, arms crossed, placid unreadable face, the quiet professional.
```

## agents-3.png

```text
Use case: stylized-concept.
Asset type: production character sprite atlas for a Japanese career-personality website.
Primary request: A square 2048-by-2048 transparent PNG with EXACTLY FOUR separate waist-up character cutouts arranged in an exact equal 2 by 2 grid. Each invisible quadrant is 1024x1024. Each character is centered within its own quadrant and completely confined to it with transparent padding on all sides, especially a generous transparent cross gutter. No character overlaps or touches another cell. No text, letters, numbers, border, logos, emblems, watermarks, scenery, discs, frames, floor, or background.
Style: beautifully hand-painted editorial graphic-novel character figurines; slightly caricatured 2.5-head proportions, large expressive faces, convincing adult anatomy, sculpted chunky hair, crisp die-cut silhouettes, visible subtle gouache brush texture, cinematic ivory skin highlights, deep charcoal shadows, strong colored rim light. Refined and funny, premium collectible figurines, not anime, not photo, not pixel art. Consistent eye level three-quarter waist-up framing and physical scale for all four figures. Warm natural skin tones. Original fictional spy-office archetypes. All stand or sit with self-contained arms and props, no guns or weapons.
Transparency: truly transparent alpha around every figure, not a checkerboard drawn into image.
Color palette: earthy and navy clothing, warm ivory highlights, DEEP JADE GREEN rim lighting.
Top left: imposing wise older East Asian patriarch with shoulder-length swept-back silver-gray hair and full gray beard, deep navy desert robe, calm majestic fatherly expression, large hands held at waist.
Top right: youthful fair-skinned East Asian male adult with short dark bangs, pristine off-white desert robe with understated gold edging, arms folded high and slight indignant pout, elegant pampered young leader, no crown.
Bottom left: dignified older East Asian male advisor, short neat gray hair, amber-tinted small sunglasses, brown tailored jacket and tan shirt, reserved kind smile, one hand supporting elbow and other at chin.
Bottom right: burly intimidating big man with long dark hair and thick full beard, earth-tone rugged work clothes, unexpectedly kind eyes, carefully holding a plain small ceramic mug with both hands, soft caring energy.
```
