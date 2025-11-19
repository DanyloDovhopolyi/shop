"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { PersonIcon, ChevronDownIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import Image from "next/image";

/**
 * User menu component for authenticated users
 * Shows user info and logout option
 */
export default function UserMenu() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      setIsOpen(false);
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* Menu Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-vd-soft/30 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 rounded-full bg-vd-accent flex items-center justify-center text-white">
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={user.firstName}
              width={32}
              height={32}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <PersonIcon size={16} />
          )}
        </div>
        <ChevronDownIcon
          size={16}
          className={cn(
            "text-vd-muted transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-vd-border/20 py-2 z-50">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-vd-border/20">
            <p className="font-medium text-vd-text">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-vd-muted truncate">{user.email}</p>
            {!user.isEmailVerified && (
              <p className="text-xs text-yellow-600 mt-1">Email not verified</p>
            )}
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button
              onClick={() => {
                setIsOpen(false);
                router.push("/profile");
              }}
              className="w-full text-left px-4 py-2 text-sm text-vd-text hover:bg-vd-soft/30 transition-colors"
            >
              Profile
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                router.push("/orders");
              }}
              className="w-full text-left px-4 py-2 text-sm text-vd-text hover:bg-vd-soft/30 transition-colors"
            >
              My Orders
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                router.push("/settings");
              }}
              className="w-full text-left px-4 py-2 text-sm text-vd-text hover:bg-vd-soft/30 transition-colors"
            >
              Settings
            </button>
          </div>

          {/* Logout */}
          <div className="border-t border-vd-border/20 pt-1">
            <button
              onClick={handleLogout}
              disabled={logout.isPending}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              {logout.isPending ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
