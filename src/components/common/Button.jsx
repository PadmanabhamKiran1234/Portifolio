import { cn } from '../../lib/cn';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-brand via-[#3f7dff] to-violet text-white shadow-[0_10px_40px_-12px_rgba(66,133,255,0.75)] hover:shadow-[0_16px_48px_-12px_rgba(135,91,255,0.8)]',
  outline:
    'border border-white/14 bg-white/[0.03] text-fg hover:border-cyan/55 hover:bg-cyan/[0.06] hover:text-cyan',
  ghost: 'text-muted hover:text-fg',
  /** Renders as a disabled affordance when a URL has not been supplied. */
  disabled:
    'border border-dashed border-white/12 bg-white/[0.015] text-muted/55 cursor-not-allowed',
};

const SIZES = {
  sm: 'px-4 py-2 text-[0.78rem]',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-[0.9rem]',
};

/**
 * The single button primitive. When `href` is absent (or the caller marks it
 * unavailable) it renders a non-interactive element, so a missing project URL
 * can never become a dead link.
 */
export default function Button({
  as: Tag = 'button',
  href,
  available = true,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  disabled,
  ...rest
}) {
  const isAnchor = Tag === 'a';
  const isDisabled = disabled || !available || (isAnchor && !href);

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-tight',
    'transition-[transform,box-shadow,border-color,background-color,color] duration-300 ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan',
    'active:scale-[0.97]',
    isDisabled ? VARIANTS.disabled : VARIANTS[variant],
    SIZES[size],
    !isDisabled && variant !== 'ghost' && 'hover:-translate-y-0.5',
    className,
  );

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-px" />
      )}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
      {/* Sheen sweep on hover */}
      {!isDisabled && variant === 'primary' && (
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
    </>
  );

  if (isDisabled) {
    return (
      <span className={classes} aria-disabled="true" title="Link coming soon">
        {content}
      </span>
    );
  }

  const external = /^https?:\/\//i.test(href);
  const isMail = /^mailto:/i.test(href);

  return (
    <Tag
      {...(isAnchor ? { href } : {})}
      className={classes}
      {...(external
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : isMail
          ? {}
          : { onClick: rest.onClick })}
      {...rest}
    >
      {content}
    </Tag>
  );
}
