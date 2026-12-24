<div align="center">

<img src="docs/images/logo.svg" width="192" alt="Make better UI logo: a pixel art browser window with one watchful eye">

# Make better UI

**A UI design skill for AI agents.**<br>
Beautiful, professional interfaces instead of AI slop, because the agent looks at what it made.

[Install](#install) · [How it works](#how-it-works) · [What it covers](#what-it-covers) · [Results](#does-it-work) · [Türkçe](README.tr.md)

</div>

<br>

Ask an AI agent for a landing page and you get the same page as everyone else. Ask for a dashboard and you get four cards, a chart and a table.

Make better UI gives the agent a design process: find one idea in what the product really does, write down every decision with its reason, build it, then open it in a browser and fix what is weak. It is for dashboards, landing pages, web apps, forms, charts and UI animations, in HTML, CSS, Tailwind, React, Vue or Svelte.

## Install

**Claude Code**

```
/plugin marketplace add aclxkatirant/make-better-ui
/plugin install make-better-ui@make-better-ui
```

**Codex, Cursor, Gemini CLI and other agents**

```
npx skills add aclxkatirant/make-better-ui
```

**By hand:** copy [`skills/make-better-ui`](skills/make-better-ui) into the folder where your agent looks for skills, such as `.agents/skills/` or `.claude/skills/`.

Then ask the way you always do:

> Design an admin panel for our backup service. Dark, professional. We back up 24 servers every night.

> This settings page looks generic. Make it better, but keep the menu.

## How it works

<table>
<tr>
<td width="84" align="center"><img src="docs/images/step-understand.svg" width="54" alt=""></td>
<td><b>Understand.</b> Who uses this screen, for which one job, and what does the product actually do?</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-idea.svg" width="54" alt=""></td>
<td><b>Find an idea.</b> The agent names its first reflex and sets it aside. A small script deals starting limits from outside its habits.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-decide.svg" width="54" alt=""></td>
<td><b>Decide in writing.</b> <code>DESIGN.md</code> holds each choice of type, colour, layout and motion, with a reason that is true only for this product.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-build.svg" width="54" alt=""></td>
<td><b>Build.</b> The part that carries the idea comes first, at full quality, with real content and every state.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-look.svg" width="54" alt=""></td>
<td><b>Look, then fix.</b> The agent opens screenshots of its page, names the three weakest things and changes them. At least twice.</td>
</tr>
</table>

What you ask for always wins. If you want dark, your brand colour or a sidebar, you get it. Say *clean*, *minimal* or *professional*, or name a site you like, and the design stays quiet. For a small fix the agent follows your existing design and skips the process.

## What it covers

| For | Guides |
|---|---|
| **Screens** | [dashboards and admin panels](skills/make-better-ui/references/surface-dashboard.md), [landing pages](skills/make-better-ui/references/surface-landing.md), [web apps](skills/make-better-ui/references/surface-app.md), [forms](skills/make-better-ui/references/surface-form.md), [phones](skills/make-better-ui/references/surface-mobile.md) |
| **Craft** | [typography](skills/make-better-ui/references/typography.md), [colour and dark mode](skills/make-better-ui/references/color.md), [layout](skills/make-better-ui/references/composition.md), [charts](skills/make-better-ui/references/charts.md), [imagery](skills/make-better-ui/references/imagery.md), [interface text](skills/make-better-ui/references/writing.md) |
| **Animation** | [when and how things move](skills/make-better-ui/references/motion.md), with [recipes that run](skills/make-better-ui/assets/motion-recipes.html): menus, tabs, dialogs, cards that change columns, rolling digits |
| **Existing pages** | [redesign without losing what works](skills/make-better-ui/references/redesign.md), [finishing](skills/make-better-ui/references/finish.md), [critique](skills/make-better-ui/references/critique.md) |

### Tools that give the agent eyes

| Script | What it does |
|---|---|
| `look.mjs` | takes screenshots at desktop and phone size, in slices, and blurred to test the hierarchy |
| `check.mjs` | measures contrast, overflow, clipped text, chart labels, focus and fonts |
| `film.mjs` | films an animation frame by frame, because a screenshot shows no motion |
| `deal.mjs` | deals starting limits, so that two products do not end up with the same page |
| `fonts.mjs` | checks that a web font exists and has the letters you need, such as ğ, ş, İ |

They need [Node.js](https://nodejs.org) 22 or newer and an installed Chrome or Edge. There are no packages to install. They also work on their own:

```
node skills/make-better-ui/scripts/check.mjs https://example.com
```

## Does it work?

The same model got the same request with and without the skill. Two judges, who did not know which was which, chose the better design.

| | Without | With |
|---|---|---|
| Chosen by both judges, of 22 comparisons | 2 | **20** |
| Pages with a measurable fault | 13 of 19 | **1 of 22** |
| Median time per page | **1 minute** | 8 minutes |

The judges were AI models, each request was tried once, and the skill was improved between rounds. It was compared with an agent that uses no design skill, not with other skills. Large models gain less, because they design well already. Every round, with its losses and pictures, is in [evals/results.md](evals/results.md).

## Questions

**Which agents does it work with?** Any agent that reads the open `SKILL.md` format. It was tested with Claude Code. The installer also places it for Codex, Cursor and Gemini CLI, but no designs were tested there.

**Does it bring a component library or a fixed style?** No. It uses your stack and your components, and the look comes from your product.

**Does it cost more?** Yes, about twice the tokens, because the agent looks at its work and corrects it.

**What does it not do?** It cannot tell you whether something is beautiful, only whether it is broken. Names, prices and figures in a design are examples until you replace them.

## Thanks

What was learned from other public design skills is in [docs/sources.md](docs/sources.md). The pixel art was drawn with [codixel](https://github.com/mankidev/codixel).

[MIT](LICENSE)
