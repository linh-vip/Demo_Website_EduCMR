import { CheckCircle2, Info, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";

export function ToastNotification() {
  const { toasts, dismissToast } = useRole();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 left-4 z-[80] flex flex-col gap-2.5 sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-[380px]"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.variant === "success";
        return (
          <div
            key={toast.id}
            role="status"
            className="animate-toast-in pointer-events-auto flex items-start gap-2.5 rounded-[10px] border border-white/15 bg-[#0F172A] px-3.5 py-3 text-[13px] leading-snug text-white shadow-xl"
          >
            {isSuccess ? (
              <CheckCircle2
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-green-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <Info
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold text-white">{toast.title}</div>
              {toast.message && (
                <div className="mt-0.5 text-xs text-slate-300">{toast.message}</div>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Đóng thông báo"
              className="-mr-1 -mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
