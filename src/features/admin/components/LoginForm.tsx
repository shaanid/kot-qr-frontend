"use client";

import { useActionState, useCallback, useState } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Toast } from "@/components/ui/Toast";
import { login } from "../auth/actions";
import type { LoginState } from "../auth/types";

const initialState: LoginState = { remember: true };

type Field = "email" | "password";

const inputBase =
  "w-full rounded-lg border bg-white py-2.5 text-sm text-[#0f293a] placeholder:text-slate-400 transition focus:outline-none focus:ring-4";
const inputOk =
  "border-slate-300 hover:border-slate-400 focus:border-[#0f766e] focus:ring-teal-600/10";
const inputInvalid =
  "border-rose-400 hover:border-rose-500 focus:border-rose-500 focus:ring-rose-500/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function LoginForm() {
  const [state, formAction, isSubmitting] = useActionState(login, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  // Each failed attempt returns a fresh state object, so a repeated error
  // shows again even when the message is identical.
  const [dismissedState, setDismissedState] = useState<LoginState | null>(null);
  const showError =
    !!state.error && !isSubmitting && !statusMessage && dismissedState !== state;

  const dismissError = useCallback(
    () => setDismissedState(state),
    [state]
  );
  const dismissStatus = useCallback(() => setStatusMessage(null), []);

  // A field's error clears as soon as the user edits that field.
  const [editedAfter, setEditedAfter] = useState<
    Partial<Record<Field, LoginState>>
  >({});
  const fieldError = (field: Field) =>
    editedAfter[field] === state ? undefined : state.fieldErrors?.[field];
  const emailError = fieldError("email");
  const passwordError = fieldError("password");

  function markEdited(field: Field) {
    if (state.fieldErrors?.[field] && editedAfter[field] !== state) {
      setEditedAfter((prev) => ({ ...prev, [field]: state }));
    }
  }

  function handleForgotPassword() {
    setStatusMessage(
      "Contact your restaurant owner or system administrator to reset your manager credentials."
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={() => setStatusMessage(null)}
      noValidate
      className="space-y-5"
    >
      {showError && (
        <Toast
          message={state.error!}
          title="Sign-in failed"
          variant="error"
          onDismiss={dismissError}
        />
      )}

      {statusMessage && (
        <Toast
          message={statusMessage}
          title="Password reset"
          variant="success"
          duration={7000}
          onDismiss={dismissStatus}
        />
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
          defaultValue={state.email}
          placeholder="you@restaurant.com"
          onChange={() => markEdited("email")}
          aria-invalid={!!emailError}
          aria-describedby={emailError ? "admin-email-error" : undefined}
          className={`mt-1.5 px-3.5 ${inputBase} ${emailError ? inputInvalid : inputOk}`}
        />
        <FieldError id="admin-email-error" message={emailError} />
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
            placeholder="••••••••"
            onChange={() => markEdited("password")}
            aria-invalid={!!passwordError}
            aria-describedby={passwordError ? "admin-password-error" : undefined}
            className={`pl-3.5 pr-11 ${inputBase} ${passwordError ? inputInvalid : inputOk}`}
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
        <FieldError id="admin-password-error" message={passwordError} />
      </div>

      <div className="flex items-center justify-between pt-0.5 text-xs">
        <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-600 select-none">
          <input
            type="checkbox"
            name="remember"
            defaultChecked={state.remember}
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
