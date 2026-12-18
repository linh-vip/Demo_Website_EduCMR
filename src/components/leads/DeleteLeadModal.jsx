import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";

export function DeleteLeadModal({
  lead,
  requireDeleteReason = true,
  onClose,
  onConfirm,
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const reasonRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    setReason("");
    setError("");

    const frame = window.requestAnimationFrame(() => {
      reasonRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lead, onClose]);

  if (!lead) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (requireDeleteReason && reason.trim().length < 3) {
      setError("Vui lòng nhập lý do xóa hồ sơ (tối thiểu 3 ký tự).");
      return;
    }
    const deleted = onConfirm(lead.id, reason);
    if (deleted !== false) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in w-full max-w-[460px] rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-200 bg-pink-50 text-[#EC4899]"
            >
              <AlertTriangle className="h-5 w-5" strokeWidth={2} />
            </span>
            <div>
              <h2 id="delete-lead-modal-title" className="text-base font-semibold text-slate-900">
                Xác nhận xóa vĩnh viễn hồ sơ
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Thao tác sẽ đồng bộ xóa trên Phễu tuyển sinh và lưu vết Nhật ký hệ thống
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 p-6">
          <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-3.5 text-sm">
            <div className="font-semibold text-slate-900">{lead.fullName}</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-slate-600 tabular-nums">
              SĐT: {lead.phone} &bull; {lead.trackInterest}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="delete-lead-reason" className="text-xs font-medium text-slate-700">
              Lý do xóa hồ sơ{" "}
              {requireDeleteReason ? (
                <span className="text-red-600">*</span>
              ) : (
                <span className="text-slate-400">(tuỳ chọn)</span>
              )}
            </label>
            <textarea
              ref={reasonRef}
              id="delete-lead-reason"
              rows={3}
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError("");
              }}
              placeholder="Ví dụ: Trùng số điện thoại đã đăng ký hoặc dữ liệu spam từ biểu mẫu..."
              aria-invalid={Boolean(error)}
              className={`w-full resize-y rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#EC4899] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#DB2777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] active:scale-[0.97] sm:w-auto"
            >
              <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xóa vĩnh viễn</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
