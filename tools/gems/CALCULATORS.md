# Calculator widgets

These widgets turn official tables and rules into a tool: `score-calculator`, `formula-calculator`, `time-converter`, `order-sorter`, `va-ratings`, `zulu-clock`, `password-check`, `signal-flags`.
They go in the frontmatter like every other widget, as flow-style JSON on one line per prop, with `placement: "top"` and a `caption` that says what the tool was built from.

Every number comes from the official source, never from another calculator site. `url` is required for `score-calculator`, `formula-calculator`, `order-sorter` and `va-ratings`, and for `signal-flags` when it has meanings. It must be the page or PDF you took the numbers from.

## Test a table from the command line

```
node tools/gems/try_calculator.mjs <subject/slug>                          lists the input ids and any problem in the data
node tools/gems/try_calculator.mjs <subject/slug> '{"sex":"M","run":"18:30"}'   prints what the page would show
node tools/gems/try_calculator.mjs <subject/slug> sex=M run=18:30          the same without JSON quotes, for PowerShell
```

The same command runs `order-sorter` and `va-ratings`; see their sections for the inputs. `zulu-clock`, `password-check` and `signal-flags` have nothing to run, `validate_guides.mjs` checks their data.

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

## order-sorter

The reader ticks what they have and gets it back in the official order: ribbons, unit awards, tubes in the order of draw. The order of `items` **is** the official order, so copy the list from top to bottom and leave nothing out.
The names below are invented. They show the format only.

```json
{"type": "order-sorter", "placement": "top", "caption": "Built from the official order of precedence.", "props": {
  "title": "Ribbon order", "prompt": "Tick the ribbons you have.", "perRow": 3, "countLabel": "Ribbons ticked",
  "lists": [
    {"id": "army", "label": "Army", "items": [
      {"label": "First Medal", "rank": 1, "group": "Medals", "swatches": ["#1d3f8b", "#ffffff", "#b3202c", "#ffffff", "#1d3f8b"]},
      {"label": "Second Medal", "rank": 2, "group": "Medals"},
      {"label": "Third Ribbon", "rank": 3, "group": "Ribbons", "note": "Given once."}]},
    {"id": "navy", "label": "Navy", "items": [{"label": "First Medal"}, {"label": "Sea Ribbon"}]}],
  "resultLabel": "Your rack, highest first", "url": "https://example.com/precedence", "urlLabel": "Official order", "footnote": "Check the date of the list with your unit."}}
```

| Field | Meaning |
|---|---|
| `lists` | `id`, `label`, `items`. With two or more lists the reader gets a dropdown, and each list keeps its own ticks |
| item `label` | Official name. No name twice in one list |
| item `rank` | A number (shown as "No. 3") or text. Numbers have to go up; equal numbers are fine |
| item `note`, `group` | `note` shows in the result. `group` is a heading while picking, and never changes the order. Search looks in all three |
| item `swatches` | Colours of equal stripes from left to right, as `#rrggbb`. Repeat a colour to make its stripe wider. Optional |
| `perRow` | 2, 3 or 4 draws a rack: the row that is not full is on top and centred, the first item is at the top left as seen from the front. Leave it out for a plain list, such as the order of draw |
| `resultLabel`, `countLabel` | Defaults "In official order" and "Ticked". The count reads "Ribbons ticked: 3 of 45" |

Test it: `node tools/gems/try_calculator.mjs <subject/slug> list=army "items=Third Ribbon; First Medal"`. Items are full names or positions in the list, split by a semicolon.

Traps: each service has its own order, so give each its own list and never merge two official lists into one. Do not guess stripe colours: without a source leave `swatches` out, the rack then shows numbers. Medals and devices that change the place of a ribbon are not known to the widget, so say it in `footnote`.

## va-ratings

Combined disability rating by 38 CFR 4.25, with the bilateral factor of 4.26 and every step in words. The rules are in the widget; the page brings only text and, if wanted, the rate table.
The amounts below are invented.

```json
{"type": "va-ratings", "placement": "top", "caption": "Follows 38 CFR 4.25 and 4.26.", "props": {
  "title": "VA combined rating", "prompt": "Add each rating from your decision letter.",
  "url": "https://www.ecfr.gov/current/title-38/section-4.25", "urlLabel": "38 CFR 4.25",
  "amounts": {"effective": "January 1, 2000", "columns": ["Veteran alone", "With spouse"],
    "rows": {"10": [10, 10], "20": [20, 20], "30": [30, 35], "40": [40, 45], "50": [50, 55], "60": [60, 65], "70": [70, 75], "80": [80, 85], "90": [90, 95], "100": [100, 110]},
    "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/", "urlLabel": "VA compensation rates"},
  "footnote": "Paired muscles outside the arms and legs are not covered."}}
```

| Field | Meaning |
|---|---|
| `amounts` | Optional monthly amount for the result. Without it the widget shows the rating only |
| `amounts.effective` | Start date of the rates, as text. Required |
| `amounts.columns` | Who the amount is for. With two or more the reader gets a dropdown |
| `amounts.rows` | All ten rows, `"10"` to `"100"`, one amount per column: `1234.5` or `"$1,234.50"`. Where VA pays the same for everyone, repeat the amount |
| `amounts.url`, `amounts.urlLabel` | Page with the rates. Without it the main `url` counts as the source |

What the widget does, so the text of the page can say the same:

