"use client";

import Icon, { type IconProps } from "./Icon";

/**
 * Fluent icon wrapper components for commonly used icons
 * Using Fluent UI System Icons from Microsoft
 * @see https://icon-sets.iconify.design/fluent/
 */

interface FluentIconProps extends Omit<IconProps, "name"> {
  variant?: "filled" | "regular";
}

// Shopping & Commerce Icons
export function ShoppingBagIcon({
  variant = "filled",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:shopping-bag-16-${variant}`} {...props} />;
}

export function CartIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:cart-16-${variant}`} {...props} />;
}

export function HeartIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:heart-16-${variant}`} {...props} />;
}

// Navigation Icons
export function SearchIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:search-16-${variant}`} {...props} />;
}

export function HomeIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:home-16-${variant}`} {...props} />;
}

export function PersonIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:person-16-${variant}`} {...props} />;
}

export function MenuIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:navigation-16-${variant}`} {...props} />;
}

// Actions
export function AddIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:add-16-${variant}`} {...props} />;
}

export function DeleteIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:delete-16-${variant}`} {...props} />;
}

export function DismissIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:dismiss-16-${variant}`} {...props} />;
}

export function CheckmarkIcon({
  variant = "filled",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:checkmark-16-${variant}`} {...props} />;
}

// Arrows & Chevrons
export function ChevronDownIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:chevron-down-16-${variant}`} {...props} />;
}

export function ChevronUpIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:chevron-up-16-${variant}`} {...props} />;
}

export function ChevronLeftIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:chevron-left-16-${variant}`} {...props} />;
}

export function ChevronRightIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:chevron-right-16-${variant}`} {...props} />;
}

export function ArrowLeftIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:arrow-left-16-${variant}`} {...props} />;
}

export function ArrowRightIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:arrow-right-16-${variant}`} {...props} />;
}

// Social & Communication
export function MailIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:mail-16-${variant}`} {...props} />;
}

export function ShareIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:share-16-${variant}`} {...props} />;
}

// UI Elements
export function FilterIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:filter-16-${variant}`} {...props} />;
}

export function SettingsIcon({
  variant = "regular",
  ...props
}: FluentIconProps) {
  return <Icon name={`fluent:settings-16-${variant}`} {...props} />;
}

export function InfoIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:info-16-${variant}`} {...props} />;
}

export function WarningIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:warning-16-${variant}`} {...props} />;
}

export function ErrorIcon({ variant = "filled", ...props }: FluentIconProps) {
  return <Icon name={`fluent:error-circle-16-${variant}`} {...props} />;
}

// Status
export function EyeIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:eye-16-${variant}`} {...props} />;
}

export function EyeOffIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:eye-off-16-${variant}`} {...props} />;
}

export function StarIcon({ variant = "regular", ...props }: FluentIconProps) {
  return <Icon name={`fluent:star-16-${variant}`} {...props} />;
}
