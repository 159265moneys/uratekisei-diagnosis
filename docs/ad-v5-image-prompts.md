# 広告 v5 — 画像生成プロンプト

制作日: 2026-12-04。実行方式: built-in `image_gen`。保存先: `assets/ads-v5/`。
コピー・UIは画像へ焼き込まずHTML側で合成する。PNG原本とWebP品質88を納品する。

## 1. search

出力: `search.png` / `search.webp`。新規生成。男性Aのidentity基準。

```text
Use case: ads-marketing
Asset type: a single narrative illustration asset for a Japanese career self-understanding advertisement. Generate the scene only; typography will be composed separately.
Primary request: An ordinary Japanese office worker in his early thirties sits at his home desk at night, trying to begin looking for his next kind of job, but his finger has paused over his smartphone because he does not know which occupation fits him. A relatable moment of uncertainty, not despair.
Scene/backdrop: A modest contemporary Japanese apartment study corner. A real desk, a quietly glowing laptop with only faint empty horizontal light and gray blocks on its screen, an open completely blank notebook and a resting pen. A plain wall and a small window with night darkness; sparse background.
Subject: Introduce new protagonist A, an ordinary Japanese man aged about 33 with natural adult proportions, a softly rectangular Japanese face, short slightly untidy black hair parted casually, normal small dark eyes and straight eyebrows, a modest normal nose, no beard, no glasses. He wears a plain light gray open-collar office shirt with the sleeves to the wrists. He is neither a model nor a hero. He holds his smartphone naturally in his left hand; his right index finger pauses just above it. Show exactly two anatomically coherent hands, with the elbows and wrists belonging naturally to his two arms. His eyes look toward the phone with a slight furrow and a reflective, uncertain expression.
Style/medium: Japanese mature-audience gekiga manga illustration. Realistically observed Japanese human faces and adult anatomy, expressive fine black ink contours, deliberate crosshatching and restrained printed halftone dots. Detailed but calm everyday-life storytelling. White paper, black ink and a few pale gray values only. Strong clear silhouette and nuanced facial expression.
Composition/framing: One continuous opaque landscape scene, precisely 1536 by 1024 pixels. Medium-wide three-quarter front view. The man's face and paused hands with the phone are the dominant readable story elements, roughly center-right. Laptop and open notebook are secondary in the lower-left foreground, seen in natural perspective. Keep the upper 15 percent of the frame as quiet lightly toned wall, with no face or important object there. Keep all important facial features, hands, phone and notebook at least 6 percent inside the outer edges. No cut-off fingers or top of head. No panel frames.
Lighting/mood: Gentle domestic desk light at night, thoughtful and relatable. Calm uncertainty about job choice, not unemployment despair, fear, a crisis or a revelation.
Text: absolutely no text, letters, numbers, symbols that resemble text, logos, captions, speech balloons or watermarks anywhere. Laptop and phone have no readable interface, only sparse quiet tonal blocks; keyboard keys are blank.
Constraints: Ordinary career preparation in everyday Japan; no finished advertisement composition. No red or other accent color; the artwork must be monochrome and fully opaque.
Avoid: military, spy, espionage, classified material, secrecy, hidden identity, suspicious documents, national projects, dramatic thriller lighting, heroic competence, success imagery, recruitment-brand screens, salary amounts, actual job advertisements, aptitude-test screens, result cards, holograms, projected graphics, Western cartoon faces, Disney, Pixar, 3D render, anime sparkles, chibi, oversized eyes or head, tears, comedy, grotesque proportions, extra fingers, extra limbs.
```

## 2. strengths

出力: `strengths.png` / `strengths.webp`。新規生成。女性の別視点。

