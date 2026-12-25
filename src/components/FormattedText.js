import { Fragment } from 'react';

const TOKEN = /(\*\*[^*]+?\*\*|\*[^*\n]+?\*)/g;

function withLineBreaks(text) {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}

/**
 * Admin-edited homepage text to React nodes (never HTML):
 *   *word* -> accent color, **words** -> bold, new line -> <br />.
 */
export function formatText(text, { strongClassName = 'font-semibold', accentClassName = 'text-link' } = {}) {
  if (!text) return null;
  return String(text)
    .split(TOKEN)
    .map((part, i) => {
      if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
        return (
          <span key={i} className={strongClassName}>
            {withLineBreaks(part.slice(2, -2))}
          </span>
        );
      }
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
        return (
          <span key={i} className={accentClassName}>
            {part.slice(1, -1)}
          </span>
        );
      }
      return <Fragment key={i}>{withLineBreaks(part)}</Fragment>;
    });
}
