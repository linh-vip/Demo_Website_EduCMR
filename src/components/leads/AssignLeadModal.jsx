import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, X } from "lucide-react";
import { SALES_TEAM_MEMBERS } from "../../data/mockTasksData";

export function AssignLeadModal({ lead, onClose, onConfirm }) {
  const [assigneeId, setAssigneeId] = useState(SALES_TEAM_MEMBERS[0].id);
  const [note, setNote] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    setAssigneeId(lead.assigneeId || SALES_TEAM_MEMBERS[0].id);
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
    onConfirm(lead.id, { assigneeId, note });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assign-lead-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="assign-lead-title" className="text-[15.5px] font-bold text-slate-900">
              Chia / Điều chuyển Lead cho Sales
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {lead.fullName} ({lead.phone}) &bull; Hiện tại: {lead.assigneeName}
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
            <label htmlFor="assign-sales-select" className="text-[12.5px] font-semibold text-slate-900">
              Chọn nhân viên Sales phụ trách mới
            </label>
            <select
              ref={selectRef}
              id="assign-sales-select"
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {SALES_TEAM_MEMBERS.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-lead-note" className="text-[12.5px] font-semibold text-slate-900">
              Ghi chú bàn giao (tuỳ chọn)
            </label>
            <textarea
              id="assign-lead-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Bàn giao Sales hỗ trợ tư vấn chuyên sâu lộ trình Fullstack..."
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
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              <ArrowLeftRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xác nhận điều chuyển</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
