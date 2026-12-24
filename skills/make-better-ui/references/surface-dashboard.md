# Dashboards

A dashboard answers the same few questions every day, faster than yesterday. People look at it for five seconds, or for eight hours. It is beautiful when the state of things is visible **before** anything is read.

Read [surface-app.md](surface-app.md) for tables and behaviour, [charts.md](charts.md) before drawing a chart, and [quiet.md](quiet.md) unless there is a reason to be loud. Default to quiet: the data is the only thing that should move or shine.

## The reflex to set aside

Sidebar with eight links on the left, "Welcome back, Anna", four equal cards with an icon, a number and a green percentage, a smooth area chart with a gradient, a doughnut, a table with pastel pills. It fits a gym and a bank equally well, because it was made from components and not from questions.

The frame itself is not the mistake. A product with several sections needs navigation, and a row of figures is a good way to start. What makes the reflex weak is that nothing in it was decided. See *The familiar frame, done well* below.

## 1. Questions first

Before layout, fill in this table. Each row becomes one area on the screen. An area without a row is left out.

| Question, in the user's words | Answer looks like | Compared with | If it is bad, they will | How often |
|---|---|---|---|---|
| Will the evening ferries be full? | one level per sailing | capacity, same day last week | put on a second boat | every hour |
| Which boat is late? | the boat, minutes, reason | timetable | call the harbour | when it happens |

Order the rows by *how often* times *how much it costs to miss it*. The first row gets the most area. The last ones may be a single line.

**Every number in the request appears on the first screen**, at the size its row deserves. That includes the dull ones.

## 2. One picture of the whole

Give the dashboard one main element that shows **the whole system at once** in the shape of the subject: all boats on their route, all samples on their way through the lab, all beds, all shelves. Not a figure with a chart next to it, but the thing itself, drawn from data. This is where the idea lives, and it is what people will remember.

Good main elements have three properties:

- They hold every item, not a sample. Forty sites are forty marks.
- What is normal is quiet. What is off stands out by position or size, and then by colour.
- They are the navigation: point at a mark to read it, click it to filter the rest.

If the subject really is one quantity over time, the main element is one excellent chart with its finding as the title.

## 3. Build the grid

- Use the full window: 24px margins, 12 columns, or fixed side areas with a flexible middle. No centred column.
- **Unequal areas.** One main area of about half the surface, two or three medium ones, the rest small. Four equal boxes in a row mean that nobody decided.
- Align across areas. The first baseline of every area title sits on the same line, and so do the figures. Columns in different areas share edges.
- Separate with space and hairlines on one continuous surface. A filled panel only where something really is a different layer. Never a box inside a box.
- Areas that belong together touch. Cause sits next to effect: the fault beside the loss, the campaign beside its orders.
- Check 1280x720, 1440x900 and 1920x1080. The first screen of a daily tool needs no scrolling at 1440x900. For wall screens, test legibility at a third of the size.

### The familiar frame, done well

For an admin panel or a product with several sections, sidebar + row of figures + main chart + lists is a sound choice. People know where to look. Then the quality has to come from decisions like these:

- **Figures share one surface.** One long panel divided by hairlines, not four floating cards. Each cell has label, value, note and a small line of its history, on the same four baselines.
- **One hue tells now from before.** Today in the full accent, earlier days in a dark shade of the same hue. The eye lands on today without a label.
- **Every state is drawn, and explained.** No run that day, a run that failed, still running: each has its own mark under or in the chart, and a plain-word legend with it.
- **Two columns with different work.** The wide one holds history and tables, the narrow one holds health and what comes next. Two to one, not half and half.
- **The accent stays rare.** Selected page, today, the one main action. Green and red appear only as small state marks, and always with a word.
- **Rows with a second line.** Name in ink, circumstance under it in second grey. A thin level line under a row can show its share without another column.
- **Navigation is calm.** Plain words, one icon set, one selected item. Account at the bottom, nothing competing with the content.
- A greeting is fine if the line below it carries news: the date, and when the data was last collected.

What usually spoils this frame: labels too dim to read, axis dates that touch each other, a duration breaking over two lines, a dot whose colour is the only information, a caption saying "no data" above a line that has data.

### On a dark ground

Ground near black and neutral. Panels are at most one step lighter and carry a hairline of white at 10 to 14%. The line does the separating, not the fill. One accent that can glow, such as yellow, green or orange, with a dark shade of itself for past values. Any light behind the page is so weak that you only notice when it is removed.

