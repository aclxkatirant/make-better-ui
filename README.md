# Make better UI

A skill for AI agents that build user interfaces. It helps them design pages, apps and dashboards that look decided instead of generated.

[Türkçe](README.tr.md)

![Four dashboards made from the same request by the same model, without and with the skill](docs/images/dashboards.webp)

*Same request, same model, one attempt each. The empty panels in the second row on the left are what the agent delivered: it had not opened the page.*

## Why

Ask an agent for a landing page and you get cream paper, a characterful serif, text on the left, a box on the right. Ask for a dashboard and you get four cards, a chart and a table. In our first test all eight pages had a cream background, whether the product was a bakery or a hospital ward.

Telling a model what to avoid only moves it to the next habit. So this skill is a process:

1. **Understand** who uses the screen, for which one job, and what the product actually *does*.
2. **Find an idea** in that, not in the look of the trade. The agent writes down its first reflex and sets it aside. A small script deals starting constraints from outside its habits.
3. **Decide in writing.** `DESIGN.md` records every choice with a reason that is true only for this product.
4. **Build** the part that carries the idea first.
5. **Look and fix.** The agent takes screenshots, opens them, names the three weakest things and changes them. At least twice.

## Install

**Claude Code**

```
/plugin marketplace add aclxkatirant/make-better-ui
/plugin install make-better-ui@make-better-ui
```

**Other agents, or by hand:** copy the folder `skills/make-better-ui` to where your agent looks for skills, for example `~/.claude/skills/` or `~/.agents/skills/`.

The scripts need [Node.js](https://nodejs.org) 22 or newer, and an installed Chrome or Edge for the screenshots. There is nothing else to install. Without them the guides still work, but the agent cannot see its result.

## Use

Ask as you normally would:

> Design an admin panel for our backup service. Dark, professional. We back up 24 servers every night.

> This settings page looks generic. Improve it, but keep the menu.

- Say **clean, minimal** or **professional**, or name a site you like, and the design stays quiet: neutral ground, one accent, precision. Dashboards are quiet by default.
- What you ask for wins over the skill. If you want dark, a brand colour or a sidebar, you get it.
- For a small fix the agent follows your existing design and skips the process.

## What is inside

| Part | For |
|---|---|
| [SKILL.md](skills/make-better-ui/SKILL.md) | the process |
| [references](skills/make-better-ui/references) | guides that are read when needed: direction, type, colour, composition, material, imagery, charts, motion, writing, quiet designs, the finishing pass, critique, redesign |
| surface guides | landing pages, dashboards, apps, forms, phones |
| [studies.md](skills/make-better-ui/references/studies.md) | what resend.com, vercel.com, cloudflare.com, apple.com, netflix.com and others do, read from their code |
| [motion-recipes.html](skills/make-better-ui/assets/motion-recipes.html) | a running page with animations to take from: menus, tabs, dialogs, cards that change columns, rolling digits |
| `deal.mjs` | starting constraints from outside the model's habits |
| `look.mjs` | screenshots at desktop and phone size, in slices, and blurred |
| `film.mjs` | films an animation frame by frame, so that the agent can look at it |
| `check.mjs` | contrast, overflow, clipped or colliding text, charts, focus, fonts, and questions about habits |
| `fonts.mjs` | checks that a Google font exists and has the letters you need, such as ğ, ş, İ |

The checker and the camera also work on their own:

```
node skills/make-better-ui/scripts/check.mjs https://example.com
node skills/make-better-ui/scripts/film.mjs page.html --click "#menu"
```

### Animation

An agent cannot see movement in a screenshot, so its animations are often broken in the middle. `film.mjs` slows the page down and lays the frames side by side:

![The same card moving to the next column, frame by frame, without and with the skill](docs/images/motion.webp)

*The same request, answered without and with the skill. Above, the card is cut off at the edge of its column, under a dimmed page. Below, it stays whole. The film also shows a stray dot beside the card, which has been fixed in the recipe since.*

## Does it work?

We gave the same request to the same model with and without the skill, and asked two judges, who did not know which was which, to choose. The judges were AI models as well.

| Round | Requests | Skill preferred |
|---|---|---|
| First version | 8 (five subjects, two models) | 6 |
| Third version | 4 new subjects | 4 |
| Dashboards and a quiet page | 4 | 4 |
| Dashboards again, after changes | 4, one of them new | 4 |
| Latest version: a landing page and an animated job board | 2 new subjects | 2 |

Both judges chose the same winner every time.

Read this with care: one attempt per request, few requests, AI judges, and the skill was improved between the rounds. The comparison is with an agent that uses **no** design skill, not with other skills. A strong model with a detailed design prompt was already good without it. The details, including what the skill lost, are in [evals/results.md](evals/results.md).

![Pages for a choir, a developer tool and a museum, without and with the skill](docs/images/pages.webp)

![A quiet page for a monitoring service, without and with the skill](docs/images/quiet.webp)

## Limits

- It takes longer and uses more tokens. In our runs with Sonnet the median was 8 minutes instead of 1, and about twice the tokens.
- It does not replace knowing your users. Sample figures, names and prices in a design are invented until you replace them. The agent is told to list them.
- `check.mjs` finds measurable faults. It cannot tell whether something is beautiful.

## Thanks

Several public skills and guides were read while this one was written. What was learned from each is in [docs/sources.md](docs/sources.md).

[MIT](LICENSE)
