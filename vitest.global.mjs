import { buildContent } from "./tools/build-content.mjs";

/** The tests read the guides from src/generated, which is not in git. */
export default function setup() {
  buildContent();
}
