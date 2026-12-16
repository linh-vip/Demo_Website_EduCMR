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
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="complete-task-title" className="text-[15.5px] font-bold text-slate-900">
              Hoàn thành &amp; Ghi nhận kết quả Follow-up
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {task.studentName} ({task.phone}) &bull; {task.trackInterest}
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

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]" noValidate>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[13px] text-slate-600">
            <span className="font-semibold text-slate-800">{task.taskType}:</span>{" "}
            {task.taskText}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="complete-call-outcome"
              className="text-[12.5px] font-semibold text-slate-900"
            >
              Kết quả cuộc gọi / xử lý
            </label>
            <select
              id="complete-call-outcome"
              value={callOutcome}
              onChange={(e) => setCallOutcome(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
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
              className="text-[12.5px] font-semibold text-slate-900"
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
              className="min-h-[80px] w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
            />
          </div>

          {/* Auto-create next follow-up option */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-[13px] font-semibold text-slate-900">
              <input
                type="checkbox"
                checked={createNextFollowUp}
                onChange={(e) => setCreateNextFollowUp(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              />
              <CalendarPlus className="h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lịch hẹn chăm sóc lần tiếp theo</span>
            </label>

            {createNextFollowUp && (
              <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-200 pt-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="next-followup-date"
                    className="text-xs font-semibold text-slate-700"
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
                    className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[13px] text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
                  />
                  {errors.nextDate && (
                    <span className="text-[11.5px] font-medium text-red-600" aria-live="polite">
                      {errors.nextDate}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="next-followup-time"
                    className="text-xs font-semibold text-slate-700"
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
                    className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[13px] text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
                  />
                  {errors.nextTime && (
                    <span className="text-[11.5px] font-medium text-red-600" aria-live="polite">
                      {errors.nextTime}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label
                    htmlFor="next-followup-type"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Loại nghiệp vụ lần kế tiếp
                  </label>
                  <select
                    id="next-followup-type"
                    value={nextTaskType}
                    onChange={(e) => setNextTaskType(e.target.value)}
                    className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[13px] text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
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
                    className="text-xs font-semibold text-slate-700"
                  >
                    Nội dung nhắc việc lần kế tiếp
                  </label>
                  <input
                    id="next-followup-text"
                    type="text"
                    value={nextTaskText}
                    onChange={(e) => setNextTaskText(e.target.value)}
                    className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[13px] text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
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
