"use client";

import {
  Icon as IconifyIcon,
  type IconProps as IconifyIconProps,
} from "@iconify/react";
import { cn } from "@/lib/utils";

export interface IconProps extends Omit<IconifyIconProps, "icon"> {
  name: string;
  size?: number | string;
}

/**
 * Icon component wrapper for Iconify icons
 *
 * @example
 * // Using Fluent icons
 * <Icon name="fluent:search-16-filled" />
 * <Icon name="fluent:shopping-bag-16-filled" size={24} />
 * <Icon name="fluent:heart-16-regular" className="text-red-500" />
 *
 * @see https://icon-sets.iconify.design/fluent/ for available Fluent icons
 */
export default function Icon({
  name,
  size = 20,
  className,
  width,
  height,
  ...props
}: IconProps) {
  return (
    <IconifyIcon
      icon={name}
      width={width ?? size}
      height={height ?? size}
      className={cn("inline-block", className)}
      {...props}
    />
  );
}