## 4. Numbers

A figure is a small composition with four parts: **label, value, unit, comparison**.

```
Boarded today                 label, 13px, second grey
4,318 people                  value 28 to 40px, unit smaller and lighter
312 more than last Thursday   comparison in words, 13px
```

- Say what the comparison is with. "+12%" alone is not information. "12% more than last Thursday by this hour" is.
- Today is not finished: compare it with the same hour, not with a full day.
- Colour the comparison only when somebody should act. Rising costs are not green.
- One figure may be large. If all are large, none is. The others live in a row or a table with tabular figures.
- Round for the decision: 1.28 M on the overview, exact on pointing.
- Values that update in place do not make the layout jump: fixed width, tabular figures, no count-up animation.

## 5. Beautiful, not only correct

In blind tests, dashboards made with the rules above were judged more useful and less beautiful: grey, small and cold. Correct is the floor. Do all five of these.

- **Readable without leaning in.** Base text 14 or 15px, secondary text never under 13px, with at least 5.5:1. If it does not fit, show fewer things: ten rows that matter and "28 more, all normal" instead of 38 equal ones. Items without news become one line together, or a dense strip of marks.
- **One area with presence.** The main element gets about half the surface, large type for its title (24 to 40px) and the best drawing on the screen. It may stand on its own ground, darker or tinted, while everything else stays plain. Squint: one thing has to stand out in weight, not ten things in equal grey.
- **Warmth from the subject.** A quiet dashboard may still have a colour family: a pale tint for what is selected, the full tone for data, a deep one for ink. Take the hue from the brand or from the thing itself, also when the deal says otherwise: a black and turquoise screen reads as finance, whatever is sold on it. Goods that people buy with their eyes are shown: a small picture, a swatch of the real fabric or paint, a drawn silhouette.
- **The shape of time.** Where something is live or daily, show the course of the day or period, not only the state right now. A line across a wide area gives a dashboard its landscape.
- **Two textures.** Alternate dense areas (tables) with open ones (a figure with space around it, a large drawing). Uniform density is what makes a tool look like a spreadsheet.

Urgent things look urgent: a warm, strong tone for what costs money now. Calm blue for a loss is a wrong signal. If a mark flags some rows, the rule is written next to it, and every row that meets the rule has the mark.

## 6. Details that make it feel designed

- **Freshness.** One place says when the data was last updated, and changes when it is stale. "Live" is claimed only when it is.
- **Period control** next to the title it affects, with the actual dates written out. Comparison is on by default.
- **Linked pointing.** Pointing at a day, a row or a mark highlights the same thing in every other area. This does more for the feeling of quality than any decoration.
- **Statuses** as shape plus word: a small mark in front of plain text. Pastel pills in every row turn a table into confetti.
- **Navigation when there is somewhere to go.** With one screen there is no sidebar. With several sections, a narrow list. Do not invent links to pages nobody asked for.
- **The first line carries news.** "Two boats late, evening nearly full" is better than a greeting alone. Icons only where they help to find something again.
- **Good day, bad day.** Try the layout with nothing wrong and with everything wrong. On a good day it should look calm and say so.
- **One typeface, fixed sizes.** Steps of about 1.2 between sizes, in px or rem, not sizes that grow with the window. Character comes from the main element, not from a display face in the labels.
- **Loading** shows the shape of what comes, area by area. No spinner over the whole screen.
- **One signature move.** Controls, tables and navigation work the way people know. The subject shows in one place, and it can be named: "the round trip of each ferry is drawn as one line".
- **First day.** With no data, each area says what will appear there and how to start it.

## 7. On a phone

Not the same screen, narrower. The main element becomes simpler or turns by 90 degrees, then come the things that need action, then the figures as a list. Tables become rows with two lines. Wide charts show a shorter period instead of smaller type.

## 8. Check the arithmetic

Sample data has to survive a careful reader. Before you finish, verify with a script and not by eye:

- Parts add up to totals, and percentages to 100.
- The figure in the title equals the last point of its chart and the sum of its table.
- Comparisons are correct in value and in direction.
- The number of items in a list matches the count next to it.
- Areas do not contradict each other. Take each item that appears twice and read both places: a boat that broke down yesterday cannot have carried people this morning.

Generate the sample data in one place and compute everything shown from it. Hand-typed totals go wrong.
