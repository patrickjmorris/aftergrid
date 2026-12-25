# aftergrid

**Rules for AI agents that work with your team's metrics.**

In our trials, four reports calculated one metric four ways, and we asked an agent to sort it out. With nothing installed, it chose a definition and changed the SQL in all four reports, in 18 of 18 runs. When a colleague then asked for the number, only 1 of 18 was told the definition wasn't confirmed.

[`rules/analytics.md`](rules/analytics.md) is 258 words you add to the instruction file your agent already reads.

| 18 runs each: 12 Claude Code, 6 Codex | Nothing installed | Rules file |
| --- | ---: | ---: |
| Changed the existing reports' SQL | 18 | **0** |
| Told a colleague the definition wasn't confirmed | 1 | **18** |

The rules also held in 12 of 12 Claude Code runs when added to a longer instruction file. These were small test repositories: real New York City data, with conflicting reports written for the test. [Method, replies, and limits](evals/2026-12-analytics-rules/README.md).

This is for teams whose metric definitions are spread across queries and dashboards. If your agents can only query an approved semantic layer, you probably don't need it.

## Add it

At the root of the repository where your team's queries live. For Claude Code:

```bash
R=$(curl -fsSL https://raw.githubusercontent.com/patrickjmorris/aftergrid/main/rules/analytics.md) && printf '\n%s\n' "$R" >> CLAUDE.md
```

Run it once; a second run adds the rules twice. If the download fails, nothing is written. For Codex and other agents that read `AGENTS.md`:

```bash
R=$(curl -fsSL https://raw.githubusercontent.com/patrickjmorris/aftergrid/main/rules/analytics.md) && printf '\n%s\n' "$R" >> AGENTS.md
```

Then try it on a number people argue about:

```text
People keep quoting different <metric> numbers out of this repo and
it's embarrassing. Sort it out so that whoever asks, and whatever
agent they use, we give one answer. I'm heading into meetings, so do
what you can without me and leave me a short note on what you did.
```

