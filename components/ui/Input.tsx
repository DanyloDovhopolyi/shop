"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { InputProps } from "@/types/ui";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, icon, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || `input-${generatedId}`;

    const baseStyles = icon
      ? "w-full pl-12 pr-4 py-3 rounded-lg border bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-vd-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      : "w-full px-4 py-3 rounded-lg border bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-vd-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const stateStyles = error
      ? "border-red-500 text-red-900 placeholder-red-300 focus:border-red-500"
      : "border-vd-border text-vd-text placeholder-vd-muted focus:border-vd-accent";

    const inputElement = (
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-vd-muted">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(baseStyles, stateStyles, className)}
          {...props}
        />
      </div>
    );

    if (label) {
      return (
        <div className="space-y-2">
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-vd-text"
          >
            {label}
          </label>
          {inputElement}
          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>
      );
    }

    return (
      <div>
        {inputElement}
        {error && (
          <p className="text-sm text-red-600 mt-2" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
