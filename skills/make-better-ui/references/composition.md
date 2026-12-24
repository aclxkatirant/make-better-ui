# Composition

Hierarchy is a decision about what loses. If everything on the page was made "nice", nothing was chosen.

## Rank, then draw

List what is on the screen and give each a rank from 1 to 4. Only one thing is a 1. Then make the ranks visible with size, position and empty space before you use colour. Test it with `look.mjs --squint`: in the blurred image you should see one mass, a second one, and quiet texture. Several equal blobs mean the ranking did not reach the screen.

## Avoid the default skeletons

These appear before any thinking has happened:

- text on the left, a box on the right, two buttons
- a centred column of about 1100px holding everything, with the same margin around every section
- three equal cards, then three more
- heading, subheading, cards, repeated for each section
- in apps: a row of stat cards on top, a chart, a table

Each is sometimes correct. Use one because of what the content is, and change its proportions so that the important part wins.

## Tools

**Width.** Let things have different widths. Full-bleed, a wide measure and a narrow reading measure on one page create rhythm. Everything in the same container creates a document.

**Asymmetry.** Avoid equal halves when the contents are not equal. 38/62 or 5/2 says who leads.

**Edges.** Pick two or three vertical lines and hang everything on them. Strong shared edges make an unusual layout feel deliberate. An element that breaks the edge should be the one that matters.

**Scale.** Something should be bigger than is comfortable. Crop it, let it leave the viewport, let it be 60% of the first screen. If the largest thing is a modest headline, there is no composition yet.

**Emptiness.** Space is strongest when it is uneven. A large empty area next to a dense one reads as confidence. The same 96px everywhere reads as a template.

**Density.** Match it to the use. Somebody who works in a screen for hours wants more on it. Somebody deciding whether to go to a concert wants one thing.

## Spacing

Three distances do most of the work, and they must be clearly different, about 1 : 3 : 8.

- within a group: label and value, title and text (4 to 12px)
- between groups (24 to 40px)
- between sections (80 to 200px, and not always the same)

More space around a group than inside it, always. If you want to add a box to show that things belong together, try moving them closer first.

Take values from one short scale such as 4, 8, 12, 16, 24, 40, 64, 104, 168. Steps that grow are more useful than even ones.

## Cards and boxes

A box says: this is one object, separate from its neighbours, probably movable or clickable. If that is not true, group with space, a shared edge, a line or a change of ground. Boxes inside boxes are almost always one level too many.

Equal cards claim that the items are equal. If one matters more, make it larger and give it a different inner layout.

## Rhythm down a page

Look at the full-page screenshot as a small thumbnail. The sections should differ in shape, density and tone. A good sequence alternates: loud, quiet, dense, empty. If two neighbours have the same structure, merge them or rebuild one.

End well. The last screen is seen by the most interested people, and it is usually the weakest.

## Across sizes

- Design 1440 and 390 as two compositions of one idea, not as a shrinking one. The carrier must survive on the phone, perhaps turned by 90 degrees, cropped or simplified, but never removed.
- Between them, check 768 and one very wide window. Decide what happens at 1920: grow, stay or gain a column.
- Use `minmax(0, 1fr)` and `min-width: 0` in grids and flex rows that contain text or tables. Missing ones cause most sideways scrolling.
