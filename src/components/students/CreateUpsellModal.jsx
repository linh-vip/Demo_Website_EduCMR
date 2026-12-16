import { useEffect, useRef, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { COURSE_TUITION_MAP, formatVnd, LEAD_TRACKS } from "../../data/mockLeadsData";
import { TODAY_DATE } from "../../data/mockTasksData";

const ALUMNI_DISCOUNTS = [15, 20, 25];

export function CreateUpsellModal({ student, onClose, onConfirm }) {
  const [targetTrack, setTargetTrack] = useState("Fullstack Webapp");
  const [baseTuition, setBaseTuition] = useState(18500000);
  const [alumniDiscountPercent, setAlumniDiscountPercent] = useState(20);
  const [appointmentDate, setAppointmentDate] = useState("2026-12-17");
  const [appointmentTime, setAppointmentTime] = useState("17:00");
  const [note, setNote] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    if (!student) {
      return undefined;
    }
    const defaultTarget = student.upsellTargetTrack || "Fullstack Webapp";
    setTargetTrack(defaultTarget);
    setBaseTuition(COURSE_TUITION_MAP[defaultTarget] || 18500000);
    setAlumniDiscountPercent(20);
    setAppointmentDate(TODAY_DATE);
    setAppointmentTime("17:00");
    setNote(
      `Học viên lớp ${student.classCode} đạt tiến độ ${student.progressPercent}%, đủ điều kiện nhận ưu đãi học lên ${defaultTarget}.`
    );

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
  }, [student, onClose]);

  if (!student) {
    return null;
  }

  const finalTuition = Math.round(
    (Number(baseTuition) || 0) * (1 - alumniDiscountPercent / 100)
  );

  const handleTrackChange = (nextTrack) => {
    setTargetTrack(nextTrack);
    setBaseTuition(COURSE_TUITION_MAP[nextTrack] || 18500000);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm(student.id, {
      targetTrack,
      baseTuition,
      alumniDiscountPercent,
      appointmentDate,
      appointmentTime,
      note,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="upsell-modal-title" className="text-[15.5px] font-bold text-slate-900">
              Tạo cơ hội Upsell khóa nâng cao
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {student.fullName} ({student.studentCode}) &bull; Lớp {student.classCode}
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
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="upsell-target-track" className="text-[12.5px] font-semibold text-slate-900">
                Khóa học nâng cao mục tiêu
              </label>
              <select
                ref={selectRef}
                id="upsell-target-track"
                value={targetTrack}
                onChange={(e) => handleTrackChange(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {LEAD_TRACKS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="upsell-discount" className="text-[12.5px] font-semibold text-slate-900">
                Ưu đãi cựu học viên
              </label>
              <select
                id="upsell-discount"
                value={alumniDiscountPercent}
                onChange={(e) => setAlumniDiscountPercent(Number(e.target.value))}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {ALUMNI_DISCOUNTS.map((pct) => (
                  <option key={pct} value={pct}>
                    Giảm {pct}% (Ưu đãi nội bộ)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="upsell-date" className="text-[12.5px] font-semibold text-slate-900">
                Ngày hẹn tư vấn Upsell
              </label>
              <input
                id="upsell-date"
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="upsell-time" className="text-[12.5px] font-semibold text-slate-900">
                Giờ hẹn
              </label>
              <input
                id="upsell-time"
                type="time"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50/80 px-4 py-3">
            <div>
              <span className="text-xs font-semibold text-green-900">
                Học phí sau ưu đãi cựu HV ({alumniDiscountPercent}%)
              </span>
              <div className="text-[11px] text-green-700 tabular-nums">
                Giá gốc: {formatVnd(baseTuition)}
              </div>
            </div>
            <span className="text-lg font-bold text-green-700 tabular-nums">
              {formatVnd(finalTuition)}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="upsell-note" className="text-[12.5px] font-semibold text-slate-900">
              Ghi chú tư vấn chuyển tiếp
            </label>
            <textarea
              id="upsell-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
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
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Đẩy sang Pipeline &amp; Lịch nhắc</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
