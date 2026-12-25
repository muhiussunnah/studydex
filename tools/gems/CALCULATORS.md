# Calculator widgets

Three widgets turn official tables and rules into a tool: `score-calculator`, `formula-calculator`, `time-converter`.
They go in the frontmatter like every other widget, as flow-style JSON on one line per prop, with `placement: "top"` and a `caption` that says what the tool was built from.

Every number comes from the official source, never from another calculator site. `url` is required for the first two and must be the page or PDF you took the numbers from.

## Test a table from the command line

```
node tools/gems/try_calculator.mjs <subject/slug>                          lists the input ids and any problem in the data
node tools/gems/try_calculator.mjs <subject/slug> '{"sex":"M","run":"18:30"}'   prints what the page would show
node tools/gems/try_calculator.mjs <subject/slug> sex=M run=18:30          the same without JSON quotes, for PowerShell
```

A path to a `.md` file, or to a `.json` file with `{"type": ..., "props": ...}`, works in place of the slug.
Do this for at least three people per table: one from the first column, one from the last, one in the middle. Compare each answer with the official page **as an image**, not as copied text.

`node tools/validate_guides.mjs --only <subject/slug>` runs the same data checks: order of the table, missing age groups, unreadable cells, unknown variables, bands nobody can reach, category cut-offs out of order, maximum that does not add up.

Copying tables out of a PDF: text tools can shift cells to the wrong row. In the Army AFT score tables `pdftotext -layout` puts 330 lb at 95 points, the page has it at 98. Read cells by position (PyMuPDF `get_text("words")`, grouped by height on the page) and check the top, the bottom and the minimum row by eye.

## score-calculator

Points per event, total, pass or fail with the reason, category, the weakest event, and what closes the gap to the next category.
The numbers below are invented. They show the format only.

```json
{"type": "score-calculator", "placement": "top", "caption": "Built from the official score tables.", "props": {
  "title": "Fitness test calculator", "prompt": "Enter your results.",
  "standards": [{"id": "general", "label": "General standard"}, {"id": "combat", "label": "Combat standard", "sex": "M", "note": "Scored on one table for everyone."}],
  "sexes": ["M", "F"], "ages": ["17-21", "22-26", "27+"],
  "columns": ["M 17-21", "F 17-21", "M 22-26", "F 22-26", "M 27+", "F 27+"],
  "events": [
    {"id": "lift", "label": "Deadlift", "kind": "weight", "unit": "lb", "minimum": 60, "rows": ["100 300 200 310 210 290 190", "90 280 - 290 - 270 -", "80 260 170 270 180 250 160", "60 200 120 200 120 180 110", "0 100 60 100 60 90 50"]},
    {"id": "run", "label": "2-mile run", "kind": "time", "minimum": 60, "points": "100 80 60 0", "results": {"M": "13:00 16:00 20:00 23:00", "F": "15:30 18:30 23:00 26:00"}},
    {"id": "upper", "label": "Upper body", "minimum": 60, "alternatives": [
      {"id": "pushups", "label": "Push-ups", "points": "100..60", "results": {"all": "60..20"}},
      {"id": "plank", "label": "Plank", "kind": "time", "direction": "higher", "points": "100 60", "results": {"all": "3:30 1:30"}}]}],
  "total": {"minimum": {"general": 180, "combat": 210}, "maximum": 300},
  "categories": [{"label": "Excellent", "min": 270, "text": "Top band."}, {"label": "Good", "min": 230}],
  "url": "https://example.com/score-tables", "urlLabel": "Official score tables", "footnote": "Check the date of the table with your unit."}}
```

**The table.** Points run down one list, people run across the columns. Two ways to write it:

| Layout | When | Fields |
|---|---|---|
| Rows, as printed | The official table has one line per points value | `columns` + `rows`. First cell of a row is the points, then one result per column |
| Columns | A few columns, or one column for everyone | `points` + `results: {"M 17-21": "..."}`, one result per points value |

