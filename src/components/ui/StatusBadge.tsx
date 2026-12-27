import type { ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
  className?: string;
}

const statusStyles: Record<ProjectStatus, { badge: string; dot: string }> = {
  planned: {
    badge: "border-[#38BDF8]/30 bg-[#131B2E] text-[#93C5FD]",
    dot: "bg-[#38BDF8]",
  },
  concept: {
    badge: "border-[#94A3B8]/30 bg-[#131B2E] text-[#94A3B8]",
    dot: "bg-[#94A3B8]",
  },
  "in-progress": {
    badge: "border-[#3B82F6]/50 bg-[#3B82F6]/20 text-[#F3F6FC]",
    dot: "bg-[#3B82F6]",
  },
  "previous-experience": {
    badge: "border-amber-300/35 bg-amber-400/12 text-amber-200",
    dot: "bg-amber-300",
  },
  completed: {
    badge: "border-emerald-400/35 bg-emerald-400/12 text-emerald-200",
    dot: "bg-emerald-400",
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
