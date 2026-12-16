import { useEffect, useRef, useState } from "react";
import { CalendarCheck2, X } from "lucide-react";
import { TRIAL_FORMATS, TRIAL_SESSION_TYPES } from "../../data/mockLeadsData";
import { TODAY_DATE } from "../../data/mockTasksData";

export function BookTrialModal({ lead, onClose, onConfirm }) {
  const [sessionType, setSessionType] = useState(TRIAL_SESSION_TYPES[0]);
  const [date, setDate] = useState(TODAY_DATE);
  const [time, setTime] = useState("19:00");
  const [format, setFormat] = useState(TRIAL_FORMATS[0]);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const dateRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    const defaultSession =
      lead.trackInterest === "Frontend ReactJS"
        ? TRIAL_SESSION_TYPES[1]
        : lead.trackInterest === "Backend Laravel/Node"
          ? TRIAL_SESSION_TYPES[2]
          : TRIAL_SESSION_TYPES[0];

    setSessionType(lead.trialBooking?.sessionType || defaultSession);
    setDate(lead.trialBooking?.date || TODAY_DATE);
    setTime(lead.trialBooking?.time || "19:00");
    setFormat(lead.trialBooking?.format || TRIAL_FORMATS[0]);
    setNote(lead.trialBooking?.note || "");
    setError("");

    const frame = window.requestAnimationFrame(() => {
      dateRef.current?.focus();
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
    if (!date || !time) {
      setError("Vui lòng chọn đầy đủ ngày và giờ học thử / test.");
      return;
    }
    onConfirm(lead.id, { sessionType, date, time, format, note });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-trial-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[500px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="book-trial-title" className="text-[15.5px] font-bold text-slate-900">
              Đặt lịch Học thử trải nghiệm / Test đầu vào
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {lead.fullName} ({lead.phone}) &bull; {lead.trackInterest}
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
          <div className="flex flex-col gap-1.5">
            <label htmlFor="trial-session-type" className="text-[12.5px] font-semibold text-slate-900">
              Loại buổi hẹn
            </label>
            <select
              id="trial-session-type"
              value={sessionType}
              onChange={(e) => setSessionType(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {TRIAL_SESSION_TYPES.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-date" className="text-[12.5px] font-semibold text-slate-900">
                Ngày tham gia <span className="text-red-600">*</span>
              </label>
              <input
                ref={dateRef}
                id="trial-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setError("");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="trial-time" className="text-[12.5px] font-semibold text-slate-900">
                Giờ bắt đầu <span className="text-red-600">*</span>
              </label>
              <input
                id="trial-time"
                type="time"
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  setError("");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>
          </div>

          {error && (
            <span className="text-xs font-medium text-red-600" aria-live="polite">
              {error}
            </span>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="trial-format" className="text-[12.5px] font-semibold text-slate-900">
              Hình thức / Địa điểm
            </label>
            <select
              id="trial-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {TRIAL_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="trial-note" className="text-[12.5px] font-semibold text-slate-900">
              Ghi chú gửi Mentor &amp; Lịch nhắc
            </label>
            <textarea
              id="trial-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Học viên chuyển ngành, cần chuẩn bị trước bài test cơ bản..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end sm:gap-2.5">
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
              <CalendarCheck2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xác nhận đặt lịch</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