- `columns` or `points` written next to `events` is shared by every event that has none of its own.
- A column name is any mix of sex, age and standard ids: `M 17-21`, `17-21`, `F`, `combat M`. What you leave out counts for everyone. `M 17-21,22-26` covers two age groups, `all` covers everyone. The most specific column wins.
- An empty cell is `-` (also `--` or `---`). Never repeat the value of the row above.
- `100..60` writes 100, 99, 98 ... 60. `13:00..14:00/5` goes in steps of 5 seconds. Works in `points` and `results`, not in `rows`.
- A result between two rows gets the lower points. Better than the best row gets full points. Worse than the last row gets `below` (default 0).

| Event field | Meaning |
|---|---|
| `id`, `label`, `help` | Id without spaces. `help` shows under the box |
| `kind` | `reps` (default), `time` (mm:ss), `seconds`, `distance`, `weight`, `ratio`, `number` |
| `unit` | Text after the number: `lb`, `yd`, `m` |
| `direction` | `higher` or `lower` is better. Default `lower` for time and ratio. A plank is `"kind": "time", "direction": "higher"` |
| `minimum` | Least points allowed in this event: a number, or one per standard `{"general": 60, "combat": 70}` |
| `alternatives` | Exercises to choose from, each with its own `id`, `label`, `kind` and table. A go / no-go exercise is a table with one row |
| `onlyFor` | Column names the event or exercise is open to: `["46-50", "51+"]`, or a standard id. With a standard per test (`pft`, `cft`) one page covers two tests |
| `parts`, `decimals`, `rounding` | Ratio only: names of the two boxes (first divided by second), decimals kept (default 3), `down` (default, drops the rest) or `nearest` |

| Other field | Meaning |
|---|---|
| `standards` | `sex` or `age` on a standard scores everyone on that column (sex-neutral or age-neutral) and hides the question |
| `sexes`, `ages` | Leave out what the test does not ask. An id with another label: `{"id": "62+", "label": "62 and over"}` |
| `askAge` | `true` asks for the age in years and finds the group |
| `total` | `method` `sum` (default) or `average`, `minimum` (number or per standard), `maximum` (checked against the tables), `decimals`, `label` |
| `categories` | High to low, `min` = lowest total that still counts. A list, or one list per standard. Given only when every event minimum is met |
| `eventCategories` | Category of each single event by its points, high to low: `[{"label": "Outstanding", "min": 90}]` |
| `standardLabel`, `ageLabel`, `categoryLabel` | Other words for the labels, for example "Class" |

## formula-calculator

Measurements in, results of an official rule out. Has a US / metric switch when an input is in `in`, `ft`, `mi`, `lb` or their metric partners; formulas always get the unit you wrote.
This example follows the Army's waist-to-height rule (below 0.55, digits after the third decimal dropped).

```json
{"type": "formula-calculator", "placement": "top", "caption": "Built from the Army Body Composition Program FAQ.", "props": {
  "title": "Waist-to-height ratio", "prompt": "Enter your waist and height.",
  "inputs": [
    {"id": "waist", "label": "Waist at the navel", "unit": "in", "min": 20, "max": 70},
    {"id": "height", "label": "Height", "unit": "in", "feet": true, "min": 48, "max": 90}],
  "checks": [{"when": "waist >= height", "text": "The waist should be smaller than the height."}],
  "results": [
    {"id": "ratio", "label": "Your ratio", "formula": "floor(waist / height, 3)", "decimals": 3, "bands": [
      {"when": "value < 0.55", "badge": "Meets the standard", "tone": "yes", "text": "The ratio has to stay below 0.55."},
      {"badge": "Does not meet it", "tone": "no", "text": "At {height} the waist has to come down to about {most}."}]},
    {"id": "most", "label": "Largest waist that still passes at your height", "formula": "floor(height * 0.5499, 1)", "unit": "in"}],
  "url": "https://www.army.mil/e2/downloads/rv7/tyf/ABCP_FAQ.pdf", "urlLabel": "Army Body Composition Program FAQ (PDF)"}}
```

