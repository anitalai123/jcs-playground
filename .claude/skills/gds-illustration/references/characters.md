# Characters, hands and animals

Copy shapes from `assets/parts.svg` rather than starting from nothing. It has six heads, an arm, a pointing hand, and standing, seated and wheelchair-using figures, each in a labelled group.

GDS calls its character style "abstract realism": simplified forms with realistic proportions, grounded in real-world situations, with anatomy that respects natural human and animal structure (https://brand.design-system.service.gov.uk/illustration/characters/).

GDS: "Our geometric character system is built from three core shapes: circles for heads and hands, rounded rectangles for bodies, and curved paths for limbs." (https://brand.design-system.service.gov.uk/illustration/characters/)

GDS publishes no measurements. The ratios below were measured from its published SVGs. Treat them as starting points.

## Build order (r = head radius)

| Part | Shape | Size |
|---|---|---|
| Head | Circle | r |
| Gap | Empty space between head and torso, no neck. Hair, beards and scarves may cross it | 0.1r to 0.2r |
| Torso | Rounded dome at the shoulders, slightly wider at the hem | shoulders about 2.1r to 2.3r wide |
| Arm | One curved path with a thick stroke and no elbow corner | stroke 0.9r to 1.15r |
| Hand | Circle centred on the end of the arm | diameter = arm width exactly |
| Ear | Small circle in the skin colour | 0.12r to 0.2r |
| Legs | Tapered blocks or thick strokes | |
| Shoes | Flat sole, rounded toe | |
| Torso, shoulder to hip | | about 2 head heights (in `parts.svg`, the torso runs from y 26 to y 120 with r = 24) |
| Legs, hip to sole | | about 2.5 head heights |
| Whole standing adult | | 5 to 6 head heights |

## When a figure runs off the canvas or behind something

GDS asks for "realistic proportions" and anatomy that "respects the natural human … structure" (https://brand.design-system.service.gov.uk/illustration/characters/). The commonest way to break this is to stretch the torso down to the edge of the canvas, which turns an upper body into a very long tunic.

- The torso always ends at the hip, about 2 head heights below the top of the shoulders, wherever the figure is cropped.
- Below the hip, do one of these:
  - draw the legs, and let them run off the canvas if they must (cropped at the knee or shin reads fine), or
  - hide the body behind something solid at hip height or above: a desk, counter, bed, sofa seat or wall.
- Seated figures: the hip is at seat height, so put the seat or the furniture in front of them from there down.
- Never extend the torso to reach the canvas edge.

A stroke is fine as a limb or a handle, because it reads as a solid shape. It is never an outline round a filled shape.

Make an arm that crosses the body a tint lighter or darker than the torso, so it shows without an outline.

## Heads

- No eyes, nose, mouth, eyebrows or blush. Glasses are the only exception. Show mood through posture.
- Show which way someone faces with the hairline, ear and hair mass. Leave the face side of the circle clear.
- Hair is one or two flat shapes: a crescent, a bun circle, or a cluster of circles for curls. No strands or highlights.
- Headwear is the same: two or three flat panels.

## Bodies and posture

- Lean people into what they are doing. Upright and square-on looks lifeless.
- GDS's "line of gravity" (https://brand.design-system.service.gov.uk/illustration/layout-of-a-scene/): the main line through a figure should show their emotion. Leaning forward reads as eager or engaged, upright as calm. Match the amount of movement to the message: a calm topic needs a calm pose.
- People do things together: pass a document, shake hands, carry something.
- Vary age, body size, hair, dress and visible disability. Show disability as an ordinary part of the scene, not the subject.
- Do not guess someone's job, gender or family from their looks. Mix who is helping and who is being helped.

## Hands

GDS says hands do two jobs (https://brand.design-system.service.gov.uk/illustration/hands-and-gestures/): gestural (shaking hands, holding or presenting something) and directional (using a touchscreen or keyboard, or pointing at something). Decide which one each hand is doing.

- Default: a plain circle.
- Add fingers only when the gesture needs them, such as pointing, tapping, or signing in British Sign Language. For BSL, work from a real reference and have a signer check it. GDS allows simplified fingers, a thumb and a subtle palm line, only when they are essential to recognise the gesture.
- Pointing hand: palm circle, plus an index finger and thumb as rounded bars about 0.6 of the palm radius wide.
- In a close-up of a device or form, include a hand using it.
- Run the sleeve off the edge of the canvas, or end it on a solid block. Never leave a floating cut arm.

## Animals

Basic geometry, flat fills. Larger animals get simple round eyes, so they feel alive. Small ones such as bees and butterflies do not. Avoid strokes unless one is essential to read the shape, like the line of an elephant's ear in the GDS examples.
