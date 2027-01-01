export function Mark({ path }: { path: string }) {
  return (
    <span className="mb-3 grid size-11 place-items-center rounded-(--jasro-radius-lg) border border-line bg-soft">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5"
      >
        <path d={path} />
      </svg>
    </span>
  );
}
