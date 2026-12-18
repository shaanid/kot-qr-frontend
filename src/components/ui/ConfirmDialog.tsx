"use client";

import { useEffect, useId, useRef, useTransition } from "react";
import { Loader2, X, type LucideIcon } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  /** Runs on confirm (e.g. a Server Action). The dialog stays open, busy, until it settles. */
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel: string;
  /** Shown on the confirm button while onConfirm runs. */
  pendingLabel?: string;
  cancelLabel?: string;
  icon?: LucideIcon;
  tone?: "danger" | "default";
  /** Optional context shown between the text and the actions. */
  children?: React.ReactNode;
}

const tones = {
  danger: {
    ring: "bg-rose-50 ring-rose-100/70",
    tile: "bg-white text-rose-600 ring-rose-200/80",
    button:
      "bg-rose-600 shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_6px_16px_-6px_rgba(225,29,72,0.55)] hover:bg-rose-700 focus-visible:outline-rose-600",
  },
  default: {
    ring: "bg-teal-50 ring-teal-100/70",
    tile: "bg-white text-[#0f766e] ring-teal-200/80",
    button:
      "bg-[#0f766e] shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_6px_16px_-6px_rgba(15,118,110,0.55)] hover:bg-[#0d6560] focus-visible:outline-[#0f766e]",
  },
};

/**
 * Modal confirmation built on the native <dialog>: the browser provides the
 * focus trap, Esc to close, inert background and top-layer stacking.
 * Clicking the backdrop cancels. While busy it can't be dismissed.
 */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  pendingLabel = confirmLabel,
  cancelLabel = "Cancel",
  icon: Icon,
  tone = "default",
  children,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  const titleId = useId();
  const descId = useId();
  const t = tones[tone];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const confirm = () => startTransition(async () => onConfirm());

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={onClose}
      onCancel={(e) => pending && e.preventDefault()}
      onClick={(e) => {
        // The dialog element itself is only hit on the backdrop.
        if (e.target === e.currentTarget && !pending) onClose();
      }}
      className="animate-dialog-in fixed inset-0 m-auto h-fit w-[calc(100%-2rem)] max-w-[380px] overflow-hidden rounded-lg border border-slate-200/80 bg-white p-0 text-[#0f293a] shadow-[0_30px_70px_-20px_rgba(15,41,58,0.45),0_0_0_1px_rgba(15,41,58,0.03)] backdrop:bg-[#0f293a]/45 backdrop:backdrop-blur-[3px]"
    >
      <div className="relative px-6 pt-7 pb-6 text-center">
        <button
          type="button"
          aria-label="Close"
          disabled={pending}
          onClick={onClose}
          className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:opacity-40"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        {Icon && (
          <span
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ring-8 ${t.ring}`}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full shadow-sm ring-1 ${t.tile}`}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
            </span>
          </span>
        )}

        <h2 id={titleId} className="mt-5 text-[17px] font-semibold tracking-tight">
          {title}
        </h2>
        <p
          id={descId}
          className="mx-auto mt-1.5 max-w-[280px] text-[13px] leading-relaxed text-slate-500"
        >
          {description}
        </p>

        {children && <div className="mt-5 text-left">{children}</div>}
      </div>

      <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
        <button
          type="button"
          autoFocus
          disabled={pending}
          onClick={onClose}
          className="h-10 rounded-md border border-slate-200 bg-white text-[13px] font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,41,58,0.05)] transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          disabled={pending}
          aria-busy={pending}
          onClick={confirm}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-md text-[13px] font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-80 ${t.button}`}
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {pending ? pendingLabel : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