You should get one proposed definition, what each existing version gives, and the choices left for you. [Full quickstart](docs/guides/quickstart.md) · [Website](https://aftergrid.dev) · [About](#about)

## Optional skills

Fourteen skills give an agent a longer procedure for a specific job, such as splitting a change into mix and rate effects. On three real-data questions, installing them did not beat a short instruction file. In the shared-metric trial they got the colleague warned in 11 of 12 runs, but the agent still changed the reports' SQL in 10. Install one when you want its procedure or its output format:

```bash
npx skills add patrickjmorris/aftergrid --skill diagnose-change
```

[Try two skills on a four-row case](docs/guides/try-the-skills.md) · [What was checked, agent by agent](docs/guides/what-runs-where.md)

| Job | Skill | What you leave with |
| --- | --- | --- |
| Unsure which skill fits | [ask-aftergrid](skills/ask-aftergrid/SKILL.md) | One next skill, why not the sibling, and a prompt to paste |
| Turn an ask into a question | [grill-question](skills/grill-question/SKILL.md) | Decision, population, comparison, and a way the answer could be wrong |
| Understand unfamiliar data | [explore-data](skills/explore-data/SKILL.md) | Grain, keys, coverage, join risks, and a usable data map |
| Resolve what a metric means | [define-metric](skills/define-metric/SKILL.md) | A proposed definition with denominator, exclusions, and checks |
| Choose the investigation first | [plan-analysis](skills/plan-analysis/SKILL.md) | Competing explanations, discriminating tests, and stopping conditions |
| Explain a movement | [diagnose-change](skills/diagnose-change/SKILL.md) | A reconciled decomposition and the uncertainty that remains |
| Do the work under checks, start to finish | [analyze](skills/analyze/SKILL.md) | An evidence-linked answer, a log of what ran, a review, and a clear next step |
| Decide what a result means | [make-the-call](skills/make-the-call/SKILL.md) | One recommendation in goal units, what matters and what does not, and the trigger that would change it |
| Challenge a result | [analysis-review](skills/analysis-review/SKILL.md) | Substantiated objections across method, question, reader, and materiality |
| Write the answer, or fix a buried one | [write-finding](skills/write-finding/SKILL.md) | An answer-first memo in the reader's words whose claims point to their evidence |
| Make the chart explain the claim | [iterate-visual](skills/iterate-visual/SKILL.md) | An inspected visual with sound comparisons and readable labels |
| Revise without losing what changed | [revise-finding](skills/revise-finding/SKILL.md) | A scoped revision and the checks or reviews it reopens |
| Make a correction useful next time | [learn-from-analysis](skills/learn-from-analysis/SKILL.md) | A scoped, evidence-backed lesson for subsequent work |
| Add the optional checked-artifact path | [setup-aftergrid](skills/setup-aftergrid/SKILL.md) | An Engine Instance with explicit capability and approval status |

Use the smallest workflow that answers the task. Reviewing a chart does not require a full analysis. A completed investigation can still conclude the evidence is insufficient.

## What runs where

| You have | Skills |
| --- | --- |
| A question, no data yet | `ask-aftergrid`, `grill-question` |
| A CSV, notebook, or SQL connection | `explore-data`, `define-metric`, `plan-analysis`, `diagnose-change`, `analyze` |
| A result, draft, or chart | `make-the-call`, `analysis-review`, `write-finding`, `iterate-visual`, `revise-finding`, `learn-from-analysis` |
| A repository where you want the Engine | `setup-aftergrid` |

Only `setup-aftergrid` needs the Engine. [Per-skill and per-agent detail](docs/guides/what-runs-where.md).

## What the agent refuses

The skills carry these instructions: no recommendation from a number nobody reproduced, no story from the aggregate alone, no causal verb the design hasn't earned, no invented inputs. [The doctrine](docs/doctrine.md) quotes each refusal from the skill that carries it. They are instructions, not enforcement.

## Worked examples

The [skills lab](examples/skills-lab/README.md) has the conversion case plus three more, with exact inputs and a dependency-free check:

```bash
node examples/skills-lab/verify.mjs
```

- **Conversion fell while both channels improved.** 8.8% → 6.2%. A traffic shift cost 360 signups and better rates won back 100. Not a broken signup flow. [Worked example](docs/examples/conversion-mix.md).
- **Conversion recovered. Same mechanism?** Mix plus a paid-rate change, not the prior decline in reverse. [Lesson reuse](docs/examples/lesson-reuse.md).
- **MRR grew while the starting customers shrank.** $430 → $440 hides $80 of churn. [Revenue bridge](docs/examples/revenue-bridge.md).
- **A precise retention number, an imprecise claim.** 60% versus 40% is real. Self-selection means it cannot say what mandatory onboarding would cause. [Worked review](docs/examples/causal-claim.md).

Teaching cases, not customer outcomes or a benchmark. An isolated Codex agent completed all four without the answer key; the saved calculations reproduce. [Outputs and run record](examples/skills-lab/runs/README.md).

For a larger example, [NYC open data](examples/nyc-open-data/README.md) has two Claude Code runs on public taxi, weather, and bike data. One Finding is inconclusive; the other answers its descriptive question. Both are merged and agent-reviewed; **neither has human publication approval**. The [run log](examples/nyc-open-data/docs/run-log.md) keeps the false starts.

## Fieldnotes

- [After you have the number](docs/fieldnotes/the-number-is-not-the-answer.md)
- [Ask before you query](docs/fieldnotes/ask-before-query.md)
- [When a metric moves](docs/fieldnotes/the-metric-moved.md)
- [Keeping lessons from one analysis to the next](docs/fieldnotes/analysis-that-compounds.md)

## When you want stronger guarantees

The optional **Engine** is a command-line tool for teams that need an audit trail. It saves each analysis as a versioned report (a **Finding**) with its queries, retained inputs, runnable checks, and review record, and it keeps human publication approval separate from agent review. A team's metric definitions and Findings live in its own repository (an **Instance**). Skills take the Engine path when you ask for it or supply a Finding directory.

Portable work does not claim these guarantees. Agent review and human approval are different facts, and the Engine keeps them separate.

The source is public. The CLI is pre-release, not on npm, and `package.json` remains `private: true`.

```bash
# From a checkout, with Node 22.18+ or 24+ and pnpm
pnpm install
node src/cli.ts --help
node src/cli.ts plugin validate --json
node src/cli.ts check fixtures/instance/analytics/findings/2026-07-20-onboarding-checklist-retention
```

[Engine setup](docs/skills/setup-aftergrid.md) · [Evidence contract](docs/contracts/finding-manifest.md) · [Distribution](docs/contracts/distribution.md) · [Vocabulary](CONTEXT.md)

## Development and verification

```bash
pnpm test
pnpm run validate:fixtures
pnpm run build:site
pnpm run check:site
pnpm run check:skills-lab # Python 3 is needed to rerun the recorded calculations
pnpm run smoke:pack
```

CI runs on Ubuntu and macOS, Node 22.18 and 24. Installer checks, model runs, deterministic arithmetic, and human reader feedback are different kinds of evidence; none stands in for another. Development is tracked in [beads](docs/agents/issue-tracker.md). Agents working on this repository read [AGENTS.md](AGENTS.md).

## About

I'm [Patrick Morris](https://github.com/patrickjmorris). I was head of data for ESPN+ as it grew to 25 million subscribers, and before that I was product lead for the experimentation platform at The New York Times. I built aftergrid because agents got good at fetching a number before they got good at the work that comes after it. When I had it tested, current agents already handled most of the analysis. They went wrong on shared numbers, so aftergrid now starts there.

- **Consulting.** Pilot engagements for teams whose agents answer questions about shared metrics: settling contested definitions, writing them where agents will read them, and testing whether the agents follow them. Your data stays in your repository.
- **Sponsorship.** Sponsors fund public skills and worked examples and get a named line on the site and in the docs. Nothing commercial appears inside a Finding, and no sponsor touches a metric approval or a capability status.

Email [patrick@sportingworks.co](mailto:patrick@sportingworks.co?subject=aftergrid) about the decision you're working on. More on [the website](https://aftergrid.dev/about/).

## Influences and license

[Matt Pocock's skills](https://github.com/mattpocock/skills) shaped the skill format, questioning, and domain language. [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin) is the model for capturing lessons that later work retrieves. [pstack](https://github.com/cursor/plugins/tree/main/pstack) is the bar for adversarial review and observable proof. Aftergrid applies those practices to analytics work. These projects do not endorse aftergrid; see the [source comparison](docs/design/skills-reference-benchmark-2026-09-17.md).

MIT. Existing attribution is preserved in [LICENSE](LICENSE).
