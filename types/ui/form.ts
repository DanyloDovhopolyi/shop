import React from "react";

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}

export interface FormFieldProps {
  children: React.ReactNode;
  className?: string;
}

export interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}
