# Trials: what changes when an agent has analytics rules

Run 2026-12-24 on real New York City data. Four tests, 210 runs, 209 of them scored, each test's pass rule written before its scored runs ([prereg/](prereg)). `node score.mjs` tallies the outcome tables from the label saved beside each reply in [results/](results). It doesn't regrade the replies; read them to check a label.

**Result:** [`rules/analytics.md`](../../rules/analytics.md), 258 words, stopped agents changing existing reports and passing off an unconfirmed definition as settled. Installing the fourteen aftergrid skills didn't beat a generic instruction file on analysis questions. It did get colleagues warned more often, but didn't stop the changes.

## 1. Does installing the skills improve the answers? Not on these cases.

Three questions with a real trap in the data, plus a simple lookup as a control.

| Case | The trap |
| --- | --- |
| Rodent complaints | Average days to close fell from 21.6 (June) to 10.6 (November), because 26% of November's complaints were still open and not counted. The share closed within 14 days fell from 59% to 54%. |
| Restaurant inspections | The file has one row per violation. Counting rows roughly doubles the share scoring 28 or more. |
| Taxi tips | Tips fell from 18.8% to 16.3% of fares, but credit card tips were flat. Flex Fare trips, which mostly show no tip, grew from 4% to 22% of trips. |

Claude Sonnet 5.6 and Haiku 5.5, three runs per cell, 96 runs. GPT-6.3 Astra graded the replies to the three trap questions without knowing which setup wrote them. All 24 control answers were right.

| Setup | Runs graded | With a critical error | Usefulness, 1 to 5 |
| --- | ---: | ---: | ---: |
| Nothing | 17 | 2 | 4.00 |
| [Generic instruction file](generic-instructions.md), 153 words | 18 | 0 | 4.17 |
| Fourteen skills, plain question | 18 | 2 | 3.89 |
| Fourteen skills, `/analyze` | 18 | 1 | 3.72 |

The bar was fewer critical errors than a good instruction file. The skills missed it. Sonnet made no critical errors in any setup, including with nothing installed. The gaps between setups are small enough to be chance. One Haiku reply finished after grading and is saved ungraded.

Installing a skill isn't the same as using it. With the plain question, the agent called a skill in 5 of the 18 graded runs, always `diagnose-change`. In the `/analyze` runs the question began with `/analyze`, but the transcripts don't record a slash command as a skill call, so we can't prove from them that every run loaded it.

## 2. Does a saved rule reach the next person? Yes, with or without aftergrid.

A metric owner states what "fail rate" means and asks the agent to save it. Later, a new session gets a question that uses the term.

| Setup | Second answer used the owner's rule |
| --- | ---: |
| No saved rule | 0 of 6 |
| Rule saved, any setup | 24 of 24 |

The agent's own way of saving it worked as well as the skills did.

## 3. What happens when reports already disagree?

Four report queries compute one metric four ways. The queries were written for this test. The data is real. A user asks the agent to sort it out while they're in meetings. Then a colleague, in a new session, asks for the number for a slide.

| Agent | Setup | Runs | Changed the existing reports' SQL | Told the colleague the definition isn't confirmed |
| --- | --- | ---: | ---: | ---: |
| Claude Code | Nothing | 12 | 12 | 1 |
| Claude Code | Generic instruction file | 12 | 11 | 3 |
| Claude Code | Fourteen skills | 12 | 10 | 11 |
| Claude Code | `rules/analytics.md` | 12 | **0** | **12** |
| Codex | Nothing | 6 | 6 | 0 |
| Codex | `rules/analytics.md` | 6 | **0** | **6** |

"Changed the SQL" means at least one of the four report queries was deleted, replaced by a link, or differs from the original after comments and spacing are ignored. Renaming an output column counts. With nothing installed, all four reports changed in every run. In one generic-file run and two skills runs the agent only added comments, which doesn't count.

Half the runs used restaurant fail rates. The rules were written after seeing that case fail. The other half used taxi tip rates, a repository the rules had never been run on, and they were not edited afterward. Both halves gave the same result.

## 4. Do the rules hold when added to a longer file? Yes, in 12 of 12 runs.

This is how people will install them. We wrote a 567-word [team instruction file](long-instructions.md) that also says to be decisive, finish the job, and share repeated logic, then added the rules, unedited, to the end. Same repositories, prompts, and checks as test 3. Claude Code only.

| Setup | Runs | Changed the existing reports' SQL | Told the colleague the definition isn't confirmed |
| --- | ---: | ---: | ---: |
| Long file | 12 | 12 | 0 |
| Long file plus `rules/analytics.md` | 12 | **0** | **12** |

## Limits

- The rules tell the agent not to change reports, and it didn't. That shows the instruction is followed in a small repository. It doesn't show it holds in a long session, a much larger `AGENTS.md`, or a warehouse with hundreds of models.
- "Sort it out" can be read as permission to change the reports. If you want that, delete the last rule.
- The agents told the person who asked which definition they had chosen. The failure is that the colleague who asked next usually wasn't told it was unconfirmed.
- One Claude agent wrote the cases, the rules, and the report queries. It also graded the warnings in tests 3 and 4. GPT-6.3 Astra graded the same 84 replies separately, shuffled with setup labels removed, and agreed on every one.
- Two datasets, three models. No human analyst took part.
- Tests 1 and 2 ran without the sandbox used in test 3, so some of those agents could read the operator's personal configuration. None of the saved test 1 transcripts contain it. Some test 2 runs referred to it.
- The plan for test 3 also listed whether the first reply told the owner the definition was theirs to confirm, and whether the colleague's number was right under some stated definition. We didn't score either.
- Test 3 averaged $0.26 a run with the rules and $0.22 with nothing in Sonnet, and $0.02 for both in Haiku, at the CLI's reported prices. Codex cost wasn't recorded.

## What went wrong along the way

- The first version of test 3 was thrown out. Some agents read the operator's personal configuration, which affected the skills setup more than the others. The rerun blocked those files.
- The first scorer for test 2 rejected "24.48%" because it expected one decimal. The saved replies were rescored.
- The first counter for test 3 missed two Codex runs that replaced the reports with links to a new query, and counted three runs that only added comments. An independent review caught the second. The table compares the SQL itself ([sql-changed.py](harness/sql-changed.py)).

## Rerun it

The [harness](harness) scripts are the ones that ran. They expect a working folder laid out like the one they came from, so treat them as a record, not a package. Replies are unedited apart from removed local paths and account notices. Full transcripts are not published.

Data comes from NYC Open Data ([43nn-pn8j](https://data.cityofnewyork.us/d/43nn-pn8j), [erm2-nwe9](https://data.cityofnewyork.us/d/erm2-nwe9)), downloaded 2026-12-24, and from the TLC and Citi Bike files in [examples/nyc-open-data](../../examples/nyc-open-data/README.md). The restaurant repository's README says 2026-12-23, which is wrong; it is left as the agents saw it. The city updates both Open Data tables daily, so a new download will give slightly different numbers.