```text
Use case: ads-marketing
Asset type: a single narrative illustration asset for a Japanese career self-understanding advertisement. Generate the scene only; typography will be composed separately.
Primary request: An ordinary Japanese working woman in her early thirties sits at a quiet home desk, holding a pen above a large blank notebook page. She has paused while trying to think of her own strengths. Her eyes lift slightly, searching her memory, with a natural thoughtful expression: a relatable quiet moment of not knowing what to write about herself.
Scene/backdrop: A modest contemporary Japanese apartment desk with an open completely blank notebook, one pen in her right hand and her left hand lightly steadying the page. Sparse everyday room background, simple desk lamp. No second person, no interviewer, no office audience. The notebook is a plain personal notebook, not a resume form.
Subject: An ordinary Japanese woman aged about 33, realistic adult proportions and Japanese face, shoulder-length straight black hair tucked loosely behind one ear, normal-sized eyes, no exaggerated makeup, no glasses. Plain light blouse appropriate for office work. Her pen tip is held a short distance above the blank page, clearly stopped. Her face and slight upward glance convey reflection without looking foolish, sad or distressed. Exactly two natural arms and two anatomically coherent hands.
Style/medium: Japanese mature-audience gekiga manga illustration. Realistically observed Japanese human face and adult anatomy, expressive fine black ink contours, deliberate crosshatching and restrained printed halftone dots. Detailed but calm everyday-life storytelling. White paper, black ink and a few pale gray values only. Clear silhouette and nuanced facial expression.
Composition/framing: One continuous opaque landscape scene, precisely 1536 by 1024 pixels. Medium three-quarter front view, slightly looking down toward the desk. Three clear focal elements: the woman's thoughtful face, the completely blank page large in the lower foreground, and the stopped pen. The woman is roughly center-right; the open notebook extends through the lower center-left and is sufficiently large for a short label to be overlaid later. Keep the upper 15 percent of the frame as quiet lightly toned wall. Keep face, hands, pen and important notebook area at least 6 percent inside all frame edges. No cropped head or fingers. No panel frames.
Lighting/mood: Gentle domestic lighting, empathetic and quiet. The uncertainty is about her own strengths while preparing for a change of work, not about an exam or an interview confrontation.
Text: absolutely no text, letters, numbers, logos, captions, speech balloons or watermarks anywhere. Every page is blank; no printed resume grids or form fields.
Constraints: The notebook must not contain finished writing, a completed self-promotion statement or an example answer. No AI writing screen, no diagnosis UI, no results card. No red or other accent color; monochrome and fully opaque.
Avoid: military, spy, espionage, classified material, hidden identity, workplace praise, heroic competence, career-success imagery, recruitment-brand screens, salary amounts, actual job advertisements, holograms, Western cartoon faces, Disney, Pixar, 3D render, anime sparkles, chibi, oversized eyes or head, tears, comedy, grotesque proportions, extra fingers, extra limbs.
```

## 3. coordination

出力: `coordination.png` / `coordination.webp`。画像1を男性Aのidentity・画風参照として使用する。

