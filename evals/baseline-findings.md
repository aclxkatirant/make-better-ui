# What agents do without the skill

Five briefs (see `briefs/`), one HTML file each, no design skill allowed. Recorded 24 December 2026, before the skill was written.

## Large model, asked to "make it look really well designed"

Four of the five runs were reviewed on screen. They were already distinctive and mostly free of measurable errors. What they had in common:

- The idea showed **how the product works or what the answer is**: months you can live on as filled blocks, a queue standing between senders and a dead server, a night half and a day half of one handover.
- Colour had a job. Yellow meant "we are holding your event" everywhere it appeared.
- Very large jumps in scale: a 178px figure over 16px text.
- Headlines stated facts: "You need $5,452 a month to stand still".
- The agents opened the page in a browser and fixed what they saw.

## Smaller models, plain request (Sonnet x5, Haiku x3)

| Observation | Runs |
|---|---|
| Cream or warm off-white page background | 8 of 8 |
| Direction described as a paper object: ledger, handover sheet, chart paper, "paper-toned" | 8 of 8 |
| Fraunces for headings | 5 of 8 |
| At least one text contrast failure | 5 of 8 |
| Layout is a centred column with text left and a box right, or stacked cards | 7 of 8 |

Single defects that one look at the page would have caught:

- The ward screen scrolls sideways at 1440px, the size it is used at.
- The main button in a site header is dark text on a dark background.
- A chart line leaves the plot area, and the caption says "getting worse" under a line that climbs.

## Conclusions the skill is built on

1. "Take inspiration from the subject's world" is not enough. It leads to a costume: the subject's old paperwork, on cream. The idea has to come from what the product **does**.
2. Models asked for variety return to the same few answers. Outside randomness is needed, not another list of banned looks.
3. Looking at the rendered page has to be a required step with evidence.