1. Ratings go from high to low. Each step takes the next rating from what is left and rounds to a whole percent, .5 up. This gives every value of Table I in 4.25.
2. Ratings on both arms, or on both legs, are combined first. 10 percent of that value is added (19 becomes 20.9, then 21), and the sum counts as one rating. With both arms and both legs all of them form one group, and the 10 percent is added once.
3. If the final rating is higher with one or more of these ratings left out of the group, they are left out: 4.26(d), in force since April 16, 2023. The widget says so and shows both values.
4. The last value goes to the nearest 10, a 5 goes up. That happens once, at the end.

Test it: `node tools/gems/try_calculator.mjs <subject/slug> "ratings=60, 20, 10 left leg, 10 right leg" "column=With spouse"`. This is the example of 4.26 and gives 74, so 70 percent.

Traps: rates change every December 1, so update `effective` and all ten rows together. Do not put extra amounts for children or special monthly compensation into the table; explain them in the text. The widget takes 16 ratings at most.

## zulu-clock

Current Zulu time, the reader's own time, the US zones with their military letters, a date-time group to copy, and a converter from a local time and date to Zulu. Works without any props.

```json
{"type": "zulu-clock", "placement": "top", "caption": "Runs on the clock of your device.", "props": {
  "title": "Zulu time now", "prompt": "The time in Zulu and in your zone.",
  "zones": [{"label": "Eastern", "tz": "America/New_York"}, {"label": "Germany", "tz": "Europe/Berlin"}, {"label": "Japan", "tz": "Asia/Tokyo"}],
  "footnote": "The clock is as exact as the clock of your device."}}
```

| Field | Meaning |
|---|---|
| `zones` | `label` and `tz`, in the order to show. Default: Eastern, Central, Mountain, Arizona, Pacific, Alaska, Hawaii |
| `tz` | Name of a place from the time zone database, such as `America/New_York`. `EST` or `UTC-5` is refused, because it would ignore daylight saving |

Traps: the letter follows the season (Eastern is R in winter, Q in summer), so do not write a fixed letter into a `label`. Zones with half hours, such as India, have no letter and show the offset only. The page itself is sent without a time, so the text of the page must not rely on it.

## password-check

Tries an example password against the rules of an official document. It runs in the browser; nothing is sent, stored or logged, and the widget tells the reader never to type a real password.
The source texts below are invented.

```json
{"type": "password-check", "placement": "top", "caption": "Runs in your browser only.", "props": {
  "title": "Try a password against the rules", "prompt": "Type an example, not your own password.",
  "rules": [
    {"id": "minLength", "value": 15, "label": "At least 15 characters", "why": "Length adds more than signs do.", "source": "Example standard, section 1"},
    {"id": "notCommon", "label": "Not a common password", "why": "Common ones are tried first.", "source": "https://example.com/standard"},
    {"id": "noWords", "label": "Not the name of the site", "source": "Example standard, section 2"}],
  "words": ["studydex"], "url": "https://example.com/standard", "urlLabel": "The standard", "footnote": "Your own system can ask for more."}}
```

| Rule `id` | `value` | Passes when |
|---|---|---|
| `minLength`, `maxLength` | required | the number of characters is inside the limit |
| `maxRepeat` | default 2 | no character comes more than this many times in a row |
| `noSequence` | default 4, at least 3 | there is no run of this length: abcd, 4321, qwer, 1qaz, also backwards |
| `notCommon` | none | it is not one of about 340 common passwords or words, also with digits or signs at the ends and swaps such as @ for a |
| `noWords` | none | it holds none of `words` (3 letters or more each) |
| `minUnique` | required | it has this many different characters |
| `minKinds` | required, 1 to 4 | it uses this many of: small letters, capitals, digits, signs |
| `upper`, `lower`, `digit`, `symbol` | default 1 | it has at least this many of that kind |

Each rule has a `label`, an optional `why` and a `source` (text or an https link). `source` can be left out when the page has a `url`.

Traps: use only rules that stand in the source, with its numbers. The bits are an upper limit for random characters, so do not turn them into a time to break a password. The common list is short: a pass does not mean the password is safe, and the widget says so.

## signal-flags

A word in flags of the International Code of Signals: type it or tap the flags. The flag the reader picks shows its name, its pattern in words and, from the page, its meaning. The 26 letter flags and 10 numeral pennants are drawn in the widget.
The meanings below are invented.

```json
{"type": "signal-flags", "placement": "top", "caption": "Flags of the International Code of Signals.", "props": {
  "title": "Spell it in signal flags", "prompt": "Type your name or tap the flags.", "example": "NAVY",
  "meanings": {"A": "Meaning of A from the Code.", "B": "Meaning of B from the Code."},
  "url": "https://example.com/code-of-signals", "urlLabel": "International Code of Signals", "footnote": "Navies also use flags of their own."}}
```

| Field | Meaning |
|---|---|
| `meanings` | Meaning of a flag that is hoisted alone, by capital letter. Needs `url`. A letter without an entry shows no meaning |
| `example` | Word shown at the start, letters and digits only, 24 characters at most |

Traps: R has no meaning of its own in the Code, so leave it out or say exactly that. The names are Alfa, Juliett and X-ray, as in the Code. The digits are the pennants of the Code; NATO navies also have square numeral flags with other patterns, so do not mix the two in the text.
