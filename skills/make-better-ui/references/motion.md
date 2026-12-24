# Motion

Good motion makes a change easy to follow and the product pleasant to use. It is felt more than noticed. Plan it like type or colour: few decisions, used everywhere.

## 1. How often will people see it?

| How often | Then |
|---|---|
| Hundreds of times a day: shortcuts, search palette, anything started from the keyboard | no animation |
| Dozens of times: hover, moving through a list, switching tabs | short, under 200ms, never waits |
| Now and then: dialogs, drawers, moved items, messages | normal, this is where care pays |
| Once: first visit, a finished task, an explanation | room for a showpiece |

Asked for "nice animations" on a tool that is used all day? Put them on the actions that change something. Leave the way there instant.

## 2. What does it tell people?

- **Where it went:** the job leaves one column and arrives in the next.
- **Where it came from:** the menu grows out of its button, the detail opens from the row.
- **That it worked:** a press is felt at once, "Save" turns into "Saved" in the same place.
- **What changed:** only the digits that differ roll, up for more and down for less. Bars change height instead of being drawn again.
- **How it works:** the mechanism itself, played once. One such moment per page.

If the answer is only "it looks alive", leave it out: sections fading up while scrolling, cards lifting on hover, counters running up from zero, drifting backgrounds, pulsing dots, text that types itself.

## 3. What makes it beautiful

- **One lead.** In every movement one thing is followed by the eye. It starts first, travels furthest, and passes above everything else. The rest makes room 40ms later, and less.
- **One origin and one direction.** What opens comes from what was touched, and goes back there. Next moves one way, back moves the other way.
- **Order.** Leave, then close the gap, then arrive. The phases overlap a little. Everything at the same moment looks like a jump, everything one after another feels slow.
- **The same thing stays the same thing.** Move, resize or recolour the element that is there. Fading one out and another in says "something else".
- **Weight.** Small things are quick. Large or heavy things take a little longer, and long distances take longer than short ones, but not in proportion.
- **One character.** One curve for arriving, one for moving, one for leaving, three durations. Exact products do not overshoot. Playful ones may, on small things only.
- **Rest.** When it is over, nothing moves.

## 4. Numbers to start from

```css
--out: cubic-bezier(.2, .9, .25, 1);   /* arriving: fast at once, soft landing */
--move: cubic-bezier(.65, 0, .2, 1);   /* from one place to another */
--leave: cubic-bezier(.5, 0, .9, .4);  /* leaving */
```

| What | Duration | Curve |
|---|---|---|
| Press | 40ms down, 120ms back | out |
| Hover, colour | 80 to 150ms | `ease-out` |
| Menu, tooltip, small things | 150 to 220ms | out |
| Dialog, panel | 240 to 340ms | out |
| Moved items | 260 to 420ms, by distance | move |
| Drawer, sheet | 300 to 450ms | `cubic-bezier(.32, .72, 0, 1)` |
| Leaving | about two thirds of arriving | leave |
| Several items | 30 to 50ms apart, half a second in all | the same |

Nothing grows from zero: start at `scale(.95)` or 8px away, with opacity. `ease-in` on something that opens feels late.

## 5. Take the recipes

[motion-recipes.html](../assets/motion-recipes.html) is a running page. Each part was filmed and tested. Read it before you write motion code, take what you need, and change the values to your character.

| Need | Look for |
|---|---|
| Press, menu from its button, dialog with backdrop, all with an exit | `press`, `menu`, `dialog` |
| Marker that travels between tabs | `tabs` |
| Add, remove, reorder, **move between columns** | `rearrange`, `remove` |
| Row that opens without a jump | `fold` |
| Digits that roll, bars that change | `show`, `bars` |
| Button that says what is happening | `save` |
| First screen arriving once | `opens` |

Traps that these solve, and that are invisible in the code:

- A card that moves between scrolling columns is **cut off** at the edge of its column. The lead travels as a copy above everything.
- The lead disappears **under** its neighbours.
- What stands below a list **jumps** when a row goes. Animate the height too.
- An action happens **behind** the drawer or the dimmed background it was started from. Close that first, or do not dim.
- `animation-fill-mode: both` or `forwards` with a transform leaves the element with a new coordinate system: fixed children land in the wrong place. Use `backwards`.
- Moving an element in the document takes the keyboard focus away. Give it back.

## 6. Rules that hold everywhere

- The state changes at once, the picture follows. Never make the next click wait for an animation.
- A second click in the middle continues from where things are. Transitions do that by themselves, keyframes start again.
- Animate `transform`, `opacity`, `clip-path` and colours, and name them: `transition: all` moves things you did not intend. For height use grid rows `0fr` to `1fr`.
- Content is there without scrolling and without JavaScript. Never start text at `opacity: 0` and wait for an observer. An entrance in CSS runs by itself, on the first screen, once. **A drawing that explains itself is complete in its first frame.**
- Dragged things follow the finger exactly and keep their speed when released. A quick flick counts, even if it is short.
- With `prefers-reduced-motion`, stop movement and keep the message: colours and fades stay, the new place is marked for a moment. JavaScript has to ask too.
- What moves for more than five seconds gets a pause button. Do not take over scrolling.

## 7. Film it

A screenshot shows no motion, and motion that nobody watched is usually broken in the middle.

```
node <skill>/scripts/film.mjs page.html --click ".card button"
node <skill>/scripts/film.mjs page.html --first ".card" --click "#move" --for 500
node <skill>/scripts/film.mjs page.html --first "#menu" --key Escape --for 250
node <skill>/scripts/film.mjs page.html --load --for 900
node <skill>/scripts/film.mjs page.html --click "#move" --area ".column"   # larger frames of one part
```

It slows the page down and lays the frames side by side. Film every movement that people trigger often, and the closing as well as the opening. Open the image and ask of each frame:

1. Could I point at the lead, whole and on top?
2. Is something cut off, doubled, empty, or jumping between two frames?
3. Do things come from where the action was?
4. Is the rhythm right? What arrives does most of its change early, what travels does it in the middle. The printed shares show this, and end with "still".
5. Would this frame be a decent picture by itself?

Then click twice quickly in the running page, and film once with `--reduced`.
