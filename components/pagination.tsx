import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface PaginationRootProps extends ComponentProps<"div"> {
  className?: string;
}
export function PaginationRoot({ className, ...props }: PaginationRootProps) {
  return (
    <div
      className={twMerge(
        "absolute bottom-0 w-full h-20 flex items-center bg-linear-to-t from-white to-white/50",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: { className?: string } & ComponentProps<"div">) {
  return (
    <div
      className={twMerge("w-fit mx-auto flex px-4 gap-2", className)}
      {...props}
    />
  );
}

export function PageButton({
  className,
  ...props
}: { className?: string } & ComponentProps<"button">) {
  return (
    <button
      className={twMerge(
        "h-12 w-12 flex items-center justify-center rounded-lg font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}
