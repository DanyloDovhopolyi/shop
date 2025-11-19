"use client";

import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui";
import { PersonIcon } from "@/components/icons";
import { UserMenu } from "@/components/auth";
import { useAuth } from "@/contexts/AuthContext";

export default function HeaderClient() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <UserMenu />;
  }

  return (
    <Link href="/auth">
      <Button variant="icon" aria-label="Account">
        <PersonIcon size={20} />
      </Button>
    </Link>
  );
}
