import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "emerald" | "navy" | "outline" | "whatsapp" | "phone" | "ghost";
  size?: "sm" | "md" | "lg";
  isExternal?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  href,
  variant = "emerald",
  size = "md",
  isExternal = false,
  className,
  children,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] select-none text-center cursor-pointer";

  const sizeStyles = {
    sm: "px-3.5 py-2 text-sm gap-1.5 min-h-[38px]",
    md: "px-4 py-2.5 text-base gap-2 min-h-[44px]",
    lg: "px-6 py-3.5 text-lg font-semibold gap-2.5 min-h-[50px]",
  };

  const variantStyles = {
    emerald:
      "bg-brand-emerald hover:bg-brand-emerald-dark text-white shadow-sm hover:shadow focus-visible:ring-brand-emerald",
    navy:
      "bg-brand-navy hover:bg-brand-navy-light text-white shadow-sm hover:shadow focus-visible:ring-brand-navy",
    outline:
      "border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:ring-brand-navy",
    whatsapp:
      "bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-sm hover:shadow-md focus-visible:ring-[#25D366]",
    phone:
      "bg-brand-emerald hover:bg-brand-emerald-dark text-white shadow-sm hover:shadow-md focus-visible:ring-brand-emerald",
    ghost:
      "text-brand-text hover:bg-slate-100 hover:text-brand-navy focus-visible:ring-slate-300",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    if (isExternal || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("https://wa.me")) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target={isExternal && !href.startsWith("tel:") ? "_blank" : undefined}
          rel={isExternal && !href.startsWith("tel:") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
