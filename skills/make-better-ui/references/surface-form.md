# Forms and flows

The best form is short, and people always know where they are. Its beauty comes from order, rhythm and good answers to mistakes.

## Structure

- Remove every field that is not needed now. Ask for the rest later.
- Order from easy and interesting to personal and difficult. In a booking, the exciting choice (day, time, seat) comes first and the email last.
- One column. Two fields share a row only when they are read as one (postcode and city, month and year).
- Turn the central choice into the design: a calendar with real availability, a floor plan, a tide curve with entry times on it. The rest of the form stays quiet.
- Several steps: show how many there are, allow going back, never lose input. Fewer than about seven fields rarely need steps.

## Fields

- Label above the field, always visible. A placeholder is an example, not a label.
- Width suggests the length of the answer.
- Field, button and select share height, radius and text size. Text is at least 16px, or iOS zooms in.
- Right keyboard and autofill: `type`, `inputmode`, `autocomplete`.
- Two to five options are shown openly instead of hidden in a select. Accept the formats people type, and tidy them up yourself.
- Mark the optional ones when most are required.

## Mistakes

- Check when the field is left, not while typing. Remove the message as soon as it is right.
- Message beside the field, with a word and an icon and not only a colour, connected by `aria-describedby`. Say how to fix it.
- On submit, move the focus to the first error. Keep everything that was entered.

## The button

It says what it does and what it costs: "Book 2 tickets, £28". It stays enabled. While working, it keeps its width and shows progress. Put a summary of the decision right next to it.

## Afterwards

The success screen is a designed moment, and usually forgotten: what happened, what comes next and when, how to change it. This is a good place for the idea to appear once more.
