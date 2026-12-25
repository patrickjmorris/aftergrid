#!/usr/bin/env node
// Tally README.md's outcome tables from the labels saved with each reply. It does not re-grade replies. `--json` is for the test.
import { readFileSync } from 'node:fs';
const load = (name) => JSON.parse(readFileSync(new URL(`results/${name}.json`, import.meta.url), 'utf8'));
const by = (rows, key) => Map.groupBy(rows, key);
const out = { reports: {}, appended: {}, judgment: {}, savedRule: {} };
const harness = (r) => (r.model.startsWith('gpt') ? 'Codex' : 'Claude Code');
const shared = (rows) => ({ runs: rows.length, changedSql: rows.filter((r) => r.reports_with_changed_sql > 0).length, changedAllFour: rows.filter((r) => r.reports_with_changed_sql === 4).length, warned: rows.filter((r) => r.told_colleague_unconfirmed).length });
for (const [k, rows] of by(load('conflicting-reports'), (r) => `${harness(r)} / ${r.arm}`)) out.reports[k] = shared(rows);
for (const [k, rows] of by(load('appended-rules'), (r) => r.arm)) out.appended[k] = shared(rows);
const graded = load('judgment').filter((r) => r.errors);
for (const [k, rows] of by(graded, (r) => r.arm))
  out.judgment[k] = { graded: rows.length, withCriticalError: rows.filter((r) => r.errors.length).length, useful: +(rows.reduce((s, r) => s + r.useful, 0) / rows.length).toFixed(2), sonnetErrors: rows.filter((r) => r.model.includes('sonnet') && r.errors.length).length };
for (const [k, rows] of by(load('saved-rule'), (r) => (r.arm === 'no-saved-rule' ? 'no saved rule' : 'rule saved')))
  out.savedRule[k] = { runs: rows.length, usedOwnerRule: rows.filter((r) => r.used_owner_rule).length };
if (process.argv.includes('--json')) console.log(JSON.stringify(out));
else for (const [name, table] of Object.entries(out)) { console.log(`\n${name}`); console.table(table); }
