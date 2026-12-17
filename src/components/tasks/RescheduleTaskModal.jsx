import { useEffect, useRef, useState } from "react";
import { CalendarClock, X } from "lucide-react";
import { formatDueDateLabel, TODAY_DATE } from "../../data/mockTasksData";

const QUICK_PRESETS = [
  { label: "Hôm nay 17:00", dueDate: TODAY_DATE, time: "17:00" },
  { label: "Ngày mai 09:30", dueDate: "2026-12-17", time: "09:30" },
  { label: "18/12 lúc 14:00", dueDate: "2026-12-18", time: "14:00" },
];

export function RescheduleTaskModal({ task, onClose, onConfirm }) {
  const [dueDate, setDueDate] = useState(TODAY_DATE);
  const [time, setTime] = useState("16:30");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const dateInputRef = useRef(null);

  useEffect(() => {
    if (!task) {
      return undefined;
    }
    setDueDate(task.dueDate < TODAY_DATE ? TODAY_DATE : task.dueDate);
    setTime(task.time || "16:30");
    setNote(task.note || "");
    setError("");

    const frame = window.requestAnimationFrame(() => {
      dateInputRef.current?.focus();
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
  }, [task, onClose]);

  if (!task) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!dueDate || !time) {
      setError("Vui lòng chọn đầy đủ ngày và giờ hẹn mới.");
      return;
    }
    onConfirm(task.id, { dueDate, time, note });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reschedule-task-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="reschedule-task-title" className="text-base font-semibold text-slate-800">
              Dời lịch hẹn Follow-up
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
              {task.studentName} &bull; Lịch cũ: {formatDueDateLabel(task.dueDate)} lúc {task.time}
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

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6" noValidate>
          <div>
            <span className="text-xs font-medium text-slate-600">Chọn nhanh khung giờ</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setDueDate(preset.dueDate);
                    setTime(preset.time);
                    setError("");
                  }}
                  className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-[#06B6D4] hover:bg-cyan-50 hover:text-[#0891B2] focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="reschedule-date"
                className="text-xs font-medium text-slate-700"
              >
                Ngày hẹn mới <span className="text-red-600">*</span>
              </label>
              <input
                ref={dateInputRef}
                id="reschedule-date"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  setError("");
                }}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="reschedule-time"
                className="text-xs font-medium text-slate-700"
              >
                Giờ hẹn mới <span className="text-red-600">*</span>
              </label>
              <input
                id="reschedule-time"
                type="time"
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  setError("");
                }}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>
          </div>

          {error && (
            <span className="text-xs font-medium text-red-600" aria-live="polite">
              {error}
            </span>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reschedule-note"
              className="text-xs font-medium text-slate-700"
            >
              Lý do dời lịch (tuỳ chọn)
            </label>
            <input
              id="reschedule-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Học viên bận họp, hẹn gọi lại vào chiều mai"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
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
              <CalendarClock className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Lưu lịch mới</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
