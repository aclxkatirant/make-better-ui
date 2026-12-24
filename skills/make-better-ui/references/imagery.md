# Imagery without photographs

Agents rarely have good pictures, and pages without images fall back on type and boxes. Decide early what will be **looked at** rather than read.

## In order of preference

1. **The real thing.** Assets in the project, screenshots of the product, photographs the user can supply. Ask once if they would change the design, and leave correctly sized, clearly marked slots.
2. **The product, running.** A small working version of the actual interface or process, in HTML, with believable data. Not a picture of a dashboard: the one part that matters, enlarged, with everything else removed.
3. **A drawing from data.** Tread left per kilometre, seats filled per minute, snow depth per week. If the data is invented for illustration, say so next to it.
4. **Type as image.** One word or number, set so large that its shapes become the picture.
5. **A constructed drawing.** SVG or canvas, with a system behind it (see below).
6. **Generated images**, if you have a tool for it. Describe subject, light, lens or technique, and palette, and give all images on the page the same description. No text inside the image. Check hands, lettering and logos.

Not a solution: grey boxes labelled "image", stock photos hotlinked from memory (the links are often dead), abstract blobs, floating 3D shapes, a mesh gradient, a map of dots.

## Drawing well in SVG

Freehand paths written blind look poor. Drawings with rules look intentional.

- **Choose a technique and keep to it:** flat shapes in two inks; parallel hatching whose spacing makes the tone; one line weight, no fills; a dot grid; isometric blocks; cut paper shapes; silhouettes.
- **Generate, do not guess.** Write a short script that places 300 hatching lines, stitches or leaves with small, seeded variation. Quantity and consistency do what skill with a pencil would do.
- **Use few shapes at large size.** One boot that fills half the screen and leaves the frame looks better than six small ones.
- **Silhouette first.** Fill it with one colour and look. If the object is not recognisable, details will not save it.
- **One light.** If the drawing has volume, write the direction of the light into a comment. Every part then gets a light, a middle and a dark tone from that side. A tight shadow where the object touches the ground, a wide faint one around it. Without the tight one it floats. One flat tone per part and an even outline is what clip art looks like.
- **Detail at three sizes:** large forms, medium parts, and a few very small marks in one or two places. Leave the rest empty.
- **Let the frame cut it.** An object that leaves the picture on one side looks larger and closer than one centred with even margins.
- **Same ink as the page.** Lines take the colour of the text, so the drawing belongs to the typography.
- Clip patterns with `clipPath` or `mask`. Keep strokes constant with `vector-effect: non-scaling-stroke`.

Look at each drawing on its own, large, before placing it. If it is still clumsy after two attempts, go back to type or data. A clumsy drawing costs more than a missing one.

## Photographs

- One leads: it fills its section, or at least 60% of it. A small rounded picture beside the text is a thumbnail.
- Set `object-position` for the subject. The default centre cuts off heads. Choose a separate crop for the phone with `<picture>`.
- Type goes where the picture is calm. If it has no calm area, put the words beside it. Darken only under the text, with an eased gradient, never the whole picture.
- Pictures in a set share one light and one colour mood. The one that does not fit gets the smallest place, or goes.
- Next to the whole, show a detail three times closer: a joint, a crust, a handle.

## Product views

- Crop to the interesting part and set it at real size or larger. Shrunken full screens are unreadable, especially on phones.
- The data tells a small true story: names that sound real for the market, times in order, one item with a problem. Sums add up.
- Show a moment: one row is selected and the area next to it explains it. One thing is done, one is next. A screen where all rows look alike shows nothing.
- Large enough to read: a product window takes at least 85% of its container, a phone is at least 300px wide. It may be cut by the lower edge of the section.
- One colour marks what matters in it. Everything else is ink in three or four strengths.
- Leave out the browser frame, the three coloured dots and the tilted perspective.
- If it moves, it can be paused, and the still frame already explains it.

## Data drawings

- Label directly, on or next to the shape, instead of using a legend.
- Highlight one thing. Grey or lighten the rest.
- The scale is honest: bars start at zero, time runs evenly, uncertain or planned values look different (hatched, outlined) from real ones.
- The title states the finding: "Half the tyres go in the same month", not "Tyre replacement by month".
- Check extremes: zero, negative values, one value ten times larger. Nothing may leave the plot area, and the caption has to agree with the line.

## Accessibility

Images that inform get alternative text that says what they show. Decorative ones get `alt=""` or `aria-hidden="true"`. Data drawings also offer their values as text or a table.