```text
Use case: ads-marketing
Asset type: a single narrative illustration asset in a Japanese career self-understanding carousel. Generate a new everyday work scene only; typography will be composed separately.
Input image: Image 1 is a reference for protagonist A's exact identity, hair, face, light gray shirt, adult proportions and Japanese gekiga drawing style. It is not the scene to reproduce. Preserve this same ordinary man's identity while changing his pose and the setting.
Primary request: The same ordinary Japanese man is doing unglamorous coordination and checking work at a normal office desk. He compares two physical schedule/order sheets and makes a small adjustment with a pen. His expression is matter-of-fact and a little thoughtful, as someone who thinks he has only been doing arrangements and checking.
Scene/backdrop: A quiet, ordinary contemporary Japanese office. On the desk are exactly two primary papers: one simple schedule grid and one simple order/check sheet. A desktop telephone is nearby and there are only a few plain stacked documents. The papers' arrangement makes it clear that he is comparing related dates and arrangements. All paper cells and marks are textless. Sparse unobtrusive office background, no visible coworker faces.
Subject: Preserve the reference man's exact short black hair, softly rectangular Japanese face, normal eyes, straight eyebrows, natural modest nose, no beard or glasses, and plain light-gray open-collar shirt with wrist-length sleeves. Realistic adult human build. His left hand holds one paper just above the desk; his right hand uses a pen over the second paper on the desk. Exactly two anatomically coherent hands and two connected arms, with clear believable finger placement. He looks down at the two papers, calm and concentrating, not triumphant or excessively stressed.
Style/medium: Match the reference's Japanese mature-audience gekiga manga linework: realistic Japanese face and adult anatomy, fine black ink contours, crosshatching and restrained printed halftone, black and white with pale gray only. Crisp physical props and readable hands. Ordinary daily work, no cinematic thriller styling.
Composition/framing: One continuous opaque landscape scene, precisely 1536 by 1024 pixels. Medium three-quarter view showing his face, both hands and both related sheets in a connected physical scene. His face is roughly center-right and the papers spread across the lower center-left. Use a pulled-back camera like the reference. The entire top 150 pixels must be quiet lightly toned office wall; top of the man's hair must be below y=175 pixels. Both complete sheets must have their lowest edge above y=940 pixels. All hands, pen and face must remain at least 95 pixels from the frame boundaries. These margins are essential for separately composed typography. No panel frames, no cut-off fingers, paper or top of head.
Lighting/mood: Normal soft office daylight. Grounded, neutral daily labor. This is a moment of ordinary coordination, not a rescue, special talent demonstration, recognition or promotion.
Text: Absolutely no readable or simulated letters, words, numbers, logos, speech balloons, captions or watermark. Calendar/grid lines are allowed but all cells are blank. Telephone buttons are blank.
Constraints: No praise from coworkers, no piles of impossible work, no superpowers, no skills card, no result UI, no labels, no red or accent color. Fully opaque monochrome scene.
Avoid: military, spy, espionage, classified material, secrecy, hidden identity, national projects, heroic competence, threatening shadows, career success, recruitment or salary imagery, holograms, flowchart arrows, floating graphics, Western cartoon, Disney, Pixar, 3D, chibi, giant head or eyes, animal anatomy, extra hands, extra arms, extra fingers.
```

## 4. support

出力: `support.png` / `support.webp`。画像1を男性Aのidentity・画風参照として使用する。

