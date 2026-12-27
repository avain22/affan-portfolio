"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface MagneticButtonBaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
}

interface MagneticButtonLinkProps extends MagneticButtonBaseProps {
  href: string;
  external?: boolean;
  download?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface MagneticButtonActionProps extends MagneticButtonBaseProps {
  href?: undefined;
  external?: never;
  download?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

type MagneticButtonProps = MagneticButtonLinkProps | MagneticButtonActionProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-[#F3F6FC] border border-[#93C5FD]/30 shadow-[0_10px_28px_-10px_rgba(59,130,246,0.65)] hover:from-[#3B82F6] hover:to-[#38BDF8] hover:shadow-[0_14px_34px_-8px_rgba(56,189,248,0.55)]",
  secondary:
    "bg-[#101727] text-[#F3F6FC] border border-[#94A3B8]/24 hover:border-[#38BDF8]/65 hover:bg-[#162036]",
  ghost:
    "bg-transparent text-[#94A3B8] border border-transparent hover:text-[#F3F6FC] hover:border-[#94A3B8]/25 hover:bg-[#101727]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    ariaLabel,
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.35 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(Math.max(-7, Math.min(7, offsetX * 0.16)));
    rawY.set(Math.max(-5, Math.min(5, offsetY * 0.16)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  let element: ReactNode;

  const keepLightText = variant === "primary" ? "true" : undefined;

  if (props.href) {
    if (props.external || props.download) {
      element = (
        <a
          href={props.href}
          target={props.external ? "_blank" : undefined}
          rel={props.external ? "noopener noreferrer" : undefined}
          download={props.download}
          aria-label={ariaLabel}
          onClick={props.onClick}
          data-cursor="interactive"
          data-keep-light-text={keepLightText}
          className={sharedClasses}
        >
          {children}
        </a>
      );
    } else {
      element = (
        <Link
          href={props.href}
          aria-label={ariaLabel}
          onClick={props.onClick}
          data-cursor="interactive"
          data-keep-light-text={keepLightText}
          className={sharedClasses}
        >
          {children}
        </Link>
      );
    }
  } else {
    element = (
      <button
        type={props.type ?? "button"}
        onClick={props.onClick}
        disabled={props.disabled}
        aria-label={ariaLabel}
        data-cursor="interactive"
        data-keep-light-text={keepLightText}
        className={sharedClasses}
      >
        {children}
      </button>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      style={prefersReducedMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex"
    >
      {element}
    </motion.div>
  );
}
