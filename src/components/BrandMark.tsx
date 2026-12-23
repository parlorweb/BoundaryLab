/** A horizontal control point: the triangle-and-dot every surveyor reads as "known position". */
export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 5 28 26H4Z" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" />
      <circle cx="16" cy="19" r="2.25" fill="currentColor" />
    </svg>
  );
}
