"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { FormProps, FormFieldProps, FormActionsProps } from "@/types/ui";

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, children, onSubmit, ...props }, ref) => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      onSubmit?.(e);
    };

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={cn("space-y-4", className)}
        {...props}
      >
        {children}
      </form>
    );
  }
);

Form.displayName = "Form";

const FormField: React.FC<FormFieldProps> = ({ children, className }) => {
  return <div className={cn("space-y-2", className)}>{children}</div>;
};

FormField.displayName = "FormField";

const FormActions: React.FC<FormActionsProps> = ({ children, className }) => {
  return <div className={cn("flex gap-4 pt-4", className)}>{children}</div>;
};

FormActions.displayName = "FormActions";

const FormWithSubcomponents = Form as typeof Form & {
  Field: typeof FormField;
  Actions: typeof FormActions;
};

FormWithSubcomponents.Field = FormField;
FormWithSubcomponents.Actions = FormActions;

export default FormWithSubcomponents;
