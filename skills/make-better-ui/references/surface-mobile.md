# On the phone

For most public pages this is the main version. Look at it at 390px, and once at 360px.

- **Recompose.** A full-width diagram turns vertical. A seam becomes top and bottom. A poster keeps its size and crops harder. If the carrier has simply disappeared behind `display: none`, the phone version has no design.
- **First screen** (about 390 × 660 visible, with browser bars): identity, answer, action. Decoration does not push the answer below it.
- **Type:** body 16 to 17px. Display type may stay huge, 14 to 22vw, if the longest word fits. Reduce the number of levels, not the contrast between them.
- **Margins** of 16 to 20px, and let the carrier touch the edges. Fewer boxes: a card with a margin and padding inside a page margin loses a fifth of the width.
- **Targets** 44px, 8px apart, with frequent ones in the lower half. Nothing important only on hover.
- **Navigation:** if there are four links or fewer, show them. A menu is for more than that.
- **Tables** become rows with two or three facts, or scroll inside their own container with the first column fixed and a visible cut-off. The page itself never scrolls sideways.
- **Bars at the bottom:** `padding-bottom: env(safe-area-inset-bottom)`, and use `100svh` or `100dvh` instead of `100vh`.
- **Native behaviour:** `tel:` links, map links, the share sheet, date and time inputs.
- **Forms:** see [surface-form.md](surface-form.md). The active field and its button stay visible above the keyboard.
- **Weight:** phones are slower. Simplify a heavy animation or canvas, and stop it when it is out of view.
