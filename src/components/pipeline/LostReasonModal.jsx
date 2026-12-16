import { useEffect, useRef, useState } from "react";
import { ArchiveX, X } from "lucide-react";
import { LOST_REASONS } from "../../data/mockLeadsData";

export function LostReasonModal({ lead, onClose, onConfirm }) {
  const [decisionType, setDecisionType] = useState("Bảo lưu");
  const [reason, setReason] = useState(LOST_REASONS[0]);
  const [note, setNote] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    setDecisionType("Bảo lưu");
    setReason(LOST_REASONS[0]);
    setNote("");

    const frame = window.requestAnimationFrame(() => {
      selectRef.current?.focus();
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
    onConfirm(lead.id, { decisionType, reason, note });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lost-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="lost-modal-title" className="text-[15.5px] font-bold text-slate-900">
              Ghi nhận lý do Từ chối / Bảo lưu
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {lead.fullName} ({lead.phone}) &bull; Chuyển khỏi phễu đang xử lý
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]">
          <div className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-semibold text-slate-900">
              Phân loại trạng thái dừng
            </span>
            <div className="grid grid-cols-2 gap-2">
              {["Bảo lưu", "Từ chối"].map((type) => {
                const isSelected = decisionType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setDecisionType(type)}
                    className={`min-h-10 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? "border-red-600 bg-red-50 text-red-700"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lost-reason-select" className="text-[12.5px] font-semibold text-slate-900">
              Lý do chính
            </label>
            <select
              ref={selectRef}
              id="lost-reason-select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {LOST_REASONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lost-detail-note" className="text-[12.5px] font-semibold text-slate-900">
              Chi tiết trao đổi (tuỳ chọn)
            </label>
            <textarea
              id="lost-detail-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Học viên bận dự án cuối năm, hẹn liên hệ lại vào tháng 01/2027..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              <ArchiveX className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xác nhận {decisionType}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
