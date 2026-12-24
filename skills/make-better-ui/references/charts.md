# Charts

## Do you need one?

| What people need | Use |
|---|---|
| One value | the figure with its comparison |
| One value and its direction | figure and sparkline |
| A share of a whole | one bar with segments, or "3 of 8" |
| Exact values | a table, with small bars in the cells if size matters |
| Shape, change, outliers, relation | a chart |

## Which one?

| Question | Form | Instead of |
|---|---|---|
| How does it change over time? | line, up to four. Beyond that small multiples with the same scale | ten colours in one plot |
| How do single periods compare? | bars from zero | smoothed areas |
| Which is largest? | horizontal bars, sorted, names on the left | doughnut, treemap |
| Why did the total change? | waterfall: start, gains, losses, end | two totals and a percentage |
| Are we where we should be? | actual line against a band of what is expected | gauge, speedometer |
| Where are people lost? | bars that shrink step by step, with the loss written between them | funnel drawing |
| When does it happen? | grid of weekday by hour, one hue | seven lines |
| How are values spread? | dots or a histogram | an average |
| Which of many is off? | one mark per item on a common scale, sorted | a map, unless place is the point |
| What happened to each item? | one row per item, time to the right | a pile of status pills |

## Draw it well

Hand-written SVG is fine and gives full control. If the project has a chart library, use it, and override its theme completely: its defaults are what makes charts look alike.

**Scale and plot**
- Compute the scale from the data with a margin, using round steps (1, 2, 5, 10). Three to five grid lines. Bars start at zero. Lines need not, but then say so.
- Leave room for labels inside the drawing: widest label on the left, half a label at the right end.
- Straight segments, or `monotone` curves. Free splines invent peaks that never happened.
- Clip the plot area, not the labels. Test with a negative value, a zero and one value ten times larger.

- One vertical scale. Two scales in one plot can be made to show any relation. Draw two small charts under each other instead.

**Ink**
- The data is the darkest or most saturated thing. Lines 1.5 to 2px, grid at 6 to 10% ink, no frame, no ticks.
- One series in ink or the accent, the comparison in grey, thinner or dashed. More series: vary lightness within one hue first, then hue.
- A fill below a line only when the area means something, such as an accumulated amount or a gap between two lines. Flat and pale, without a fade to nothing.
- **A missing or unfinished day is not a zero.** A line that ends in a sudden drop because today has just begun is a false alarm. End the line at the last complete value, draw today as its own open mark, and leave a gap with a small mark where nothing was measured.
- Axis labels never touch. If the last date matters, drop the one before it.
- Bars: gap about a third of the bar, corners square or 2px at the outer end.
- Projected, estimated or incomplete parts look different: outlined, dashed or hatched. The current day is not finished, so mark it.

**Words**
- The title is the finding: "Boarding slows after 18:00". Under it, small: what is plotted, unit, period.
- Label lines at their end, next to a mark in the colour of the line. The words themselves stay in ink, because most data colours are too pale for text. A legend only when that is impossible.
- Where something changed, mark the moment it began: "since 14:20". People ask for the start before they ask for the value.
- No line runs through a word: move the label, or give it an outline in the colour of the ground (`paint-order: stroke`).
- Mark the two or three points that matter, with value and reason. Not every point.
- Axis labels at 11 to 13px **as shown on screen**. An SVG with a viewBox shrinks its text on a phone, to 6px and less. Draw for the real width: measure the container, redraw on resize, and use fewer labels when it is narrow.
- Horizontal text only. Long names go on the left of horizontal bars.
- Units on the top grid line only. Thousands and dates follow the language of the page.

**Interaction**
- The nearest point is found by horizontal position across the whole height. Nobody should have to hit a 3px dot.
- A thin vertical line, a ring on the point, and values in a fixed place or in a tooltip that stays inside the window and never covers the point.
- Arrow keys move between points. `role="img"` with a summary as label, and the values available as a table.
- Draw the finished state first. Animate only changes, below 300ms.

**Colour**
- Status colours are reserved for status, and are not used as series colours.
- Sequence: one hue from light to dark. Above and below something: two hues with a neutral middle. Categories: at most six, similar in weight, told apart also by label.
- Check in greyscale and against the ground: 3:1 for lines and bars that carry information.

## Look at every chart on its own

Open the screenshot and answer in words: What does it say in two seconds? Does the title agree with the shape? Does anything leave the plot, collide or get cut? Is the highest point really the highest value? Then compare one plotted value with the data.
