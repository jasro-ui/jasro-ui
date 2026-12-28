import { twMerge } from "tailwind-merge";
import { Signup, type SignupProps } from "./signup";

export interface SignupSplitProps extends SignupProps {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
}

/** A picture on the left and the form on the right. When there is little room, only the form. */
export function SignupSplit({ image, className, ...props }: SignupSplitProps) {
  return (
    <div className={twMerge("@container min-h-dvh w-full bg-bg", className)}>
      <div className="grid min-h-[inherit] @3xl:grid-cols-2">
        <div className="relative m-3 hidden overflow-hidden rounded-(--jasro-radius-xl) bg-surface @3xl:block">
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex items-center justify-center px-4 py-12 @3xl:px-8">
          <Signup className="border-0 bg-transparent p-0" {...props} />
        </div>
      </div>
    </div>
  );
}
