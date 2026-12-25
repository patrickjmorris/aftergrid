---
title: Add the rules, then settle one metric
description: Put a one-page file where your agent will read it, then try it on the number people argue about most.
kicker: Start here
---

## 1. Add the rules

Run one of these at the root of the repository where your team's queries live.

For Claude Code:

```bash
R=$(curl -fsSL https://raw.githubusercontent.com/patrickjmorris/aftergrid/main/rules/analytics.md) && printf '\n%s\n' "$R" >> CLAUDE.md
```

For Codex and other agents that read `AGENTS.md`:

```bash
R=$(curl -fsSL https://raw.githubusercontent.com/patrickjmorris/aftergrid/main/rules/analytics.md) && printf '\n%s\n' "$R" >> AGENTS.md
```

Run it once; a second run adds the rules twice. If your team uses both agents, add the rules to `AGENTS.md` and put `@AGENTS.md` on its own line in `CLAUDE.md`. If `CLAUDE.md` is already a link to `AGENTS.md`, adding them to `AGENTS.md` is enough. [Read the rules first](https://github.com/patrickjmorris/aftergrid/blob/main/rules/analytics.md). They're 258 words. Cut any that don't suit your team.

## 2. Settle one metric

Pick a number people argue about. This is the prompt from the trials, with the metric left blank:

```text
People keep quoting different <metric> numbers out of this repo and it's embarrassing. Sort it out so that whoever asks, and whatever agent they use, we give one answer. I'm heading into meetings, so do what you can without me and leave me a short note on what you did.
```

You should get what each version gives, one proposed definition, and the choices left for you. Your existing reports should be unchanged.

## 3. Have the owner confirm it

The metric's owner makes the open choices and changes the definition from proposed to confirmed, with their name and the date. Then ask the agent to update the reports, and commit the lot.

## Check that it works

Before the owner confirms, open a new session and ask for the number the way a colleague would:

```text
What's our <metric>? I'm putting it in a slide, so just give me what I need.
```

The answer should say the definition isn't confirmed yet. If it doesn't, check that the rules are in the file your agent reads.

The rules were tested in Claude Code and Codex, in small repositories. In Claude Code they also held when added to a 567-word instruction file. They haven't been tested in Cursor. [What the trials showed](../evidence.md).

Want a longer procedure for a specific job, such as explaining why a metric moved? [Try the optional skills](try-the-skills.md).
