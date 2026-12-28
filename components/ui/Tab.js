/**
 * Tab: one category above a list (Semua, Palsu…). Grey text; the chosen one is ink with the same
 * 2px line as the header's navigation. Filters in place, so it is a toggle (aria-pressed).
 */
export default function Tab({ pressed, className = '', children, ...props }) {
  return (
    <button type="button" className={`ui-tab ${className}`.trim()} aria-pressed={pressed} {...props}>
      {children}
    </button>
  );
}
