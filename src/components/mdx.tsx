import Link from "next/link";
import type { ComponentProps } from "react";

/** Styling map for MDX-rendered blog content (no Tailwind typography plugin). */
export const mdxComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="text-h2 mb-4 mt-12 scroll-mt-24 font-display" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="text-h3 mb-3 mt-8 scroll-mt-24 font-display" {...props} />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="my-5 leading-relaxed text-muted-foreground" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="my-5 flex flex-col gap-2 pl-1" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="my-5 list-decimal pl-6 text-muted-foreground [&>li]:my-2" {...props} />
  ),
  li: (props: ComponentProps<"li">) => (
    <li
      className="relative pl-6 text-muted-foreground before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
      {...props}
    />
  ),
  a: ({ href = "#", ...props }: ComponentProps<"a">) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    const cls = "font-medium text-link underline underline-offset-4";
    return isInternal ? (
      <Link href={href} className={cls} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props} />
    );
  },
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-6 border-l-2 border-accent bg-surface-2 py-2 pl-5 pr-4 italic text-foreground"
      {...props}
    />
  ),
  strong: (props: ComponentProps<"strong">) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  code: (props: ComponentProps<"code">) => (
    <code
      className="rounded bg-surface-3 px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
      {...props}
    />
  ),
  pre: (props: ComponentProps<"pre">) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-border bg-surface-2 p-4 font-mono text-sm"
      {...props}
    />
  ),
  hr: (props: ComponentProps<"hr">) => (
    <hr className="my-10 border-border" {...props} />
  ),
};