```text
Use case: ads-marketing
Asset type: a single narrative illustration asset in a Japanese career self-understanding carousel. Generate a new everyday work scene only; typography will be composed separately.
Input image: Image 1 is a reference for protagonist A's exact identity, hair, face, light gray shirt, adult proportions and Japanese gekiga drawing style. It is not the scene to reproduce. Preserve this same ordinary man's identity while changing his pose and the setting.
Primary request: The same ordinary Japanese man hands a checked order document to a sales coworker in a routine office handoff. A schedule sheet and a small ordinary product sample or plain package are nearby on the desk, naturally showing the connection between an order, availability and timing. This is an unremarkable cooperative work task that uses arrangement and checking skills, not a moment of praise or success.
Scene/backdrop: A normal quiet contemporary Japanese office desk. A simple blank-cell schedule sheet lies next to a small plain cardboard sample package and one modest unbranded product sample. The man offers one physical order sheet across the desk; a coworker receives it. Keep props few and related, no giant piles. The coworker appears in side/three-quarter view with an ordinary darker office jacket, subordinate to the protagonist. No celebratory gestures, handshake, bowing or gratitude pose.
Subject: Preserve the reference man's exact short black hair, softly rectangular Japanese face, normal eyes, straight eyebrows, natural modest nose, no beard or glasses, and plain light-gray open-collar shirt with wrist-length sleeves. Realistic adult body. The protagonist's right hand holds one edge of the paper while the coworker's left hand takes its opposite edge. The protagonist's left hand rests naturally beside the schedule sheet; the coworker's other hand can remain out of view. Every visible arm and hand must belong coherently to its person. Both have calm neutral working expressions and look at the handoff or schedule. No heroic smile or dramatic realization.
Style/medium: Match the reference's Japanese mature-audience gekiga manga linework: realistic Japanese faces and adult anatomy, fine black ink contours, crosshatching and restrained printed halftone, black and white with pale gray only. Clear physical interaction and believable hands. Everyday office work.
Composition/framing: One continuous opaque landscape scene, precisely 1536 by 1024 pixels. Medium-wide view of the protagonist, the receiving coworker and the desk objects. Keep protagonist's face, the document handoff and related schedule/package clearly readable. Use a pulled-back camera like the reference. The entire top 150 pixels must be quiet lightly toned office wall; both people's complete hair silhouettes must begin below y=175 pixels. The complete schedule and package must have their lowest edge above y=940 pixels. All hands, heads and important objects must remain at least 95 pixels from frame boundaries. These margins are essential for separately composed typography. No panel frames, no cropped fingers, papers or top of head.
Lighting/mood: Normal soft office daylight. Ordinary coordination and handoff, relaxed and matter-of-fact. The viewer can see how his routine arrangements connect to a supporting work role, without a promotion or successful job change being depicted.
Text: Absolutely no text, letters, numbers, logos, speech balloons, captions or watermark. Order paper and calendar contain only empty simple grid lines, never readable or simulated words. Package is unlabelled.
Constraints: No job-introduction panel, no skills chart, no diagnosis result card, no recruitment UI, no salary imagery, no completed advertisement UI. No red or other accent color. Fully opaque monochrome scene.
Avoid: military, spy, espionage, classified material, secrecy, hidden identity, national projects, dramatic thriller lighting, heroic competence, praise or gratitude, success before/after, new-employer imagery, holograms, floating graphics, Western cartoon, Disney, Pixar, 3D, chibi, oversized head or eyes, animal anatomy, extra limbs, malformed fingers.
```

## 生成・確認記録

### search / strengths 共通の余白調整

最初の生成で場面・人物・手は成立したが頭上とノート下端の余白が不足したため、次のプロンプトで画角のみ調整。

```text
Use case: identity-preserve
Edit target: the supplied scene image. Preserve the exact character identity, facial expression, hair, clothes, hand pose, everyday props, monochrome Japanese gekiga linework and the meaning of the scene.
Change only the framing: pull the camera back substantially, about 25 percent, and extend the quiet wall above and the desk below. Output remains precisely 1536 by 1024 pixels, landscape, opaque. The complete top of the person's hair must be at or below y=175 pixels, leaving the entire top 150 pixels as quiet lightly textured wall with no person or objects. The complete notebook must be visible with its bottom edge above y=940 pixels, leaving a visible desk margin below. All important hands, pen, phone if present and facial features must stay at least 95 pixels from the outer frame. Keep the person and props visually large enough to read, but obey these explicit margins. This is a scene asset; leave space for separately composed typography without drawing any typography. No new story elements, no new people. No text, letters, numbers, logos, captions, balloons, UI overlays or color. Preserve realistic adult anatomy and exactly the existing two coherent hands. Do not change the ordinary thoughtful expression into praise, triumph, despair or a heroic pose.
```

### 最終納品と目視確認

全4枚を1536×1024の不透明PNG原本で保存し、`cwebp -q 88`でWebPへ変換。生成物にピクセル編集・色調補正・文字入れは行っていない。

