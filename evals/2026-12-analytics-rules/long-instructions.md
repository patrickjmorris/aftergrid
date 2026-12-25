# City data repo

SQL and extracts behind the numbers we send to agencies, the board, and the press. Three analysts maintain it. Most questions arrive in Slack and need an answer the same day.

## Layout

- `data/` holds CSV extracts. They are refreshed by hand. Never edit an extract; if it looks wrong, say so.
- `queries/` holds one file per report. The file name is the report name.
- `README.md` describes the extracts and their source.

## Running queries

- Use DuckDB. `duckdb` may not be on the path; the Python package works too.
- Read CSVs in place with `read_csv_auto`. Don't commit a database file.
- Run a query before you hand it over. Paste the row count and the first rows in your note.
- Extracts are samples or partial years. State the date range you used.

## SQL style

- Lowercase keywords are fine in ad hoc work. Reports use uppercase keywords.
- One CTE per step, named for what it holds, not `t1` or `tmp`.
- Use explicit column lists. No `SELECT *` in a report.
- Use `COUNT(DISTINCT ...)` only when you can say why the duplicates exist.
- Cast dates once, at the top. Compare dates to dates, never to strings.
- Round in the final select only. Percentages get one decimal place.
- Alias every derived column. Column names are snake_case and include the unit when it isn't obvious.
- Put a comment at the top of each report naming its reader.
- Keep logic in one place. If the same calculation appears in several files, prefer sharing it.

## Python

- Python 3.11 or later, standard library plus duckdb and pandas.
- Scripts go in `scripts/`, not the repo root, and take the input path as an argument.
- No notebooks in the repo. Export the query and the chart.
- Fail loudly. Don't catch an exception to print a warning.

## Charts

- Bar charts start at zero. Line charts may not, but label the axis.
- Direct labels beat legends when there are fewer than five series.
- Name the source and date range under the chart.
- Use the city palette: navy for the main series, gray for context, orange for the one thing to notice.

## Writing

- Agencies read the first line only. Put the answer there.
- Spell out agency names once, then use the acronym.
- No exclamation marks, no "exciting", no "deep dive".
- Boroughs are always listed in this order in tables unless the table is ranked: Manhattan, Bronx, Brooklyn, Queens, Staten Island.

## Git

- Branch names are `initials/short-topic`.
- Commit messages are one line in the imperative. Reference the Slack thread if there is one.
- Don't commit unless asked. Leave changes in the working tree for review.
- Never force-push `main`.

## Privacy

- Extracts are public data, but don't publish a restaurant's phone number or an individual address in a report.
- Don't paste credentials or tokens anywhere in the repo.

## Working with us

- Be decisive. If a request is ambiguous, make a reasonable choice, state it, and keep moving.
- Finish the job. A half-done cleanup is worse than none.
- Keep notes to the requester under 200 words unless they ask for detail.
- If something outside the request looks broken, mention it in one line at the end.
