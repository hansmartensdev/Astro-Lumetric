---
title: AI assistants
description: The files that tell Claude Code, Codex, Cursor and other assistants how the theme works.
group: The theme
order: 6
---

`AGENTS.md` and `.agents/velocity.md` tell an AI coding assistant where things are in Astro Lumetric and which rules keep a change in line with the theme: the two designs, the colours, the shared parts every page is built from, the product's pages, sign-in, the languages, the forms and the header. `CLAUDE.md` points Claude Code to them, and `.agents/components.md` describes each of Velocity's components.

The skills in `.agents/skills/` walk an assistant through common tasks; `.claude/skills/` holds the same skills for Claude Code:

| Skill | For |
|-------|-----|
| `velocity-add-page` | A new page, with its route and words |
| `velocity-add-component` | A new or restored component |
| `velocity-add-content` | A post, or a new collection |
| `velocity-add-locale` | Another language |
| `velocity-connect-forms` | The forms and a provider |
| `velocity-rebrand` | A new colour, font or logo |
| `velocity-start-site` | The whole site from a brief |

The skills come from Velocity. Where one differs from this theme, `AGENTS.md` and these docs describe the theme as it is: `velocity-rebrand`, for one, changes the colour through `--brand-hue`, but this theme sets its colours directly in `src/styles/themes/` and picks one with `color` (see [Designs and colours](/docs/look/#changing-an-accent)).

`pnpm validate` ends with `check:agent`, which checks the source and the build for missing words, scripts the Content Security Policy would block, broken links and more, and says for each finding what to fix.