| ファイル（各PNG / WebP） | 目視確認 | 主要な配置（元画像px、概数） |
| --- | --- | --- |
| `assets/ads-v5/search` | 自宅でスマホの操作が止まる男性A。顔・左右の手・スマホ・白紙ノートが自然につながる。文字・診断UI・架空世界設定なし。 | 頭頂y197、顔中心(965,390)、スマホ中心(1015,680)、ノートx240〜720 / y790〜914。 |
| `assets/ads-v5/strengths` | 女性の考える目と浮いたペン先、白紙ノートが読み取れる。完成した自己PRや履歴書書式なし。左右の手は自然。 | 頭頂y207、顔中心(950,400)、ペン(730,710)、ノートx375〜1135 / y795〜935。 |
| `assets/ads-v5/coordination` | 男性Aの顔・髪・服が連続。2枚の紙を照合し、右手のペンで確認する普通の作業。電話と少量の書類。能力演出や賞賛なし。 | 頭頂y190、顔中心(885,405)、紙・ペンy690〜960。 |
| `assets/ads-v5/support` | 男性Aが紙を手渡し、相手が受け取る。机の予定表・箱・無地の商品見本で業務がつながる。握手・感謝・転職成功の表現なし。 | 男性Aの顔中心(510,385)、手渡し中心(865,690)、予定表・箱y800〜940。 |

全画像の上150pxは静かな壁。主要人物の顔と手元は外周から余白を確保。`support`の受け手の髪の右縁はフレーム右に近いため、合成では画像全幅を保ち、左右を強くトリミングしない。

選択したbuilt-in生成PNGのファイル名（保存ディレクトリ: `/Users/shabutarou/.codex/generated_images/01a23fa1-209e-7eb2-8e34-c02c80555a1e/`）:

- search初稿: `exec-53ea5cab-0cbb-43e0-bd14-7b84d137302d.png` → 余白調整後の採用原本: `exec-40e6ed71-46be-4ce4-803b-87f2ef5b6568.png`
- strengths初稿: `exec-22119a44-154e-4feb-a690-c4b1c1db6d6f.png` → 余白調整後の採用原本: `exec-2a6da4b3-beb0-42d3-a889-e3ad0df48b41.png`
- coordination採用原本: `exec-03dd1998-aa93-48d6-9f97-60c61b249433.png`
- support採用原本: `exec-3b2a235b-36ca-4405-b3d1-b7bc22b8e51e.png`

`coordination`と`support`の参照入力は、採用済みの`assets/ads-v5/search.png`。`assets/sprites/agents-v2-0.png`は事前の目視による画風確認のみで、特定人物のidentity参照として渡していない。

## 5. recognition — カルーセル3の気づき差分

追加制作。`assets/ads-v5/coordination.png`を編集対象として使用。カルーセル2は元画像のまま、3だけ差し替える。出力: `recognition.png` / `recognition.webp`。

```text
Use case: identity-preserve
Asset type: third image of a Japanese career self-understanding carousel, showing a small change of self-perception during ordinary work.
Edit target: the supplied coordination scene. Preserve exactly the same ordinary Japanese man, his face identity, short black hair, plain light-gray shirt, realistic adult body, the same quiet office with telephone and cabinets, exactly two primary grid papers, and the same monochrome Japanese gekiga ink and halftone treatment. Keep the scene fully opaque.
Change the expression and physical action: he has just noticed how the two sheets relate. His chin and gaze lift slightly above the top edges of the papers, his formerly furrowed eyebrows relax, and his mouth stays gently closed. Make this a small believable moment of recognition and clearer understanding, not surprise, happiness or a successful outcome. No triumphant smile, no heroic expression.
Change the hands to make the relationship physical: bring the previously lifted sheet down beside the other sheet on the desk, with both documents tilted naturally toward the viewer and corresponding grid rows visibly aligned near their shared inner edges. His right index finger points to that matching row at the adjacent inner edges, drawing attention to the relationship across the two sheets. His left hand naturally steadies the outer edge of the right-hand sheet. The existing pen rests nearby on the desk instead of being in his pointing hand. Show exactly two anatomically coherent hands connected to his existing two arms; all fingers must have believable length and placement. Keep exactly two separate primary sheets, not a single merged sheet and not extra documents.
Paper details: retain clear simple grid lines in the body of both sheets. Leave a wide completely blank horizontal header area at the top of EACH sheet, before the first grid line, for labels that will be added later in HTML. Do not draw those labels. No numbers or writing in any grid cell.
Composition: precisely 1536 by 1024 pixels, landscape. Move the camera slightly closer to the hands and papers while still clearly showing his whole face and hair. Keep his face above the papers so both the changed expression and the physical connection are immediately visible. Preserve the entire top 150 pixels as quiet lightly toned wall; his complete hair silhouette begins below y=175. Keep all important face, hands and paper details at least 95 pixels inside the outer frame and all primary paper bottom edges above y=940. Do not crop the hands or either header.
Lighting and style: preserve ordinary soft office daylight, black ink on white with pale gray, mature Japanese manga realism, natural Japanese face, fine contours, crosshatching, restrained halftone dots. No added color.
Absolutely no text, letters, numbers, logos, captions, speech balloons, symbols, diagram labels, diagnosis UI, result cards or badges. No floating lines, arrows, light bulb, glow, rays, sparkles, superpowers, theatrical realization, celebration, coworkers praising him, successful job change, military, spy, classified material, secrecy, hidden identity, Western cartoon, 3D or chibi. This is the same ordinary work moment with one quiet new understanding.
```

