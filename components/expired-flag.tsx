import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface ExpiredFlagProps extends ComponentProps<"div"> {
  className?: string;
}

export default function ExpiredFlag({ className, ...props }: ExpiredFlagProps) {
  return (
    <div
      className={twMerge(
        "absolute top-5 -right-2 text-white px-4 py-2 rounded-lg font-semibold bg-red-500",
        className,
      )}
      {...props}
    />
  );
}
