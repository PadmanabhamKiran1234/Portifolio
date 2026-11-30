import { cn } from '../../lib/cn';

/**
 * Standard section shell: consistent vertical rhythm, anchor target and
 * scroll-padding handled globally by `html { scroll-padding-top }`.
 */
export default function Section({
  id,
  className = '',
  children,
  as: Tag = 'section',
  ...rest
}) {
  return (
    <Tag
      id={id}
      data-section={id}
      className={cn('relative w-full', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Section heading block: eyebrow + display heading + optional note. */
export function SectionHeading({ eyebrow, heading, note, align = 'left', className = '' }) {
  return (
    <header
      className={cn(
        'reveal relative z-10 mb-12 sm:mb-16',
        align === 'center' && 'mx-auto max-w-3xl text-center',
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-4 flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan/70" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2 className="display-lg text-fg">{heading}</h2>
      {note && (
        <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
          {note}
        </p>
      )}
    </header>
  );
}
