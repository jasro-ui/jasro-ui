/** A circle that is as full as the stage is close to the end. */
export function StageIcon({ value }: { value: number }) {
  if (value >= 100) {
    return (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
        <circle cx="8" cy="8" r="6.25" fill="currentColor" />
        <path d="m5.5 8.25 1.75 1.75 3.25-3.75" className="stroke-bg" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      {/* A thick line around the middle looks like a filled slice. */}
      <circle cx="8" cy="8" r="1.5" pathLength="100" stroke="currentColor" strokeWidth="3" strokeDasharray={`${value} 100`} transform="rotate(-90 8 8)" />
    </svg>
  );
}
