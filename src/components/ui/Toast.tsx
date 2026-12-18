"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

type ToastVariant = "error" | "success";

type ToastProps = {
  message: string;
  /** Bold first line. Defaults to a title that suits the variant. */
  title?: string;
  variant?: ToastVariant;
  /** Auto-dismiss after this many ms. Pass 0 to keep it open. */
  duration?: number;
  onDismiss: () => void;
};

const styles: Record<
  ToastVariant,
  {
    icon: typeof AlertCircle;
    title: string;
    iconClass: string;
    borderClass: string;
    barClass: string;
  }
> = {
  error: {
    icon: AlertCircle,
    title: "Something went wrong",
    iconClass: "bg-rose-50 text-rose-600",
    borderClass: "border-rose-300",
    barClass: "bg-rose-500/40",
  },
  success: {
    icon: CheckCircle2,
    title: "Done",
    iconClass: "bg-teal-50 text-[#0f766e]",
    borderClass: "border-teal-300",
    barClass: "bg-[#0f766e]/40",
  },
};

export function Toast({
  message,
  title,
  variant = "error",
  duration = 5000,
  onDismiss,
}: ToastProps) {
  useEffect(() => {
    if (!duration) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  const style = styles[variant];
  const Icon = style.icon;

  return (
    <div
      aria-live={variant === "error" ? "assertive" : "polite"}
      className="pointer-events-none fixed inset-x-4 top-4 z-50 flex justify-end sm:inset-x-auto sm:right-6 sm:top-6"
    >
      <div
        role={variant === "error" ? "alert" : "status"}
        className={`animate-toast-in pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-md border bg-white ${style.borderClass} shadow-[0_1px_2px_rgba(15,41,58,0.06),0_10px_24px_-12px_rgba(15,41,58,0.22)]`}
      >
        <div className="flex items-start gap-3 py-3 pl-3.5 pr-2.5">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${style.iconClass}`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1 pt-px">
            <p className="text-[13px] font-semibold leading-5 text-[#0f293a]">
              {title ?? style.title}
            </p>
            <p className="mt-0.5 text-[13px] leading-5 text-slate-600">
              {message}
            </p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition hover:bg-slate-100 hover:text-[#0f293a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/30"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        {duration > 0 && (
          <span
            aria-hidden
            className={`animate-toast-timer absolute bottom-0 left-0 h-[2px] w-full origin-left ${style.barClass}`}
            style={{ animationDuration: `${duration}ms` }}
          />
        )}
      </div>
    </div>
  );
}
