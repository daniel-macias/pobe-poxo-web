/** The copyleft symbol (a reversed ©), drawn in SVG so it renders with any font. */
export function CopyleftMark({ title, className = "" }: { title?: string; className?: string }) {
  return (
    <svg className={`g-copyleft ${className}`} viewBox="0 0 100 100" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx="50" cy="50" r="43" fill="none" stroke="currentColor" strokeWidth="9" />
      <path d="M35.9 35.9 A20 20 0 1 1 35.9 64.1" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="butt" />
    </svg>
  );
}
