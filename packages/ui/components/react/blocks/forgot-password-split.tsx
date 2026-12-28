import { twMerge } from "tailwind-merge";
import { ForgotPassword, type ForgotPasswordProps } from "./forgot-password";

export interface ForgotPasswordSplitProps extends ForgotPasswordProps {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
}

/** The form on the left and a picture on the right. When there is little room, only the form. */
export function ForgotPasswordSplit({ image, className, ...props }: ForgotPasswordSplitProps) {
  return (
    <div className={twMerge("@container min-h-dvh w-full bg-bg", className)}>
      <div className="grid min-h-[inherit] @3xl:grid-cols-2">
        <div className="flex items-center justify-center px-4 py-12 @3xl:px-8">
          <ForgotPassword className="border-0 bg-transparent p-0" {...props} />
        </div>
        <div className="relative m-3 hidden overflow-hidden rounded-(--jasro-radius-xl) bg-surface @3xl:block">
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
        </div>
      </div>
    </div>
  );
}
