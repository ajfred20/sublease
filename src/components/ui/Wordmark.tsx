import { cn } from "@/lib/cn";

interface SubleaseMarkProps {
  className?: string;
}

export function SubleaseMark({ className }: SubleaseMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-5 shrink-0",className)}
    >
      {/* Shared master plan frame + individual seat slot */}
      <rect
        x="2.5"
        y="3.5"
        width="19"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M7.5 9.5h9M7.5 14.5h5.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="14.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

interface WordmarkProps {
  className?: string;
  markClassName?: string;
  textClassName?: string;
}

export function Wordmark({
  className,
  markClassName,
  textClassName,
}: WordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <SubleaseMark
        className={cn("size-[19px] text-[#15803d]", markClassName)}
      />
      <span
        className={cn(
          "text-[17px] font-semibold leading-none tracking-[-0.045em]",
          textClassName,
        )}
      >
        SubLease
      </span>
    </span>
  );
}