"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { ButtonProps } from "@/types/ui";

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const baseStyles =
      "rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-vd-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "px-8 py-4 bg-vd-accent text-white hover:bg-vd-accent-light shadow-vd-soft",
      secondary:
        "px-8 py-4 bg-white text-vd-accent border-2 border-vd-accent hover:bg-vd-soft",
      small:
        "px-4 py-2 bg-vd-accent text-white text-sm hover:bg-vd-accent-light",
      icon: "p-2 text-vd-text hover:text-vd-accent",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
