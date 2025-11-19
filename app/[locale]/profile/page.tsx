"use client";

import { ProtectedRoute } from "@/components/auth";
import { Header } from "@/components/layout";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Protected profile page example
 * Only accessible to authenticated users
 */
export default function ProfilePage() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout.mutateAsync();
  };

  return (
    <ProtectedRoute>
      <Header />
      <main className="min-h-screen bg-vd-bg pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-vd-border/20 shadow-vd-soft p-8">
            <h1 className="text-3xl font-heading font-bold text-vd-text mb-6">
              Profile
            </h1>

            {user && (
              <div className="space-y-6">
                {/* User Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      First Name
                    </label>
                    <p className="text-lg text-vd-text">{user.firstName}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      Last Name
                    </label>
                    <p className="text-lg text-vd-text">{user.lastName}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      Email
                    </label>
                    <p className="text-lg text-vd-text">{user.email}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      Provider
                    </label>
                    <p className="text-lg text-vd-text capitalize">
                      {user.provider}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      Email Status
                    </label>
                    <p className="text-lg text-vd-text">
                      {user.isEmailVerified ? (
                        <span className="text-green-600">✓ Verified</span>
                      ) : (
                        <span className="text-yellow-600">⚠ Not Verified</span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vd-muted mb-1">
                      User ID
                    </label>
                    <p className="text-sm text-vd-muted font-mono truncate">
                      {user.id}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 border-t border-vd-border/20">
                  <button
                    onClick={handleLogout}
                    disabled={logout.isPending}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    {logout.isPending ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
