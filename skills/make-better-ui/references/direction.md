# Finding the idea

An idea is a sentence that tells you what to do in places you have not thought about yet. "Modern and trustworthy" does not tell you what a divider looks like. "Yellow means we are holding your event" does.

## Start from the mechanism, not the wardrobe

Every product has a **wardrobe** (the objects, papers and materials around it) and a **mechanism** (what changes in the world when it runs). The wardrobe is easier to think of, so it comes first, and it leads everybody to the same place: a ledger, a ticket, a chart, a label, all on aged paper.

| Product | Wardrobe (leads to costume) | Mechanism (leads to design) |
|---|---|---|
| Webhook retries | mailroom, stamps, telegrams | something waits in the middle until the other side is ready |
| Savings runway | ledger, statement, coins | time gets longer or shorter; money turns into months |
| Bakery | flour, kraft paper, wood | twice a day there is a lot, and then it runs out |
| Ward handover | clipboard, chart sheet | responsibility for 24 people moves from one person to another |
| Tide exhibition | old charts, brass | the same place is land and sea on the same day |

Ways to find it:

- Say what the product does using only a **physical verb**: hold, drain, fill, sort, cross, shrink, wait, stack, overlap, cool down, hand over.
- Ask what is true **before and after** someone uses it, and draw the difference.
- Ask what the person is **afraid of** or hoping for, and show exactly that quantity.
- Look for a **number that moves**. What is its natural shape: a level, a distance, a count, a gap?

The wardrobe is allowed back later, in small doses, when it carries information. A magenta mark on a map-like page works because it means "do not miss this", as it does on sea charts. A paper texture means nothing.

## From sentence to screen

A direction is ready when you can answer all of these from the one sentence:

1. What is the biggest thing on the first screen?
2. What does the main colour mean?
3. What happens when something changes, or somebody interacts?
4. What does the smallest repeated detail look like (a list marker, a divider, a status)?
5. What is left out?

If two of them get the answer "whatever looks good", the sentence is a mood. Rewrite it.

## Using the deal

`deal.mjs` gives each direction a carrier, a ground, a layout and a type voice you did not choose. Work with the friction: ask "what would this product be if it *had* to be carried by one enormous sentence?" before deciding that it cannot be. A constraint is replaced only when it blocks the one job, for example a dark poster for something read outdoors in sunlight.

Three directions count as different when you could tell them apart as grey boxes, with the colours and typefaces removed.

## Choosing

Score nothing. Ask each direction:

- **Swap test.** Put a competitor's name on it. Does it still work? Then it is not finished.
- **Job test.** Does the thing that makes it memorable also help with the one job? The best ideas are the useful part of the page, not an illustration next to it.
- **Hands test.** Can you build it at full quality with what you have? A simple idea done perfectly beats a rich one done halfway. If it needs photographs or 3D that you cannot produce, choose another carrier.

Then push it. Whatever the idea does, do it once more strongly than feels safe: larger, emptier, denser, flatter. Timid execution is the most common way a good idea ends up looking average.

## Worked example

Brief: a page for a service that watches SSL certificates and warns before they expire.

- **Reflex:** dark page, green accent, monospace labels, terminal on the right.
- **Mechanism:** a countdown nobody is watching, except this.
- **A** (dealt: a scale across the full width, mid-tone ground, off-axis layout, wide type): the first screen is one line, 90 days long. Your certificates sit on it and drift towards the left edge, which is an outage. The page scrolls by days.
- **B** (dealt: one enormous figure, two inks, poster, condensed type): "11 days" fills the screen. It is the time left on this site's own certificate, and it is real.
- **C** (dealt: change of state, ground that changes, split at a seam): left of the seam is what your visitors see today, right is what they see the morning after expiry, the browser's full-page warning.
- **Choice: B with its number kept honest.** It could belong to no other product, it demonstrates the service on itself, and it needs only type. The small echo: every other date on the page is written as days left, never as a calendar date.
