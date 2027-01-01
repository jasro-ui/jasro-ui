/** The arrow moves a little when the mouse is over the button. */
export function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
    >
      <path d="M3 8h10 M9 4l4 4-4 4" />
    </svg>
  );
}
