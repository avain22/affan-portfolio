import type { ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
  className?: string;
}

const statusStyles: Record<ProjectStatus, { badge: string; dot: string }> = {
  planned: {
    badge: "border-[#B8CDE0]/28 bg-[#21334E] text-[#B8CDE0]",
    dot: "bg-[#8FAECA]",
  },
  concept: {
    badge: "border-[#96A8BC]/28 bg-[#21334E] text-[#96A8BC]",
    dot: "bg-[#96A8BC]",
  },
  "in-progress": {
    badge: "border-[#8FAECA]/45 bg-[#35577D]/40 text-[#EDF2F7]",
    dot: "bg-[#8FAECA]",
  },
  "previous-experience": {
    badge: "border-amber-300/30 bg-amber-400/10 text-amber-200",
    dot: "bg-amber-300",
  },
  completed: {
    badge: "border-[#8EC5AE]/35 bg-[#2D6A54]/25 text-[#96C7B2]",
    dot: "bg-[#8EC5AE]",
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const style = statusStyles[status];

  return (
    <span
      className={cn(
        "font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider uppercase",
        style.badge,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} aria-hidden="true" />
      {label}
    </span>
  );
}
