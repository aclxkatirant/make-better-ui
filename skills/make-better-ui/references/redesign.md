# Improving a screen that exists

People asking for this want **their** product to look better. They do not want to meet a different product.

## 1. See it first

Take screenshots and run `check.mjs` before you change anything. Keep the "before" pictures. If you only have code, find out how it runs. If you only have a screenshot, say that you are rebuilding from it.

## 2. Sort what is there

**Must stay:** function, content, information structure, URLs, form fields, analytics hooks, accessibility that works, translations. Do not add or remove features. If you think one is wrong, say so in your message.

**Brand or default?** Treat something as brand, and keep it, if at least one is true:
- there is a logo file, brand guide or theme with names of its own that uses it
- it is a specific value used consistently in several places (not a framework's default palette)
- the user says so

Default: Tailwind's indigo and slate, shadcn's untouched theme, Inter nobody configured, gradients and shadows that vary from file to file, emoji icons. These may change.

Unclear cases: keep the logo and the main hue, change how they are used, and tell the user you assumed this.

**Good already:** name at least two things that work. Protect them.

## 3. Find the idea inside it

Look at what the screen is already trying to do and ask what gets in its way. Use step 1 of the skill (who, one job, mechanism), then choose one idea that makes the existing purpose stronger. The deal is optional here. Use it if the screen has no character to build on.

Choose how far to go, and tell the user which:

| Level | Changes | When |
|---|---|---|
| **Tighten** | spacing, type scale, contrast, states, consistency | the design is sound; "polish", "clean up" |
| **Recompose** | + hierarchy, layout, emphasis, component style | the parts are fine, the whole is flat; most requests |
| **Restart the look** | + ground, type, colour, idea | nothing was chosen, or the user asked for something new |

When the request does not say, use *Recompose*.

## 4. Work through the system, not the page

Change tokens and shared components first, then the screen. Check other screens that use the same components, because they change as well. Follow the conventions of the code base, and add no new dependency for looks alone.

Order: hierarchy and layout, then type, spacing, colour, material, states, words. Fixing shadows before hierarchy is wasted work.

## 5. Compare

Put before and after next to each other at the same size and answer honestly:

- Is the one job faster to do?
- Is everything that was there still there? Go through the list.
- Would a regular user know where they are?
- Is it better, or only different?

Show both pictures to the user, with a short list of what changed and what you left alone on purpose.
