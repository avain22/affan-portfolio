import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl",
        className,
      )}
    >
      <p className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#38BDF8] uppercase">
        <span className="h-px w-6 bg-[#3B82F6]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#F3F6FC] sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