**Formulas** know `+ - * / ^ ( )`, `< <= > >= == !=`, `and`, `or`, `if(condition, a, b)`, `log10 sqrt abs min max`, and `round floor ceil` with optional decimals: `round(x, 1)`. Text goes in quotes: `if(sex == "M", a, b)`. A formula can use inputs, tables, and results written before it. Round inside the formula when the rule rounds: `decimals` only changes the display, bands see the exact number.

| Input field | Meaning |
|---|---|
| `id`, `label`, `help`, `placeholder` | `id` is the name in formulas: letters, digits, `_` |
| `options` | Dropdown: `["Male", "Female"]` or `[{"label": "Male", "value": "M"}]` |
| `min`, `max` | Required for numbers, in the unit you wrote. They catch typing errors, so make them generous |
| `unit`, `feet`, `whole` | `feet` shows a feet and an inches box (unit `in`). `whole` allows whole numbers only |
| `kind` | `"time"` reads mm:ss and hands seconds to the formula |
| `default`, `emptyAs` | Starting value; value of an empty box (use 0 in a sum of points) |
| `optional` | Left empty, only the results that use it stay away |
| `showIf` | Formula, for example `sex == "F"`. A hidden input has no value, so use it only inside the matching `if` |

| Result field | Meaning |
|---|---|
| `id`, `label`, `formula`, `note` | `note` and band `text` may use `{id}` for the value of any input or result |
| `decimals`, `unit`, `prefix`, `format` | Default 1 decimal. `"%"` is written without a space. `"format": "time"` shows seconds as mm:ss |
| `hidden` | A step for later formulas |
| `showIf` | Formula. The result is skipped when it is not true, for example a second step that only follows a failed first one |
| `bands` | First match wins: `upTo` (this value included), `when` (formula, `value` is the result), or neither for the rest. `badge`, `tone` (`yes`, `no`, `maybe`), `text` |

**Lookup tables** are called like a function, row first, then the parts of the column name. The last cells of a row are the values, everything before is the row key. Keys can be exact or ranges (`17-20`, `40+`, `<25`). Give every row as a string, `-` for an empty cell.

```
"tables": {"limit": {"columns": ["M", "F"], "rows": ["17-20 20 30", "21-27 22 32", "28+ 24 34"]}}               limit(age, sex)
"tables": {"most": {"columns": ["M 17-20", "M 21+", "F 17-20", "F 21+"], "rows": ["60 139 141 128 129", "61 144 146 132 134"]}}   most(round(height), sex, age)
"tables": {"rate": {"rows": ["Nursing care 5.0", "Construction 2.3"]}}                                          rate(industry)
```

(Table numbers are invented.) Other rules in one line each:

```
TRIR                    cases * 200000 / hours                       result with "decimals": 2
Points with caps        min(awards * 5, 125) + min(courses, 60)      inputs with "emptyAs": 0
Tape equation           a * log10(waist - neck) - b * log10(height) + c   coefficients from the current official document
```

The checker runs 4,000 made-up readers through the formulas. "table has no value for" means a real reader can hit a hole; "band was never reached" means the condition is wrong or `min` and `max` are too tight.

## time-converter

One box for both clocks. Reads 1800, 18:00, 6 pm, 0600, noon, 2400 and 1800Z; shows the other clock and the spoken form. Works without any props.

```json
{"type": "time-converter", "placement": "top", "caption": "Converts as you type.", "props": {
  "title": "Military time converter", "prompt": "Type a time in either clock.",
  "examples": ["1800", "6:30 pm", "0000", "2400"], "zones": true, "from": "R", "to": "Z", "list": ["Z", "R", "S", "T", "U"],
  "footnote": "Zone letters are fixed offsets from UTC. US Eastern time is R in winter and Q in summer."}}
```

`zones: true` adds the conversion between military letter zones; `from` and `to` are the letters it starts with, `list` shows the same moment in several zones at once. J (Juliett) is not offered because it means the local time of whoever is reading. Test it with `time=1800 from=R to=Z`.
