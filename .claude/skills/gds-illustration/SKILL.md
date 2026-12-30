---
name: gds-illustration
description: Creates and checks illustrations in the official GOV.UK (GDS) illustration style as clean SVG. Use whenever a design, prototype, page or component for Work hub or any GOV.UK service includes or needs an illustration, hero image, spot image, scene, character, person, empty-state picture or decorative-looking graphic, even if nobody mentions GDS or illustration style. Also use when asked to fix, restyle, recolour or review an existing illustration, or to replace a placeholder image. Not for photos, charts, maps, interface icons or logos.
---

# GOV.UK illustration style

Draw illustrations that look like they came from the GOV.UK brand team: flat geometric shapes, blue-led colour, faceless people caught mid-action, and nothing that does not help the message.

Left alone, models drift towards generic "tech company" art with gradients, smiling faces, outlines, blobs and floating sparkles. Every step below exists to prevent that.

Paths here are relative to this skill's folder. Official guidance: https://brand.design-system.service.gov.uk/illustration/

## The dot: the signature of the style

GDS builds the whole style from the dot in the GOV.UK logo. In its own words, from the illustration overview (https://brand.design-system.service.gov.uk/illustration/):

> Our illustration style utilises solid, unshaded colour and a minimalist aesthetic, clean lines and geometric shapes inspired by ‘the dot’ in GOV.UK. The ‘dot’, and sections of a circle, are key building blocks of our illustration style, appearing in the faces and hands of our characters, speech bubbles, buttons, plants, trees, and the sun in the sky.

> In our illustrations we look to find balance between the roundness of the circle derived from the dot, in contrast to the squareness of the buttons of the GOV.UK Design System.

The other guidance pages repeat it:
- Illustration principles: "Use flat colour, focussing on circles derived from the dot and other geometric shapes, to create simple forms, or combine them to produce complex imagery." (/illustration/illustration-principles/)
- Creating illustrations: "Build objects from geometric shapes and where possible include the dot." (/illustration/creating-illustrations/)
- Characters: "circles for heads and hands, rounded rectangles for bodies, and curved paths for limbs." (/illustration/characters/)

So, in every illustration:
- Reach for a circle, or a section of one, first: half circles, quarter circles, arcs and arches. Use other shapes when a circle would not be recognisable.
- Heads and hands are always circles.
- Speech bubbles, buttons, plants, trees and the sun are built from the dot. See "Build from the dot" in `references/scenes-and-objects.md`.
- Balance the round against the square. The dot sits against the square corners of GOV.UK buttons and blocks. A scene of only rectangles has lost the signature. A scene of only circles has lost the contrast.
- Before handing over, point to where the dot appears beyond heads and hands. If you cannot, look again.

The dot also has rules of its own, from the Graphic device section (https://brand.design-system.service.gov.uk/graphic-device/dot-use-examples/), under "Incorrect dot usage":
- Do not overuse the dot. Every dot needs a job.
- In a still image, do not distort or skew it. A dot stays a true circle, not an oval.
- Do not use stroke versions of the dot. It is always a solid fill.
- Do not crop the dot so it becomes abstract. If one runs off the edge, keep enough of it, and the dots beside it, to read as a circle.
- No shadows or gradients on it.

That page also shows objects built from the dot: a person waving (circles for head and hand, pieces of a circle for shoulders and hair), suitcases (rounded rectangles, circle wheels and tags, handles as pieces of a circle), a round padlock, a round piggy bank, and a speech bubble, notification bell, map pin and toggle switch.

## Workflow

### 1. Decide whether the page needs one

GDS does not allow purely decorative illustration. Finish this sentence: "This helps the user understand ___." If you cannot, leave the illustration out and tell the designer why. Question pages in a form rarely need one. Landing pages, start points, explanations and confirmations more often do.

If the designer explicitly asked for one, make it, and give it a real job.

### 2. Look before drawing

View images, not just text. This matters more than any written rule.

- If `references/official/` is missing or empty, run `node scripts/fetch-references.mjs` before drawing. Do not ask first: it only downloads the official examples from the GDS brand site. If it fails, stop and tell the designer, with the error. Do not draw without the official examples.
- Open `sheet-overview.png` (the dot plus a GOV.UK button, and how they combine), `sheet-characters.png`, `sheet-incorrect-approaches.png`, and the sheet closest to what you are making.
- Open `sheet-dot-use-examples.png` too when the dot plays a big part.
- Read `assets/parts.svg`, a kit of heads, arms and figures made for this skill. It is not GDS artwork.

Learn the construction from the official examples, including the SVGs in `references/official/`. Do not reuse the same scene.

Then read what you need:
- `references/palette.md`: always
- `references/scenes-and-objects.md`: always
- `references/characters.md`: if there are people, hands or animals

### 3. Settle the channel and plan

First settle the channel, because GDS has a different palette for each: web, app, social or print. Assume **web** for Work hub and any browser prototype, and say so. Ask only if the request mentions an app, social post or printed item without making the channel clear.

Write: the message, the key action, where it sits on GDS's scale from inform (the steps of a task) to inspire (telling a story), and the 4 to 6 colours from that channel's palette with what each is for. Pair warm colours with cool ones: a warm subject against the blues. For a large hero or a set, show this to the designer first.

### 4. Draw the SVG

- Hand-written SVG with a `viewBox`. Good sizes: 640 x 428 for scenes, 320 x 320 for square spots.
- Order the code from back to front, with a short comment for each layer, so designers can edit it.
- Use solid palette hex values. No opacity, CSS filters or `currentColor`.
- Keep people in one group each, so they can be moved and tilted.
- Save it as its own `.svg` file, not buried in a template, so the team can reuse it.
- Use smooth curves, not organic or wobbly shapes.

GDS asks for research from real photographs of the place, object or activity, not AI images (https://brand.design-system.service.gov.uk/illustration/creating-illustrations/). Work from what you know of the real thing, and say so if you could not look at real references.

### 5. Check, look, fix

```bash
node scripts/check-illustration.mjs --channel web path/to/file.svg   # or app, social
node scripts/preview.mjs path/to/file.svg /tmp/preview.png
```

Fix every FAIL. Then open the preview PNG and look at it critically. The checker cannot see a detached arm. Ask:

1. Is the message clear at 120px, without a caption?
2. Does the eye go to the key action first? Does it still, in greyscale?
3. Are heads, torsos, arms and hands joined and in proportion? Does each hand reach what it is holding? Measure each person in head heights: torso about 2 from shoulder to hip, a standing adult 5 to 6. Does any torso run past the hip to the edge of the canvas? (See "When a figure runs off the canvas" in `references/characters.md`.)
4. Are all faces blank, apart from glasses?
5. Does anything cause confusion in the colour-blind views?
6. What could be removed? Remove it.
7. Beside the official sheets, would it look out of place?
8. Where is the dot, beyond heads and hands? Is the round balanced against the square?

Expect two or three rounds. The first draft is rarely right. If no browser is available for the preview, say the image has not been checked visually.

### 6. Add it to the page with the right text alternative

- If it carries information the page does not give: concise `alt` text saying what matters, without "image of".
- If nearby text already says it: `alt=""`, or `aria-hidden="true"` on inline SVG.
- Never rely on colour alone to carry meaning.
- If the page has a Welsh version, the alt text needs one too.
- When handing a file to designers, put the alt text in a text box beside the illustration in Figma or Illustrator, as GDS suggests, so it travels with the artwork. In an SVG, the `<title>` does this job.

### 7. Hand over

Show the preview. Say what it communicates, the alt text you used, and anything you are unsure of. Call it a draft in the GOV.UK style, not an official or approved GDS illustration.

File formats, from https://brand.design-system.service.gov.uk/illustration/formats/:
- Keep the source as vector, in its own native or open format. The SVG files this skill makes are the source.
- Deliverables can be .EPS, .SVG, .AI or .PNG, depending on use. Separate files for internal teams and contractors from files for users: users should never be given an .EPS or .AI file.
- GDS is building an archive of illustrations to adapt and reuse. For access, and for questions about the guidelines from services in the GOV.UK Proposition, the page gives the brand team's contact: govuk-brand-team@dsit.gov.uk.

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
| Floating blobs, decorative dots or sparkles that do nothing | Empty space. The dot as a building block (a sun, a leaf, a bubble, a button) is the signature: use it |
| Jokes, satire, distressing imagery, stereotypes | An ordinary, respectful moment |
| Assumptions about gender, age, disability, ethnicity, family structure or job | Vary who does what, and do not tie roles to looks |
| A distorted, outlined or abstractly cropped dot | A true, solid circle |

## Reviewing an existing illustration

Run the checker and the preview, then report under three headings: breaks a GDS rule, weak but allowed, and working well. Link the relevant GDS page for each broken rule. Fix it only if asked.
