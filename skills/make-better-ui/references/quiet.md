# Quiet designs

Some of the best interfaces hardly raise their voice: resend.com, vercel.com, cloudflare.com, apple.com. What each of them does is in [studies.md](studies.md). Quiet is not the same as plain. In a loud design the idea is carried by one big gesture. In a quiet one it is carried by **hundreds of small decisions that all agree**, so every default you leave in place is visible.

## When to go quiet

- The user says clean, minimal, simple, professional, calm, elegant, sade, profesyonel, or names a quiet site as a reference.
- Dashboards, admin panels, developer tools, settings, anything open for hours.
- The content brings the colour: films, photographs, maps, people's own work.

Quiet is also not cold. If the screen could be a tax form, it lacks one moment of generosity: a large drawing, a title with room around it, one deep area, a picture of the real thing.

Quiet still needs an idea, a mechanism and one thing that belongs to no other product. It appears smaller: in how a state is drawn, in what the one accent means, in one detail people notice on the third visit.

## The recipe

Work through all seven. Leaving out half of them is what makes a page look unfinished rather than quiet.

**1. One neutral ladder.** Five to seven greys with fixed jobs, light and dark. Choose the ground first, then derive the rest from it.

| Step | Job | On white (L in OKLCH) | On black (L in OKLCH) |
|---|---|---|---|
| ground | the page | 1.00 | 0.00 to 0.16 |
| raised | panel, row under the pointer | 0.98 | +0.03 to 0.04 |
| line | hairlines | ink at 8 to 10% | white at 10 to 14% |
| faint | placeholder, disabled, axis lines | 0.70 | 0.45 |
| second | labels, captions (at least 5.5:1) | 0.45 | 0.74 |
| ink | text | 0.20 | 0.93 |
| strong | the one figure or headline | 0.13 | 1.00 |

Dim small text is the most frequent complaint about quiet designs. If you hesitate between two greys, take the stronger one. Nothing people have to read is under 13px.

Neutral means chroma from 0 to 0.006. Above that it reads as cream or as blue, and becomes a decision that needs a reason.

**2. Hierarchy from grey, not from size.** Two or three sizes, and the ladder does the rest. Label in *second*, value in *strong*, same size, is often enough. Weights 400 and 500, seldom 600. Bold shouts here.

**3. At most one accent, on less than 3% of the pixels.** It has one meaning. (In a dashboard the data itself may use the accent's family from pale to deep. The limit is for everything around the data.) The primary button may simply be ink on ground, which leaves the accent free for what is live, chosen or wrong.

**4. Lines instead of boxes.** One-pixel lines made from transparent ink, so that they sit right on every surface. They run the full width and meet at real corners. A box around everything cancels itself out.

**5. One source of light, if any.** On black, one soft glow or a lit edge on the one important object. On white, a shadow made from a hairline ring plus a very soft drop. Two different kinds of shadow already break the logic.

**6. Exact spacing.** Every distance is a multiple of 4. Inside a group 4 to 12, between groups 24 to 40, between sections 96 to 160 on pages and 32 to 48 in tools. Uneven gaps are the first thing people feel, long before they can name it.

**7. Finish the parts nobody asks for.** Hover, pressed, focus, selected, disabled, loading, empty. A tooltip that appears at once and leaves softly. Icons from one set, one stroke width, optically centred. Radii by role, and a shape inside another uses the outer radius minus the gap. Tabular figures. In a loud page these are details. Here they are the design.

## Black grounds

- Pure black is right when light is the subject or the content glows. Otherwise use a dark neutral around L 0.14 to 0.18. Blue-black is the reflex: avoid it.
- Text at full white looks too bold. Use about 93% for reading, and keep 100% for the one strongest element.
- Raised things are lighter, never darker. Shadows do almost nothing.
- Text over pictures: fade the picture to the ground colour with an **eased** gradient of eight or more stops, as netflix.com does. A gradient with two stops shows a visible edge.

## Tests

- **Blur it.** With no word readable, is there still one place the eye goes to? If everything is equally grey, it is not quiet but empty.
- **Swap test.** Quiet designs fail it most often. Name the one thing on this screen that only this product would have. If you cannot find it, go back to the idea.
- **Zoom to 200%.** Look at corners, baselines, icon alignment and line ends. This is where quiet designs are judged.
- **Remove one.** Take away a line, a label or a colour. If nobody would miss it, leave it out, and try the next one.
