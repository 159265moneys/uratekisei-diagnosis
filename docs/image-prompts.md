# Character sprite prompts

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
