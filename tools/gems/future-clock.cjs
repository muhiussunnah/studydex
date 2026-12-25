// Local preview only: starts the server with its clock moved forward, so guides
// with a future publishAt open. Usage: node -r ./tools/gems/future-clock.cjs node_modules/next/dist/bin/next start -p 3123
const SHIFT = Number(process.env.CLOCK_SHIFT_DAYS || 40) * 86_400_000;
const RealDate = Date;
const realNow = RealDate.now.bind(RealDate);
globalThis.Date = class extends RealDate {
  constructor(...args) {
    if (args.length) super(...args);
    else super(realNow() + SHIFT);
  }
  // Own copies: Next.js copies only own properties when it wraps Date.
  static parse = RealDate.parse;
  static UTC = RealDate.UTC;
  static now() {
    return realNow() + SHIFT;
  }
};
