/* Pill button with a round arrow badge that turns on hover.
   variant: 'solid' (amber) or 'glass' (outline). Pass href for a link. */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 13 13 3M5.5 3H13v7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pill({ href, variant = 'solid', children, ...rest }) {
  const cls = `pill pill-${variant}`;
  const inner = (
    <>
      <span className="pill-t">{children}</span>
      <span className="pill-b"><Arrow /></span>
    </>
  );
  return href ? <a className={cls} href={href} {...rest}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
}
