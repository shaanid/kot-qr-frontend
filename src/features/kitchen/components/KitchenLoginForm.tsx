"use client";

import { type FormEvent, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";

export function KitchenLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepActive, setKeepActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setIsSubmitting(false);

    setStatusMessage(
      `Credentials validated for ${trimmedEmail}. Connect your KDS auth API endpoint to complete sign-in.`
    );
  }

  function handleForgotPassword() {
    setError(null);
    setStatusMessage(
      "Contact your Head Chef or Admin Portal manager to reset your kitchen credentials."
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800"
        >
          {error}
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs font-medium leading-5 text-[#115e59]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="kitchen-email"
          className="mb-1.5 block text-xs font-semibold text-[#0f293a]"
        >
          Email
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="kitchen-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="chef@restaurant.com"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-300 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-500/10"
          />
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="kitchen-password"
            className="block text-xs font-semibold text-[#0f293a]"
          >
            Password
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-xs font-medium text-[#0f766e] transition hover:text-[#115e59]"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="kitchen-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-11 text-sm text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-300 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-500/10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-[#0f293a]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="pt-0.5 text-xs">
        <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-600 select-none">
          <input
            type="checkbox"
            checked={keepActive}
            onChange={(e) => setKeepActive(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 text-[#0f766e] accent-[#0f766e] focus:ring-teal-500/20"
          />
          Keep display active during shift
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(15,118,110,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#115e59] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <span
              aria-hidden
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            />
            Signing in...
          </>
        ) : (
          <>
            Open Kitchen Display
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
