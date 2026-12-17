import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";

export function AssignLeadModal({ lead, onClose, onConfirm }) {
  const { salesTeamMembers } = useRole();
  const [assigneeId, setAssigneeId] = useState(salesTeamMembers[0]?.id || "sales-tuan");
  const [note, setNote] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    setAssigneeId(lead.assigneeId || salesTeamMembers[0]?.id || "sales-tuan");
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
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="assign-lead-title" className="text-base font-semibold text-slate-800">
              Chia / Điều chuyển Lead cho Sales
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {lead.fullName} ({lead.phone}) &bull; Hiện tại: {lead.assigneeName}
            </p>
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

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-sales-select" className="text-xs font-medium text-slate-700">
              Chọn nhân viên Sales phụ trách mới
            </label>
            <select
              ref={selectRef}
              id="assign-sales-select"
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              {salesTeamMembers.map((member) => (
                <option
                  key={member.id}
                  value={member.id}
                  disabled={member.status === "locked"}
                >
                  {member.name}
                  {member.status === "locked" ? " (Đã khóa)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-lead-note" className="text-xs font-medium text-slate-700">
              Ghi chú bàn giao (tuỳ chọn)
            </label>
            <textarea
              id="assign-lead-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Bàn giao Sales hỗ trợ tư vấn chuyên sâu lộ trình Fullstack..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto"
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
