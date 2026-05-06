import { cloneElement, isValidElement } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type AnchorButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-neutral-800",
  secondary: "border border-line bg-white text-ink hover:bg-neutral-50",
  ghost: "text-neutral-700 hover:bg-neutral-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

function buttonClass(variant: ButtonVariant, size: ButtonSize, className = "") {
  return [
    "inline-flex items-center justify-center gap-2 rounded-card font-medium transition disabled:cursor-not-allowed disabled:opacity-55",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  asChild,
  className,
  children,
  ...props
}: ButtonProps | AnchorButtonProps) {
  if (asChild && isValidElement<{ className?: string }>(children)) {
    return cloneElement(children, {
      className: buttonClass(
        variant,
        size,
        [className, children.props.className].filter(Boolean).join(" "),
      ),
    });
  }

  return (
    <button className={buttonClass(variant, size, className)} {...(props as ButtonProps)}>
      {children}
    </button>
  );
}
