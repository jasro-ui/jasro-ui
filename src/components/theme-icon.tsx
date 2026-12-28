import { useId } from "react";

const motion = "duration-500 ease-in-out motion-reduce:transition-none";

/** Круг: в светлой теме это солнце, в тёмной диск луны. */
const disc = `${motion} transition-[cx,cy,r] [cx:12px] [cy:12px] [r:4px] dark:[r:9px]`;

/** Второй круг вырезает из диска серп, а в светлой теме уезжает за край. */
const shadow = `${motion} transition-[cx,cy,r] [cx:30px] [cy:-6px] [r:7px] dark:[cx:16.5px] dark:[cy:7.5px]`;

/** Солнце, которое превращается в луну. Вид зависит только от класса `dark`, поэтому не мигает при загрузке. */
export function ThemeIcon() {
  const id = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <mask id={`${id}-disc`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="white" stroke="none" />
        <circle className={shadow} fill="black" stroke="none" />
      </mask>
      <mask id={`${id}-edge`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <circle className={disc} fill="white" stroke="white" />
      </mask>
      <g mask={`url(#${id}-disc)`}>
        <circle className={disc} />
      </g>
      <g mask={`url(#${id}-edge)`}>
        <circle className={shadow} />
      </g>
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        className={`${motion} origin-center transition-[scale,rotate,opacity] dark:scale-0 dark:rotate-90 dark:opacity-0`}
      />
    </svg>
  );
}
