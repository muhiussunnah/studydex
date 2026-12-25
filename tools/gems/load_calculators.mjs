// Loads the calculator logic of the page (TypeScript) for the writer tools, so
// the checks and the page can never disagree. Uses esbuild, which vitest brings.
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const entry = fileURLToPath(new URL("../../src/components/study-guides/widgets/calculator-check.ts", import.meta.url));

export async function loadCalculators() {
  const { outputFiles } = await build({ entryPoints: [entry], bundle: true, write: false, format: "esm", platform: "neutral", target: "node20" });
  return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);
}
