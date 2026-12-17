import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Check, X } from "lucide-react";
import { CALL_OUTCOME_OPTIONS, TASK_TYPE_OPTIONS } from "../../data/mockTasksData";

export function CompleteTaskModal({ task, onClose, onConfirm }) {
  const [callOutcome, setCallOutcome] = useState(CALL_OUTCOME_OPTIONS[0]);
  const [note, setNote] = useState("");
  const [createNextFollowUp, setCreateNextFollowUp] = useState(false);
  const [nextDate, setNextDate] = useState("2026-12-17");
  const [nextTime, setNextTime] = useState("15:00");
  const [nextTaskType, setNextTaskType] = useState("Chăm sóc sau học thử");
  const [nextTaskText, setNextTaskText] = useState("");
  const [errors, setErrors] = useState({});

  const noteRef = useRef(null);

  useEffect(() => {
    if (!task) {
      return undefined;
    }
    setCallOutcome(CALL_OUTCOME_OPTIONS[0]);
    setNote("");
    setCreateNextFollowUp(false);
    setNextDate("2026-12-17");
    setNextTime("15:00");
    setNextTaskType("Chăm sóc sau học thử");
    setNextTaskText(`Gọi lại trao đổi lộ trình với ${task.studentName}`);
    setErrors({});

    const frame = window.requestAnimationFrame(() => {
      noteRef.current?.focus();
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
    if (createNextFollowUp) {
      const nextErrors = {};
      if (!nextDate) {
        nextErrors.nextDate = "Vui lòng chọn ngày hẹn kế tiếp.";
      }
      if (!nextTime) {
        nextErrors.nextTime = "Vui lòng chọn giờ hẹn kế tiếp.";
      }
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }
    }

    onConfirm(task.id, {
      callOutcome,
      note,
      nextFollowUp: createNextFollowUp
        ? {
            dueDate: nextDate,
            time: nextTime,
            taskType: nextTaskType,
            taskText: nextTaskText,
            urgent: false,
          }
        : null,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="complete-task-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="complete-task-title" className="text-base font-semibold text-slate-800">
              Hoàn thành &amp; Ghi nhận kết quả Follow-up
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {task.studentName} ({task.phone}) &bull; {task.trackInterest}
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
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{task.taskType}:</span>{" "}
            {task.taskText}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="complete-call-outcome"
              className="text-xs font-medium text-slate-700"
            >
              Kết quả cuộc gọi / xử lý
            </label>
            <select
              id="complete-call-outcome"
              value={callOutcome}
              onChange={(e) => setCallOutcome(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              {CALL_OUTCOME_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="complete-task-note"
              className="text-xs font-medium text-slate-700"
            >
              Ghi chú chi tiết trao đổi
            </label>
            <textarea
              ref={noteRef}
              id="complete-task-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Học viên quan tâm lộ trình Fullstack buổi tối, hẹn học thử thứ 5..."
              className="min-h-[80px] w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
          </div>

          {/* Auto-create next follow-up option */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <label htmlFor="complete-task-next-followup" className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800">
              <input
                id="complete-task-next-followup"
                name="createNextFollowUp"
                type="checkbox"
                checked={createNextFollowUp}
                onChange={(e) => setCreateNextFollowUp(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
              />
              <CalendarPlus className="h-4 w-4 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lịch hẹn chăm sóc lần tiếp theo</span>
            </label>

            {createNextFollowUp && (
              <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-200 pt-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="next-followup-date"
                    className="text-xs font-medium text-slate-700"
                  >
                    Ngày hẹn tiếp theo <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="next-followup-date"
                    type="date"
                    value={nextDate}
                    onChange={(e) => {
                      setNextDate(e.target.value);
                      setErrors((prev) => ({ ...prev, nextDate: "" }));
                    }}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                  {errors.nextDate && (
                    <span className="text-xs font-medium text-red-600" aria-live="polite">
                      {errors.nextDate}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="next-followup-time"
                    className="text-xs font-medium text-slate-700"
                  >
                    Giờ hẹn <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="next-followup-time"
                    type="time"
                    value={nextTime}
                    onChange={(e) => {
                      setNextTime(e.target.value);
                      setErrors((prev) => ({ ...prev, nextTime: "" }));
                    }}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                  {errors.nextTime && (
                    <span className="text-xs font-medium text-red-600" aria-live="polite">
                      {errors.nextTime}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label
                    htmlFor="next-followup-type"
                    className="text-xs font-medium text-slate-700"
                  >
                    Loại nghiệp vụ lần kế tiếp
                  </label>
                  <select
                    id="next-followup-type"
                    value={nextTaskType}
                    onChange={(e) => setNextTaskType(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  >
                    {TASK_TYPE_OPTIONS.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label
                    htmlFor="next-followup-text"
                    className="text-xs font-medium text-slate-700"
                  >
                    Nội dung nhắc việc lần kế tiếp
                  </label>
                  <input
                    id="next-followup-text"
                    type="text"
                    value={nextTaskText}
                    onChange={(e) => setNextTaskText(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:scale-[0.97] sm:w-auto"
            >
              <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              <span>Xác nhận hoàn thành</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
