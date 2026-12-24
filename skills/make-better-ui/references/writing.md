# Words and content

Copy is the part of a design that is read most and designed least. Write it before the layout.

## Headlines say something

A headline makes a statement that would be false for a competitor, or answers the question people came with.

| Says nothing | Says something |
|---|---|
| Never miss a webhook again | Webhooks that wait for your server |
| Your finances at a glance | 5.4 months, 0.8 less than in September |
| Fresh bread, baked with love | Ekmek 7'de, 4'te. |
| Powerful analytics | You need $5,452 a month to stand still |

Read only the headings from top to bottom. They should tell the whole story.

Patterns that have worn out: "X, without the Y", "Not just A. B.", "Your server went down. Your webhooks didn't.", three one-word sentences in a row, "Meet ___", "Built for teams who ___", "Everything you need to ___".

## In the interface

- Buttons name what happens: "Remind Halden & Rowe", "Move $1,441 to tax". The same word stays through the flow: *Publish*, then *Published*.
- Name things as the people using them do, not as the database does.
- Errors: what happened, why if it helps, what to do. No "Oops".
- Say each thing once. A small label above a heading that repeats the heading can go. So can an intro sentence that announces the section.
- Sentence case. No exclamation marks. No emoji. No sentence that would survive on any other site.
- Explain a term where it first appears, or use a plainer one.

## Sample data

- Believable for the place and trade: names from the real mix of people there, amounts that are not round, times that make sense.
- It adds up. Totals equal their rows, percentages match, "getting worse" stands next to a line that falls, dates fit the weekday.
- It includes the awkward cases: a long name, an empty field, one overdue item.
- Today's date is the real one, or clearly fixed.

## Do not invent proof

No made-up customers, logos, quotes, ratings, user counts, prices, certifications or opening hours presented as real. Leave the section out, or mark the value visibly: `[street and number]`. List them in your final message. Placeholders in a finished-looking page get published.

## Languages other than English

Write in the language. Do not translate English marketing into it.

- Set `lang`. It affects hyphenation, quotation marks, screen readers and uppercase.
- **Turkish:** dotted and dotless i. `text-transform: uppercase` is right only with `lang="tr"` (i becomes İ, ı becomes I). In JavaScript use `toLocaleUpperCase('tr')`. Suffixes on numbers and names take an apostrophe and follow the spoken vowel: 7'de, 4'te, 16.00'da, Kadıköy'de. Times are written 07.00 or 07:00; use one of them. Prices are 1.250,00 ₺. Choose *sen* or *siz* and keep to it. Headlines work well as short ordinary sentences, while word-for-word versions of English slogans sound wrong.
- **German, Finnish:** plan for long words, with `hyphens: auto` and a smaller display size.
- **Arabic, Hebrew:** `dir="rtl"`, logical properties (`margin-inline-start`), a typeface drawn for the script, no letter spacing in Arabic.
- **Chinese, Japanese, Korean:** more line height (1.7 or so), no italics, weight and size for emphasis, `word-break: keep-all` for Korean.
