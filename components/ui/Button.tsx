"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-sante-primary text-white shadow-sm shadow-sante-deep/10 hover:bg-sante-primary-dark",
  secondary:
    "bg-white text-sante-deep border border-sante-sage/60 hover:border-sante-primary hover:bg-sante-sage-light",
  ghost: "text-sante-deep hover:bg-sante-sage-light",
};

interface ButtonProps {
  variant?: Variant;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

const motionProps = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.96, y: 0 },
  transition: { duration: 0.15 },
};

export function Button({
  variant = "primary",
  icon,
  iconPosition = "right",
  className,
  children,
  href,
  external,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="[&>svg]:size-4" aria-hidden>
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="[&>svg]:size-4" aria-hidden>
          {icon}
        </span>
      )}
    </>
  );

  if (href && external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
