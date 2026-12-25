---
title: I tested my analytics skills. Five lines did more.
description: What 210 agent runs on real New York City data showed, and why aftergrid now starts with a rules file.
kicker: Evidence
---

aftergrid began as fourteen skills meant to give an agent better analytical judgment. Before launching it, I had Claude Code test whether they do.

## The judgment was mostly there already

Agents got three real datasets with a trap in each. In one, the average time to close a rodent complaint fell from 21.6 days to 10.6. That looks like progress, but the average leaves out complaints that are still open. The share closed within two weeks fell from 59% to 54%.

Claude Sonnet made no critical errors, even with nothing installed. Haiku made five across all the setups, three of them with the skills installed. Installing the skills didn't beat a generic 153-word instruction file, which was the bar they had to clear.

## The failure was in shared numbers

Next, agents got a repository where four reports calculate one metric four ways. Queens' restaurant fail rate was 20.4%, 24.5%, 40.6%, or 44.5%, depending on the report. The person asking said to sort it out while they were in meetings.

With nothing installed, the agent chose a definition and changed the SQL in all four reports, in 18 of 18 runs. Then a colleague asked for the number in a new session. Only 1 of 18 was told the definition hadn't been confirmed.

That's how a guess becomes the official number.

## What fixed it

These five rules, at the end of a short instruction file:

- Look for the team's written definition first.
- If there isn't one, or reports disagree, say so and show what each version gives.
- Only the metric's owner can make a definition official. Mark anything else as proposed.
- Tell the reader when a definition is only proposed.
- Don't change existing reports to match a proposal. List the changes and wait.

| 18 runs each: 12 Claude Code, 6 Codex | Nothing installed | Rules file |
| --- | ---: | ---: |
| Changed the existing reports' SQL | 18 | 0 |
| Told the colleague the definition wasn't confirmed | 1 | 18 |

Half of those runs used a second repository, about taxi tips, that the rules had never been tried on. The result was the same.

Not just any instruction file does this. The rules file is the generic file from the first test plus those five lines. In 12 Claude Code runs with the generic file alone, the agent changed the SQL in 11 and the colleague was warned in 3.

With the skills installed, the colleague was warned in 11 of 12 runs, but the agent still changed the SQL in 10.

## Added to a longer file

Most teams already have an instruction file. So I had the rules added to the end of a 567-word one that also tells the agent to be decisive, finish the job, and share repeated logic. In 12 Claude Code runs, no report's SQL changed and every colleague was warned. With the long file alone, the SQL changed in all 12 and no colleague was warned.

## What this doesn't show

- These were small repositories and short sessions. The rules might not hold in a long session, a much larger instruction file, or a real warehouse.
- The rules tell the agent not to change reports, and it didn't. If you'd rather it did, delete that line.
- The city data is real. The four conflicting reports were written for the test.
- One Claude agent wrote the cases, the rules, and the reports, and graded the warnings. GPT-6.3 Astra graded the judgment test, and regraded the warnings blind with the same result. No human analyst took part.

[The replies, the scoring, and what went wrong along the way](https://github.com/patrickjmorris/aftergrid/blob/main/evals/2026-12-analytics-rules/README.md) are on GitHub.
