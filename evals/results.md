# Results

Recorded on 24 December 2026. The requests are in [briefs](briefs), and the behaviour without the skill that it was built on is in [baseline-findings.md](baseline-findings.md).

## How it was done

- Each request went once to an agent without any design skill, and once to an agent of the same model that was told to use this skill. Both got the same text, the same rules and an empty folder.
- Models: Claude Sonnet, and Claude Haiku where it says so.
- Two judges saw screenshots of both answers, side by side: the first desktop screen, the long page and the phone. They did not know what they were comparing. Left and right were random, and swapped between the two judges. The judges were AI models too.
- Judges gave an overall preference and separate votes, one of them for beauty.
- The skill was changed between the rounds, using what the judges criticised. The table names the version.

## Preference

ROWS

Both judges agreed on the overall winner in every pair of every round.

## Beauty

Beauty was voted on separately, and it is where the dashboards were weakest.

| Round | Votes for the skill | Tie | Votes against |
|---|---|---|---|
| Dashboards, first version | 5 of 8 | 0 | 3 |
| Dashboards, after the changes | 6 of 8 | 1 | 1 |

The first dashboards were more useful, but "grey, small and a little cold". That led to the section *Beautiful, not only correct*. The subscription dashboard still did not win on beauty: one tie, one vote against.

## Measured faults

`check.mjs` was run at 1440 and 390 pixels on everything that was compared.

| | Pages | Pages with at least one measured error |
|---|---|---|
| Without the skill | FAULTS_NO |
| With the skill | FAULTS_YES |

The skill tells the agent to run this checker, so zero is what should happen. It shows that the step is carried out, not that the pages are better. The most frequent faults without it were pale text, pages that scroll sideways, and one dashboard whose script had an error, so that its figures stayed at zero and its charts empty. That agent had not opened its page.

## Sameness

A separate agent saw all first-round pages without and with the skill, and counted design directions.

- Without: 3 or 4 different directions in 8 pages. Seven or eight had a cream ground.
- With: 5 or 6 in 8 pages. It also found habits of the skill itself: a very large headline or figure on all 8, a horizontal axis on 6. Since then `deal.mjs` takes two of these habits off the table each time.

## What the skill lost, and what was criticised

- **Webhook service, Haiku:** the page without the skill was slightly preferred. The skill's version had a worn-out headline, two lines of large type that touched, and a cut-off log.
- **Freelancer finances, Sonnet:** slightly lost. A word lay across the edge of a panel, and the working lists were below the first screen. Both are rules now, and the first one is measured.
- **Shop dashboard:** an early version answered "professional" with a loud pink poster. That is why there is a quiet tone. In the final version the judges found black and turquoise more like finance than like textiles.
- **Again and again:** small text and high density in dashboards. The judges saw reduced pictures, which makes this look worse than at full size, but the point stands.
- **Labels crossed by lines** in the solar dashboard. The checker now looks for this.

## Limits

- One attempt per request and side. Another attempt could turn out differently.
- Few requests. AI judges may share tastes with the AI designers.
- The three dashboards for shop, solar and subscriptions were used to improve the skill and then tested again. Only the backup service was new in the last round.
- From the monitoring page on, the agents on **both** sides could see a note about the taste of this repository's owner (quiet, neutral, precise). It probably made the pages without the skill better than usual.
- One of the pages without the skill (shop) was broken, which decided that pair.
- A larger model that was asked for "really well designed" pages was already good without the skill. Four of its five pages were reviewed. The skill was not compared on that model.
- It was not compared with other design skills.
- Nobody tested the designs with real users, screen readers or real phones.

## Cost

| Sonnet, median | Tokens | Time |
|---|---|---|
| Without the skill | about 64,000 | 67 seconds |
| With the skill | about 119,000 | 8 minutes |
