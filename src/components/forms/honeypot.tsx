/**
 * Off-screen honeypot + timing field shared by all forms. Uses `display:none`
 * (the `hidden` class) rather than `aria-hidden`, so it stays out of the
 * accessibility tree AND the tab order without tripping axe's aria-hidden-focus
 * rule. Bots that auto-fill every field get caught; the timing check backs it up.
 */
export function Honeypot() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <input type="hidden" name="elapsedMs" defaultValue="0" data-elapsed />
    </div>
  );
}
