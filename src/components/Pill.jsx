/* Pill button with a round arrow badge that turns on hover (or a custom icon).
   variant: 'solid' (amber) or 'glass' (outline). Pass href for a link. */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 13 13 3M5.5 3H13v7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Down() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M8 2.5v9M3.8 7.6 8 11.8l4.2-4.2M3 14h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pill({ href, variant = 'solid', icon, children, ...rest }) {
  const cls = `pill pill-${variant}${icon ? ' pill-icon' : ''}`;
  const inner = (
    <>
      <span className="pill-t">{children}</span>
      <span className="pill-b">{icon || <Arrow />}</span>
    </>
  );
  return href ? <a className={cls} href={href} {...rest}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
}
