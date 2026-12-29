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
      <p className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-[#8FAECA] uppercase">
        <span className="h-px w-6 bg-[#35577D]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#EDF2F7] sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#96A8BC] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
