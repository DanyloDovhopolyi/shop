import React from "react";

export type ButtonVariant = "primary" | "secondary" | "small" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}
