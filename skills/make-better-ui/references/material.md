# Material: edges, depth, corners, icons, states

A design has a physics: how things sit on each other, how they separate, what they do when touched. Decide it once and apply it everywhere. Mixed physics (a flat button beside a soft-shadowed card beside an outlined panel) is what people sense as "something is off".

## Pick one way to separate things

| Way | Feels | Watch for |
|---|---|---|
| Space only | open, confident | needs strong alignment |
| Lines | precise, tabular | lines everywhere become a cage; draw them between things, not around |
| Tone steps | calm, solid | steps have to be visible on poor screens |
| Shadow | floating, layered | only for things that really float: menus, dialogs, dragged items |
| Hard colour edges | graphic, bold | needs a disciplined palette |

One main way, and one other for things that float.

If you use shadows, build them from several layers with a tight dark one near the object and wide faint ones, tinted with the ground colour. A single even grey blur looks like a default because it is one. Vercel's menus, for example, combine a hairline ring, a 1px contact shadow and two offset soft ones with negative spread.

## Corners

Choose the radius from the character of the idea and the typeface: sharp for exact, small (2 to 6px) for tools, large only if the shapes are part of the look. Radii that nest: inner = outer − padding. One radius on everything from chips to dialogs shows that nobody looked. Large things usually want relatively smaller radii.

Pills are for things that are toggled or filtered. If every button, tag and field is a pill, none of them says anything.

## Icons

- An icon must be faster to understand than the word. Otherwise use the word. Icons in front of every heading add noise.
- One set, one size per role, one stroke weight. Match the stroke to the weight of the text next to it.
- For the two or three concepts at the heart of the product, draw your own simple marks from the idea.
- No emoji as interface icons. They change with the platform and bring their own colours.
- Icon-only buttons need an accessible name and a tooltip.

## States are design

People feel quality in the states. Decide them as a system:

- **Hover:** what happens follows from the idea. A tone step or a moved edge is plenty. Not everything needs to rise.
- **Pressed:** immediate, under 100ms.
- **Keyboard focus:** clearly visible, at least 2px, 3:1 contrast, offset from the edge. Design it with the palette and never remove it. `:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }`
- **Selected:** visible without colour as well.
- **Disabled:** say why nearby, or keep it enabled and explain when pressed.
- **Loading:** keep the layout still. Show the true shape of what is coming, or nothing for the first 300ms.
- **Empty:** says what will be here and gives the first step. It is often the first screen people see.
- **Error:** next to the cause, what happened, and what to do now. Nothing people typed is lost.

## Controls

- Restyle native elements before you rebuild them. `accent-color`, `appearance: none` on selects, `::marker`, `<details>`, `<dialog>` and `popover` go a long way and stay accessible.
- Buttons come in two ranks, three at most: one primary per view, quieter ones, and text links. Heights and paddings agree with the fields beside them.
- Targets at least 24px, and 44px for touch. Grow the hit area, not necessarily the drawing.
- Style what everybody forgets: text selection, scrollbars in dark panels, the caret, autofill, placeholder text, `::backdrop`.

## Texture

Grain, paper, noise, glow and blur are effects of a material or a light. Name the material and the light source. If you cannot, leave the effect out.