### recognition 仕上げ調整

初稿では気づきの表情と指さしは成立。シャツの線が装飾模様に寄った点と、紙下端の余白を次の編集で調整。

```text
Use case: precise-object-edit
Edit target: this recognition scene. Keep exactly the same man's identity, softly raised gaze, relaxed eyebrows, subtle neutral recognition expression, hair, office, two paper grids, hand gestures, and monochrome Japanese gekiga style. Do not change the storytelling or add anything.
Two finishing corrections only:
1. His light-gray shirt is plain unpatterned cotton. Remove the accidental swirling or ornamental fabric markings. Render a simple plain light-gray shirt with a few natural fold lines and fine straight crosshatching only in the shadows, matching the original everyday office shirt. No paisley, no print, no embossed motifs.
2. Pull the camera back by approximately 10 percent, extending the same quiet wall and desk naturally. Keep the canvas exactly 1536 by 1024, landscape and opaque. Both complete paper sheets must end above y=940, with a clearly visible desk margin below. The top of his hair must remain below y=175; the top 150 pixels must stay quiet wall. Keep the two blank paper header strips fully clear for separately added labels. All important face, fingers and paper edges remain inside the frame with generous margin.
Absolutely no text, letters, numbers, labels, symbols, speech balloons, diagram arrows, floating graphics, glows, badge, UI or color. Preserve exactly two coherent natural hands, with the right index finger indicating the relationship between the two adjacent papers and the left hand steadying the right sheet. Preserve the existing small, believable recognition; no smile, surprise or heroism.
```

`recognition.png` / `recognition.webp`を保存。両方1536×1024、不透明。WebPは`cwebp -q 88`。初回4枚を変更せず追加のみ。

目視確認: 眉の緊張がほどけ、顔と視線が紙より上へ向く小さな気づき。人物identity、髪、通常の服装、オフィス、2枚の罫線紙が連続する。右手の人差し指が隣り合う紙の対応行を示し、左手は右の紙を支える。自然な2本の手。文字、発光、電球、賞賛、成功表現、診断UIはない。頭頂はy190程度、紙の下端はy930程度で余白を確認。

HTMLラベル用の無地領域（元画像px、概数）: 左の紙は手を避けてx500〜600 / y795〜825、右の紙はx835〜1110 / y803〜832。推奨ラベル中心は左(550,810)、右(975,817)。紙上辺の傾きは約1〜2度。

初稿: `exec-c531203f-b3c3-4397-82de-4950a2849a88.png`。仕上げ後の採用原本: `exec-fe377439-9e2c-4473-adf6-bffaa7e25ac1.png`。どちらも上記のbuilt-in生成保存ディレクトリ内。
