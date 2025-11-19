"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Button, Input, Form } from "@/components/ui";
import { MailIcon, PersonIcon, EyeIcon, EyeOffIcon } from "@/components/icons";
import { useAuth } from "@/contexts/AuthContext";
import { ApiError } from "@/lib/api";
import type { RegisterDto } from "@/types/auth";

interface SignUpFormProps {
  onSuccess?: () => void;
}

export default function SignUpForm({ onSuccess }: SignUpFormProps) {
  const t = useTranslations("auth");
  const router = useRouter();
  const { register } = useAuth();

  const [formData, setFormData] = useState<RegisterDto>({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError(t("errors.passwordTooShort"));
      return;
    }

    try {
      await register.mutateAsync(formData);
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

  const handleChange = (field: keyof RegisterDto, value: string) => {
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-vd-text"
          >
            {t("fields.firstName")}
          </label>
          <Input
            id="firstName"
            type="text"
            value={formData.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            placeholder={t("placeholders.firstName")}
            icon={<PersonIcon size={20} />}
            required
            autoComplete="given-name"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-vd-text"
          >
            {t("fields.lastName")}
          </label>
          <Input
            id="lastName"
            type="text"
            value={formData.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            placeholder={t("placeholders.lastName")}
            icon={<PersonIcon size={20} />}
            required
            autoComplete="family-name"
          />
        </div>
      </div>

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
          autoComplete="new-password"
          minLength={8}
        />
        <p className="text-xs text-vd-muted">{t("passwordHint")}</p>
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={register.isPending}
        className="w-full"
      >
        {register.isPending ? t("signingUp") : t("signUp")}
      </Button>
    </Form>
  );
}
