// Prints what a calculator widget shows for one set of inputs, and any problem in its data.
// Usage: node tools/gems/try_calculator.mjs <subject/slug | file.md | widget.json> ['<json inputs>' | key=value ...]
//   node tools/gems/try_calculator.mjs workplace-safety/trir '{"cases":3,"hours":250000}'
//   node tools/gems/try_calculator.mjs workplace-safety/trir cases=3 hours=250000     (no JSON quoting, handy in PowerShell)
//   node tools/gems/try_calculator.mjs <order-sorter page> list=army "items=Purple Heart; Bronze Star Medal"
//   node tools/gems/try_calculator.mjs <va-ratings page> "ratings=60, 20, 10 left leg, 10 right leg" "column=Veteran alone"
// Without inputs it lists the input ids. Exit code 1 when the data has a problem or the inputs are not understood.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { loadCalculators } from "./load_calculators.mjs";

const [target, ...rest] = process.argv.slice(2);
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (!target) stop("Usage: node tools/gems/try_calculator.mjs <subject/slug | file.md | widget.json> ['<json inputs>' | key=value ...]");

const page = fileURLToPath(new URL(`../../src/content/study-guides/${target}.md`, import.meta.url));
const file = [target, page].find((f) => /\.(md|json)$/.test(f) && fs.existsSync(f));
if (!file) stop(`No such page: ${target}`);

let widget;
let inputs;
try {
  const text = fs.readFileSync(file, "utf8");
  widget = file.endsWith(".json") ? JSON.parse(text) : matter(text).data.widget;
} catch (e) {
  stop(`Cannot read ${file}: ${e.message}`);
}
try {
  inputs = rest[0]?.trim().startsWith("{")
    ? JSON.parse(rest.join(" "))
    : Object.fromEntries(
        rest.map((pair) => {
          const at = pair.indexOf("=");
          if (at < 1) throw new Error(`"${pair}" is not key=value`);
          return [pair.slice(0, at), pair.slice(at + 1)];
        }),
      );
} catch (e) {
  stop(`Cannot read the inputs: ${e.message}. In PowerShell use key=value pairs.`);
}

const { CALCULATORS, calculatorProblems, inputHelp, tryCalculator } = await loadCalculators();
if (!CALCULATORS.includes(widget?.type)) stop(`The widget of ${target} is "${widget?.type}", not one of ${CALCULATORS.join(", ")}`);

const problems = calculatorProblems(widget);
if (problems.length) {
  console.log(`${problems.length} problem${problems.length === 1 ? "" : "s"} in the data:`);
  for (const p of problems) console.log(`  ${p}`);
  console.log("");
}
if (!rest.length) console.log(`Inputs:\n${inputHelp(widget).replace(/^/gm, "  ")}`);
else {
  try {
    console.log(tryCalculator(widget, inputs));
  } catch (e) {
    stop(e.message);
  }
}
process.exit(problems.length ? 1 : 0);
