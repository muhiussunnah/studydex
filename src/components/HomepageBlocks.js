import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * The extra sections built at /admin/homepage ("Content blocks"), between the
 * built-in homepage sections. HTML fields were sanitised when saved.
 */
const RICH = 'prose';

function SmartLink({ href, className, children }) {
  const external = /^https?:\/\//i.test(href);
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function HeadingBlock({ data }) {
  const left = data.align === 'left';
  const Tag = data.level === 'h3' ? 'h3' : 'h2';
  return (
    <div className={left ? 'max-w-3xl' : 'mx-auto max-w-3xl text-center'}>
      {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
      {data.title && <Tag className="text-h2 mt-3 font-display font-semibold">{data.title}</Tag>}
      {data.subtitle && <p className="text-lead mt-4 whitespace-pre-line text-muted-foreground">{data.subtitle}</p>}
    </div>
  );
}

function RichTextBlock({ data }) {
  if (!data.html) return null;
  return <div className={`mx-auto w-full max-w-3xl ${RICH}`} dangerouslySetInnerHTML={{ __html: data.html }} />;
}

function ImageBlock({ data }) {
  if (!data.src) return null;
  return (
    <figure className="mx-auto w-full max-w-5xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={data.src}
        alt={data.alt || ''}
        loading="lazy"
        style={{ maxHeight: data.maxHeight ? `${data.maxHeight}px` : undefined }}
        className={`block h-auto w-full object-cover ${data.rounded === false ? '' : 'rounded-2xl'}`}
      />
      {data.caption && <figcaption className="mt-3 text-center text-sm text-muted-foreground">{data.caption}</figcaption>}
    </figure>
  );
}

function TwoColumnBlock({ data }) {
  const imageSrc = data.imageSrc;
  return (
    <div className="rounded-2xl border border-border bg-surface-1 p-6 sm:p-10">
      <div className={`grid items-center gap-8 lg:gap-14 ${imageSrc && data.html ? 'md:grid-cols-2' : ''}`}>
        {data.html && (
          <div className={`${RICH} ${imageSrc && data.reverse ? 'md:order-2' : ''}`} dangerouslySetInnerHTML={{ __html: data.html }} />
        )}
        {imageSrc && (
          <figure className="w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageSrc} alt={data.imageAlt || ''} loading="lazy" className="block h-auto max-h-[460px] w-full rounded-xl object-contain" />
            {data.imageCaption && <figcaption className="mt-3 text-center text-sm text-muted-foreground">{data.imageCaption}</figcaption>}
          </figure>
        )}
      </div>
    </div>
  );
}

function VisualBreakBlock({ data }) {
  if (!data.src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={data.src}
      alt={data.alt || ''}
      loading="lazy"
      style={{ maxHeight: data.height ? `${data.height}px` : undefined }}
      className="block h-auto w-full rounded-2xl object-cover"
    />
  );
}

function CtaBlock({ data }) {
  const accent = data.variant === 'accent';
  return (
    <div className={`mx-auto w-full max-w-5xl rounded-2xl border p-7 sm:p-10 ${accent ? 'border-accent/40 bg-accent-50/40' : 'border-border bg-surface-1'}`}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          {data.heading && <h3 className="text-h3 mb-2 font-display font-semibold">{data.heading}</h3>}
          {data.text && <p className="whitespace-pre-line text-muted-foreground">{data.text}</p>}
        </div>
        {data.buttonText && data.buttonHref && (
          <SmartLink
            href={data.buttonHref}
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-[--radius] bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover md:self-center"
          >
            {data.buttonText} <ArrowRight className="size-4" />
          </SmartLink>
        )}
      </div>
    </div>
  );
}

function FeatureGridBlock({ data }) {
  const items = Array.isArray(data.items) ? data.items : [];
  if (!items.length) return null;
  const columns = Number(data.columns) === 2 ? 'md:grid-cols-2' : Number(data.columns) === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
  return (
    <div>
      {data.title && <h2 className="text-h2 mx-auto mb-10 max-w-3xl text-center font-display font-semibold">{data.title}</h2>}
      <div className={`grid gap-5 ${columns}`}>
        {items.map((item, i) => (
          <div key={i} className="flex flex-col rounded-2xl border border-border bg-surface-1 p-6">
            {item.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt="" loading="lazy" className="mb-5 aspect-[16/10] w-full rounded-xl object-cover" />
            )}
            {item.title && <h3 className="font-display text-xl font-semibold">{item.title}</h3>}
            {item.description && <div className={`mt-2 ${RICH}`} dangerouslySetInnerHTML={{ __html: item.description }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

const RENDERERS = {
  heading: HeadingBlock,
  'rich-text': RichTextBlock,
  image: ImageBlock,
  'two-column': TwoColumnBlock,
  'visual-break': VisualBreakBlock,
  'cta-box': CtaBlock,
  'feature-grid': FeatureGridBlock,
};

export default function HomepageBlocks({ blocks }) {
  const list = Array.isArray(blocks) ? blocks.filter((b) => b && RENDERERS[b.block_type]) : [];
  if (!list.length) return null;
  return (
    <section className="section">
      <div className="container-page flex flex-col gap-12 md:gap-16">
        {list.map((block) => {
          const Block = RENDERERS[block.block_type];
          return <Block key={block.id} data={block.data || {}} />;
        })}
      </div>
    </section>
  );
}
