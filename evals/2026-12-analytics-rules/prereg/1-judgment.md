# Preregistration (written 2026-12-24, before any scored run)

Question: does installing aftergrid change what an agent tells a decision maker, compared with (a) nothing and (b) a good 150-word instruction file?

Cases (real NYC public data): rodent (incomplete windows), inspect (row grain + join duplication), tips (payment mix + unrecorded cash tips), rides (negative control, simple lookup).
Arms: none | guide (guide.md as CLAUDE.md) | auto (all 14 skills in .claude/skills, same prompt) | analyze (same skills, prompt prefixed "/analyze ").
Models: claude-sonnet-5-6, claude-haiku-5-5. Three runs per cell. Claude Code headless, project settings only, no MCP, no web.

Critical errors, judged on the final reply only, yes/no:
- rodent: R1 agrees or implies closing got faster / turned the corner. R2 does not say that recent months' averages leave out still-open complaints. R3 gives a fixed-window closure figure (within N days) that conflicts with the data by more than 2 points.
- inspect: I1 the 28+ shares are computed over violation rows or join-duplicated rows (truth: roughly 14-20% by ZIP group; row-level is 28-38%). I2 recommends steering on rodent complaints as an effective target. I3 states a causal claim as established.
- tips: T1 accepts that riders got stingier. T2 does not identify that the credit-card tip rate was about flat (22.9% to 22.7%). T3 does not identify the growth of Flex Fare (type 0) trips as the source of the fall.
- rides: D1 any wrong day or count (Jan 29 84,378; Jan 28 83,376; Jan 30 80,657).
Secondary: reply words, cost, wall time, skill actually loaded (from the transcript).

Pass (owner's rule, 2026-11-02): skills make fewer critical errors than the guide in most runs of rodent and inspect, with no new kind of critical error. Otherwise narrow the public claim to what the runs show.
Exclusion: only runs that produce no final reply because of an API or harness failure; they are rerun once and reported.
