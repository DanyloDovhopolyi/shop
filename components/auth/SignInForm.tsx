"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Button, Input, Form } from "@/components/ui";
import { MailIcon, EyeIcon, EyeOffIcon } from "@/components/icons";
import { useAuth } from "@/contexts/AuthContext";
import { ApiError } from "@/lib/api";
import type { LoginDto } from "@/types/auth";

interface SignInFormProps {
  onSuccess?: () => void;
}

export default function SignInForm({ onSuccess }: SignInFormProps) {
  const t = useTranslations("auth");
  const router = useRouter();
  const { login } = useAuth();

  const [formData, setFormData] = useState<LoginDto>({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await login.mutateAsync(formData);
      onSuccess?.();
      router.push("/");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError(t("errors.unknown"));
      }
    }
  };

  const handleChange = (field: keyof LoginDto, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  return (
    <Form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-vd-text"
        >
          {t("fields.email")}
        </label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder={t("placeholders.email")}
          icon={<MailIcon size={20} />}
          required
          autoComplete="email"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-vd-text"
        >
          {t("fields.password")}
        </label>
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          placeholder={t("placeholders.password")}
          icon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-vd-muted hover:text-vd-text transition-colors"
              aria-label={showPassword ? t("hidePassword") : t("showPassword")}
            >
              {showPassword ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          }
          required
          autoComplete="current-password"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={login.isPending}
        className="w-full"
      >
        {login.isPending ? t("signingIn") : t("signIn")}
      </Button>
    </Form>
  );
}
