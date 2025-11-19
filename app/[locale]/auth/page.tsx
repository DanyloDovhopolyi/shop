"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SignInForm, SignUpForm } from "@/components/auth";
import { Header } from "@/components/layout";
import { cn } from "@/lib/utils";

type AuthTab = "signin" | "signup";

/**
 * Authentication page
 * Provides tab-based interface for sign in and sign up
 */
export default function AuthPage() {
  const t = useTranslations("auth");
  const [activeTab, setActiveTab] = useState<AuthTab>("signin");

  return (
    <>
      <Header />
      <main className="min-h-screen bg-vd-bg pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            {/* Auth Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-vd-border/20 shadow-vd-soft overflow-hidden">
              {/* Tab Header */}
              <div className="flex border-b border-vd-border/20">
                <button
                  onClick={() => setActiveTab("signin")}
                  className={cn(
                    "flex-1 py-4 px-6 text-center font-medium transition-all",
                    activeTab === "signin"
                      ? "bg-white text-vd-text border-b-2 border-vd-accent"
                      : "text-vd-muted hover:text-vd-text hover:bg-vd-soft/30"
                  )}
                  aria-selected={activeTab === "signin"}
                  role="tab"
                >
                  {t("signIn")}
                </button>
                <button
                  onClick={() => setActiveTab("signup")}
                  className={cn(
                    "flex-1 py-4 px-6 text-center font-medium transition-all",
                    activeTab === "signup"
                      ? "bg-white text-vd-text border-b-2 border-vd-accent"
                      : "text-vd-muted hover:text-vd-text hover:bg-vd-soft/30"
                  )}
                  aria-selected={activeTab === "signup"}
                  role="tab"
                >
                  {t("signUp")}
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6 sm:p-8" role="tabpanel">
                {/* Heading */}
                <div className="mb-6 text-center">
                  <h1 className="text-2xl font-heading font-bold text-vd-text mb-2">
                    {activeTab === "signin"
                      ? t("welcomeBack")
                      : t("createAccount")}
                  </h1>
                  <p className="text-sm text-vd-muted">
                    {activeTab === "signin"
                      ? t("signInDescription")
                      : t("signUpDescription")}
                  </p>
                </div>

                {/* Form */}
                {activeTab === "signin" ? <SignInForm /> : <SignUpForm />}

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-vd-border/20"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-vd-muted">
                      {t("orContinueWith")}
                    </span>
                  </div>
                </div>

                {/* Social Login (Future feature) */}
                <div className="text-center text-sm text-vd-muted">
                  {t("socialLoginComingSoon")}
                </div>
              </div>

              {/* Footer */}
              <div className="bg-vd-soft/30 px-6 py-4 text-center text-sm text-vd-muted border-t border-vd-border/20">
                {activeTab === "signin" ? (
                  <p>
                    {t("noAccount")}{" "}
                    <button
                      onClick={() => setActiveTab("signup")}
                      className="text-vd-accent hover:text-vd-accent-light font-medium transition-colors"
                    >
                      {t("signUp")}
                    </button>
                  </p>
                ) : (
                  <p>
                    {t("haveAccount")}{" "}
                    <button
                      onClick={() => setActiveTab("signin")}
                      className="text-vd-accent hover:text-vd-accent-light font-medium transition-colors"
                    >
                      {t("signIn")}
                    </button>
                  </p>
                )}
              </div>
            </div>

            {/* Privacy Notice */}
            <p className="text-xs text-center text-vd-muted mt-6">
              {t("privacyNotice")}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
