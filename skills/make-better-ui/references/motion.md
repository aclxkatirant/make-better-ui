# Motion

Motion explains a change. Without a change to explain, leave it out.

## Worth moving

- **The mechanism itself:** the tread wears, the seats fill, the total recalculates. If the idea is a process, this is where the effort goes. One such moment per page.
- **Cause and effect:** a row leaves the list and arrives in the other one, so people know where it went.
- **Continuity:** the thing that was clicked becomes the thing that opens.
- **Response:** a press is felt at once.

## Usually noise

Every section fading up as you scroll, cards lifting on hover, counters running up to a number, parallax, drifting backgrounds, pulsing dots on things that are not live, text that types itself. They delay reading and are the same on every site.

Content is visible without scrolling, without JavaScript and before any animation runs. Never start from `opacity: 0` and depend on an observer to show text. **A drawing that animates is complete in its first frame.** Show the finished picture, and play the process on request or once, from full to full.

## Numbers

| What | Duration | Easing |
|---|---|---|
| Press, hover, colour | 80 to 150ms | `ease-out` |
| Menus, tooltips, small things entering | 150 to 220ms | `cubic-bezier(.2, 0, 0, 1)` |
| Panels, dialogs, moved items | 240 to 360ms | `cubic-bezier(.2, 0, 0, 1)` |
| The one showpiece | as long as the explanation needs | chosen for its physics: linear for time, slowing for weight |

- Leaving is faster than entering.
- Animate `transform`, `opacity`, `clip-path` and colours. Avoid animating layout properties. For height, use grid rows `0fr` to `1fr`, or the View Transitions API.
- Name the properties in `transition`. `transition: all` animates things you did not intend.
- Interrupting must work: a second click during an animation continues from where it is.

## Choose the character once

Exact products move briefly and without overshoot. Playful ones may bounce a little. Heavy things start slowly. Use the same behaviour everywhere, taken from the idea.

## Always

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

A running simulation also needs its JavaScript to respect this setting: show a meaningful still state. Anything that moves for more than five seconds gets a pause button. Do not take over scrolling.

A screenshot shows one moment. When something moves, capture the start, the middle and the end, and make sure that each one is a good still.
