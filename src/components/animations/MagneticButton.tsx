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
    "bg-gradient-to-r from-[#233853] to-[#35577D] text-[#EDF2F7] border border-[#B8CDE0]/30 shadow-[0_12px_26px_-12px_rgba(6,10,18,0.75)] hover:from-[#2C4768] hover:to-[#416894] hover:border-[#B8CDE0]/50",
  secondary:
    "bg-[#18253A] text-[#EDF2F7] border border-[#B8CDE0]/22 hover:border-[#8FAECA]/55 hover:bg-[#21334E]",
  ghost:
    "bg-transparent text-[#96A8BC] border border-transparent hover:text-[#EDF2F7] hover:border-[#B8CDE0]/22 hover:bg-[#18253A]",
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
