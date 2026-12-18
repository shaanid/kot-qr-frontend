"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { type AdminUser, ROLE_META, type UserRole } from "./data";

export type FormValues = Omit<AdminUser, "id" | "createdAt"> & {
  password: string;
};

interface FormProps {
  open: boolean;
  user: AdminUser | null; // null = create
  existingEmails: string[];
  onClose: () => void;
  onSubmit: (values: FormValues) => void;
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0f293a] placeholder:text-slate-400 transition hover:border-slate-300 focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-teal-500/10";

export function Form({
  open,
  user,
  existingEmails,
  onClose,
  onSubmit,
}: FormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      className="m-auto w-[min(460px,calc(100vw-2rem))] rounded-xl bg-white p-0 text-[#0f293a] shadow-[0_30px_80px_-20px_rgba(15,41,58,0.35)] backdrop:bg-[#0f293a]/30 backdrop:backdrop-blur-sm"
    >
      {open && (
        <FormBody
          key={user?.id ?? "new"}
          user={user}
          existingEmails={existingEmails}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </dialog>
  );
}

function FormBody({
  user,
  existingEmails,
  onClose,
  onSubmit,
}: Omit<FormProps, "open">) {
  const isEdit = user !== null;
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState<UserRole>(user?.role ?? "staff");
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(user?.isActive ?? true);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!name.trim()) return setError("Name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail))
      return setError("Please enter a valid email address.");
    if (
      existingEmails.includes(trimmedEmail) &&
      trimmedEmail !== user?.email.toLowerCase()
    )
      return setError("A user with this email already exists.");
    if (!isEdit && password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (isEdit && password && password.length < 6)
      return setError("New password must be at least 6 characters.");

    onSubmit({ name: name.trim(), email: trimmedEmail, role, isActive, password });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold tracking-tight">
            {isEdit ? "Edit user" : "Add user"}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {isEdit
              ? "Update account details and access."
              : "Create a login for an admin, kitchen or floor staff member."}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-[#0f293a]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4 px-6 py-5">
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800"
          >
            {error}
          </div>
        )}

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-slate-600">
            Full name
          </span>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aisha Khan"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-slate-600">
            Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@restaurant.com"
            className={inputClass}
          />
        </label>

        <fieldset>
          <legend className="mb-1.5 text-xs font-medium text-slate-600">
            Role
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(ROLE_META) as UserRole[]).map((r) => (
              <label
                key={r}
                title={ROLE_META[r].description}
                className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-xs font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal-500/20 ${
                  role === r
                    ? "border-[#0f293a] bg-[#0f293a] text-white"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={() => setRole(r)}
                  className="sr-only"
                />
                {ROLE_META[r].label}
              </label>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            {ROLE_META[role].description}
          </p>
        </fieldset>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-slate-600">
            {isEdit ? "New password" : "Password"}
          </span>
          <input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={isEdit ? "Leave blank to keep current" : "At least 6 characters"}
            className={inputClass}
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3.5 py-3">
          <span>
            <span className="block text-sm font-medium">Active</span>
            <span className="block text-[11px] text-slate-500">
              Inactive users can&apos;t sign in.
            </span>
          </span>
          <input
            type="checkbox"
            role="switch"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="peer sr-only"
          />
          <span className="relative h-5 w-9 rounded-full bg-slate-200 transition peer-checked:bg-[#0f766e] peer-focus-visible:ring-4 peer-focus-visible:ring-teal-500/20 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-4" />
        </label>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-[#0f293a] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0f766e]"
        >
          {isEdit ? "Save changes" : "Create user"}
        </button>
      </div>
    </form>
  );
}
