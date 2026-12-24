# The finishing pass

Read this when the design stands and before the last look. Nobody notices any one of these points. Together they are the difference between "looks nice" and "somebody cared".

## 1. Break it with real data

Sample data is chosen, without meaning to, so that the design looks good. Undo that. Put a second data set behind a development switch (`?data=worst`) with values that real people produce:

| Kind | Try |
|---|---|
| Names | `Aleksandra Wiśniewska-Kowalczyk`, `Jo`, a company with four words |
| Text without spaces | a long e-mail address, a file path, a URL |
| Counts | 0, 1, 12,840. "1 members" is a bug: use `Intl.PluralRules` |
| Amounts | 0, a negative one, one ten times larger |
| Missing | no picture, no phone number, no comparison period |
| Lists | none, one, seven, a thousand |
| Language | labels 40% longer, as in German |

Then look at 320px, at 200% zoom, and at the widest window. Usual causes and repairs:

- Text pushes the button out of the row: `min-width: 0` on the text, `flex-shrink: 0` on the button, icon and picture.
- An address runs over the edge: `overflow-wrap: anywhere` on that element.
- A badge or a duration breaks over two lines: `white-space: nowrap`, and decide what gives way instead.
- A cut name has its full form on pointing, on focus and in the detail view.
- "340 days ago": switch to a date after a week.

## 2. Every control, every state

At rest, pointed at, focused, pressed, selected, disabled, loading, error. Checked with the keyboard as well as the mouse.

- **Pressing is felt.** A 1px drop, or `scale(.97)`, within 100ms.
- **Width stays** while a button loads. The label stays readable, with the progress beside it.
- **Success is quiet.** If the result is visible, no message. Messages are for failures and for things that happen out of sight. A failure message stays until it is dealt with, and offers the next step.
- **Undo instead of "Are you sure?"** for anything that can be undone, for 5 to 10 seconds. Ask first only for what cannot, and name the thing in the button: "Delete 3 backups".
- **Copied:** the label itself changes for two seconds.
- **State in the address.** Filters, tabs, period and the open item survive a reload and can be sent to a colleague.

## 3. Things that float

- Menus grow from the control that opened them (`transform-origin`), dialogs from the centre.
- Nothing is clipped: use `<dialog>` or `popover`, not an absolute box inside a scrolling one. Near an edge they flip.
- Escape closes, focus returns to where it was, and the page behind neither scrolls nor takes focus (`overscroll-behavior: contain`).
- A tooltip waits before the first appearance. While one is open, its neighbours appear at once.

## 4. What the browser leaves unstyled

- `color-scheme: dark` on dark pages. Without it scrollbars, date pickers and selects stay white. On Windows give `select` and `option` their own ground and text colour.
- `::selection`, `caret-color`, `accent-color`, autofill, placeholder, `::backdrop`, `text-underline-offset`, a favicon, `<meta name="theme-color">` in the colour of the ground.
- `scroll-margin-top` on targets under a fixed header.
- `text-wrap: balance` on headlines, `pretty` on paragraphs. A non-breaking space between number and unit: `10 MB`, `₺ 1.250`.
- Real quotation marks and a real ellipsis. `Intl.NumberFormat` and `Intl.DateTimeFormat` in the language of the page.
- Width and height on images, so that nothing jumps.

## 5. Eyes over arithmetic

Correct these only in the picture, after looking at it enlarged:

- An icon in a circle, a play triangle, a figure in a badge: centred by weight, not by box.
- Large type starts a few pixels inside its box. Pull it out so that its stem sits on the same edge as the text below.
- Text beside an icon: the middle of the small letters, not of the line box.
- More space above a heading than below it, so that it belongs to what follows.
- An inner corner is the outer corner minus the gap.

## 6. Take one thing away

Go through the screen and remove what repeats: a subtitle that says the title again, a count that is visible anyway, a box around a single thing, a line next to a change of tone. Keep it if removing it loses a difference, an instruction or a way back.
