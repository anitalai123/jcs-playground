---
name: gds-illustration
description: Creates and checks illustrations in the official GOV.UK (GDS) illustration style as clean SVG. Use whenever a design, prototype, page or component for Work hub or any GOV.UK service includes or needs an illustration, hero image, spot image, scene, character, person, empty-state picture or decorative-looking graphic, even if nobody mentions GDS or illustration style. Also use when asked to fix, restyle, recolour or review an existing illustration, or to replace a placeholder image. Not for photos, charts, maps, interface icons or logos.
---

# GOV.UK illustration style

Draw illustrations that look like they came from the GOV.UK brand team: flat geometric shapes, blue-led colour, faceless people caught mid-action, and nothing that does not help the message.

Left alone, models drift towards generic "tech company" art with gradients, smiling faces, outlines, blobs and floating sparkles. Every step below exists to prevent that.

Paths here are relative to this skill's folder. Official guidance: https://brand.design-system.service.gov.uk/illustration/

## Workflow

### 1. Decide whether the page needs one

GDS does not allow purely decorative illustration. Finish this sentence: "This helps the user understand ___." If you cannot, leave the illustration out and tell the designer why. Question pages in a form rarely need one. Landing pages, start points, explanations and confirmations more often do.

If the designer explicitly asked for one, make it, and give it a real job.

### 2. Look before drawing

View images, not just text. This matters more than any written rule.

- If `references/official/` exists, open `sheet-characters.png`, `sheet-incorrect-approaches.png`, and the sheet closest to what you are making.
- If it does not, offer to run `node scripts/fetch-references.mjs` once. It downloads the official examples. Carry on without it if it fails.
- Read `assets/parts.svg` and the closest file in `assets/examples/`. These were made for this skill. They are not GDS artwork.

Learn the construction from the examples. Do not reuse the same scene.

Then read what you need:
- `references/palette.md`: always
- `references/scenes-and-objects.md`: always
- `references/characters.md`: if there are people, hands or animals

### 3. Settle the channel and plan

First settle the channel, because GDS has a different palette for each: web, app, social or print. Assume **web** for Work hub and any browser prototype, and say so. Ask only if the request mentions an app, social post or printed item without making the channel clear.

Write: the message, the key action, and the 4 to 6 colours from that channel's palette with what each is for. For a large hero or a set, show this to the designer first.

### 4. Draw the SVG

- Hand-written SVG with a `viewBox`. Good sizes: 640 x 428 for scenes, 320 x 320 for square spots.
- Order the code from back to front, with a short comment for each layer, so designers can edit it.
- Use solid palette hex values. No opacity, CSS filters or `currentColor`.
- Keep people in one group each, so they can be moved and tilted.
- Save it as its own `.svg` file, not buried in a template, so the team can reuse it.

### 5. Check, look, fix

```bash
node scripts/check-illustration.mjs --channel web path/to/file.svg   # or app, social
node scripts/preview.mjs path/to/file.svg /tmp/preview.png
```

Fix every FAIL. Then open the preview PNG and look at it critically. The checker cannot see a detached arm. Ask:

1. Is the message clear at 120px, without a caption?
2. Does the eye go to the key action first? Does it still, in greyscale?
3. Are heads, torsos, arms and hands joined and in proportion? Does each hand reach what it is holding?
4. Are all faces blank, apart from glasses?
5. Does anything cause confusion in the colour-blind views?
6. What could be removed? Remove it.
7. Beside the official sheets, would it look out of place?

Expect two or three rounds. The first draft is rarely right. If no browser is available for the preview, say the image has not been checked visually.

### 6. Add it to the page with the right text alternative

- If it carries information the page does not give: concise `alt` text saying what matters, without "image of".
- If nearby text already says it: `alt=""`, or `aria-hidden="true"` on inline SVG.
- Never rely on colour alone to carry meaning.
- If the page has a Welsh version, the alt text needs one too.

### 7. Hand over

Show the preview. Say what it communicates, the alt text you used, and anything you are unsure of. Call it a draft in the GOV.UK style, not an official or approved GDS illustration.

## Never

| Do not use | Do this instead |
|---|---|
| Gradients, glows, shadows | Overlapping flat shapes in different tints |
| Patterns or textures | One solid fill |
| Outlines round shapes | Contrast between neighbouring colours |
| Eyes, mouths or expressions | Posture and gesture |
| 3D or isometric scenes | Flat 2D layers |
| Pale on pale | A clear dark-to-light step between subject and background |
| Off-palette colours | The nearest value in `references/palette.md` |
| Floating blobs, dots or sparkles | Empty space |
| Jokes, satire, distressing imagery, stereotypes | An ordinary, respectful moment |

## Reviewing an existing illustration

Run the checker and the preview, then report under three headings: breaks a GDS rule, weak but allowed, and working well. Link the relevant GDS page for each broken rule. Fix it only if asked.
