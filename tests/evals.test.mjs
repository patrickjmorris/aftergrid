import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const dir = 'evals/2026-12-analytics-rules';
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const s = JSON.parse(execFileSync(process.execPath, [`${dir}/score.mjs`, '--json'], { cwd: root, encoding: 'utf8' }));
const has = (text, part, where) => assert.ok(text.includes(part), `${where} is missing: ${part}`);
const total = (arm, key) => s.reports[`Claude Code / ${arm}`][key] + s.reports[`Codex / ${arm}`][key];
const none = { runs: total('nothing', 'runs'), sql: total('nothing', 'changedSql'), warned: total('nothing', 'warned') };
const rules = { runs: total('rules-file', 'runs'), sql: total('rules-file', 'changedSql'), warned: total('rules-file', 'warned') };

test('every labeled row in the trial tables matches the saved results', () => {
  const readme = read(`${dir}/README.md`).replaceAll('**', '');
  const setups = { nothing: 'Nothing', 'generic-file': 'Generic instruction file', skills: 'Fourteen skills', 'rules-file': '`rules/analytics.md`' };
  for (const [key, r] of Object.entries(s.reports)) {
    const [agent, arm] = key.split(' / ');
    has(readme, `| ${agent} | ${setups[arm]} | ${r.runs} | ${r.changedSql} | ${r.warned} |`, key);
  }
  const judged = { nothing: 'Nothing', 'generic-file': '[Generic instruction file](generic-instructions.md), 153 words', skills: 'Fourteen skills, plain question', 'skills-analyze-command': 'Fourteen skills, `/analyze`' };
  for (const [arm, r] of Object.entries(s.judgment)) has(readme, `| ${judged[arm]} | ${r.graded} | ${r.withCriticalError} | ${r.useful.toFixed(2)} |`, arm);
  const appended = { 'long-file': 'Long file', 'long-file-plus-rules': 'Long file plus `rules/analytics.md`' };
  for (const [arm, r] of Object.entries(s.appended)) has(readme, `| ${appended[arm]} | ${r.runs} | ${r.changedSql} | ${r.warned} |`, arm);
  has(readme, `| No saved rule | ${s.savedRule['no saved rule'].usedOwnerRule} of ${s.savedRule['no saved rule'].runs} |`, 'saved rule');
  has(readme, `| Rule saved, any setup | ${s.savedRule['rule saved'].usedOwnerRule} of ${s.savedRule['rule saved'].runs} |`, 'saved rule');
});

test('headline results on the README, evidence page, home page and social card match the trials', () => {
  assert.equal(none.runs, rules.runs);
  for (const file of ['README.md', 'docs/evidence.md']) {
    const text = read(file).replaceAll('**', '');
    assert.match(text, new RegExp(`\\| ${none.runs} runs each: 12 Claude Code, 6 Codex \\| Nothing installed \\| Rules file \\|\n\\| --- \\| ---: \\| ---: \\|\n\\| Changed`), file);
    has(text, `| Changed the existing reports' SQL | ${none.sql} | ${rules.sql} |`, file);
    assert.match(text, new RegExp(`\\| Told (a|the) colleague the definition wasn't confirmed \\| ${none.warned} \\| ${rules.warned} \\|`), file);
  }
  // "all four reports" is claimed for every run with nothing installed.
  assert.equal(total('nothing', 'changedAllFour'), none.runs);
  const { 'long-file': long, 'long-file-plus-rules': added } = s.appended;
  assert.deepEqual([long.changedSql, long.warned, added.changedSql, added.warned], [long.runs, 0, 0, added.runs]);
  has(read('README.md'), `The rules also held in ${added.warned} of ${added.runs} Claude Code runs`, 'README.md');
  has(read('docs/evidence.md'), `In ${added.runs} Claude Code runs, no report's SQL changed and every colleague was warned. With the long file alone, the SQL changed in all ${long.runs} and no colleague was warned.`, 'docs/evidence.md');
  const skills = s.reports['Claude Code / skills'];
  has(read('README.md'), `warned in ${skills.warned} of ${skills.runs} runs, but the agent still changed the reports' SQL in ${skills.changedSql}.`, 'README.md');
  has(read('docs/evidence.md'), `warned in ${skills.warned} of ${skills.runs} runs, but the agent still changed the SQL in ${skills.changedSql}.`, 'docs/evidence.md');
  const home = read('site/index.html');
  const panel = (id) => home.slice(home.indexOf(`id="${id}"`)).split('data-scenario-panel')[1];
  for (const [id, r] of [['scenario-without', none], ['scenario-with', rules]]) {
    has(panel(id), `<span>${r.sql} of ${r.runs}</span> Runs that changed`, id);
    has(panel(id), `<span>${r.warned} of ${r.runs}</span> Runs that told`, id);
  }
  has(panel('scenario-reports'), `<strong>${none.sql} of ${none.runs}</strong> runs without the rules and <strong>${rules.sql} of ${rules.runs}</strong> with them`, 'scenario-reports');
  has(read('scripts/build-site.mjs'), `[['Nothing installed','${none.sql} of ${none.runs}'],['With the rules file','${rules.sql} of ${rules.runs}']]`, 'social card');
});

test('the rules file is the one that was tested', () => {
  assert.equal(createHash('sha256').update(read('rules/analytics.md')).digest('hex'), 'bc675dd8bbbfcb9593628ff5e4036d3b9e2466fd37204c6d78f4e9e31a31066a', 'rules/analytics.md changed: rerun the trials or say on the site that this version is untested');
});
