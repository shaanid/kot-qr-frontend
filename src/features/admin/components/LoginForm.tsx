"use client";

import { type FormEvent, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberTerminal, setRememberTerminal] = useState(true);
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
      `Credentials validated for ${trimmedEmail}. Connect your auth API endpoint to complete sign-in.`
    );
  }

  function handleForgotPassword() {
    setError(null);
    setStatusMessage(
      "Contact your restaurant owner or system administrator to reset your manager credentials."
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
          htmlFor="admin-email"
          className="text-sm font-medium text-[#0f293a]"
        >
          Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@restaurant.com"
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-400 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-600/10"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="text-sm font-medium text-[#0f293a]"
        >
          Password
        </label>
        <div className="relative mt-1.5">
          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 text-sm text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-400 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-600/10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-[#0f293a]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-0.5 text-xs">
        <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-600 select-none">
          <input
            type="checkbox"
            checked={rememberTerminal}
            onChange={(e) => setRememberTerminal(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 text-[#0f766e] accent-[#0f766e] focus:ring-teal-500/20"
          />
          Keep me signed in
        </label>
        <button
          type="button"
          onClick={handleForgotPassword}
          className="font-medium text-[#0f766e] transition hover:text-[#115e59]"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#115e59] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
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
            Sign in
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
