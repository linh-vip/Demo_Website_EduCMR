import { useEffect, useRef, useState } from "react";
import { Award, X } from "lucide-react";
import { COURSE_TUITION_MAP, formatVnd, LEAD_TRACKS } from "../../data/mockLeadsData";

const SCHOLARSHIP_PERCENTS = [0, 10, 15, 20, 25];

export function QuoteScholarshipModal({ lead, canApprove, onClose, onConfirm }) {
  const [trackInterest, setTrackInterest] = useState(LEAD_TRACKS[0]);
  const [baseTuition, setBaseTuition] = useState(18500000);
  const [scholarshipPercent, setScholarshipPercent] = useState(10);
  const [scholarshipStatus, setScholarshipStatus] = useState("approved");
  const [note, setNote] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    if (!lead) {
      return undefined;
    }
    const track = lead.trackInterest || LEAD_TRACKS[0];
    const base = COURSE_TUITION_MAP[track] || lead.expectedTuition || 18500000;
    const pct = lead.scholarshipPercent || 0;
    setTrackInterest(track);
    setBaseTuition(base);
    setScholarshipPercent(pct);
    setScholarshipStatus(
      lead.scholarshipStatus === "pending" || (!canApprove && pct > 15)
        ? "pending"
        : "approved"
    );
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
  }, [lead, canApprove, onClose]);

  if (!lead) {
    return null;
  }

  const finalTuition = Math.round((Number(baseTuition) || 0) * (1 - scholarshipPercent / 100));

  const handleTrackChange = (nextTrack) => {
    setTrackInterest(nextTrack);
    setBaseTuition(COURSE_TUITION_MAP[nextTrack] || 18500000);
  };

  const handlePercentChange = (nextPct) => {
    setScholarshipPercent(nextPct);
    if (!canApprove && nextPct > 15) {
      setScholarshipStatus("pending");
    } else if (nextPct > 0) {
      setScholarshipStatus("approved");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm(lead.id, {
      trackInterest,
      baseTuition,
      scholarshipPercent,
      scholarshipStatus: scholarshipPercent > 0 ? scholarshipStatus : "none",
      note,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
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
            <h2 id="quote-modal-title" className="text-[15.5px] font-bold text-slate-900">
              Lập Báo giá &amp; Xét Học bổng
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {lead.fullName} ({lead.phone})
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
            <label htmlFor="quote-course-track" className="text-[12.5px] font-semibold text-slate-900">
              Khóa học đăng ký báo giá
            </label>
            <select
              id="quote-course-track"
              value={trackInterest}
              onChange={(e) => handleTrackChange(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            >
              {LEAD_TRACKS.map((track) => (
                <option key={track} value={track}>
                  {track} ({formatVnd(COURSE_TUITION_MAP[track])})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-base-tuition" className="text-[12.5px] font-semibold text-slate-900">
                Học phí niêm yết (VNĐ)
              </label>
              <input
                id="quote-base-tuition"
                type="number"
                min={0}
                step={100000}
                value={baseTuition}
                onChange={(e) => setBaseTuition(Number(e.target.value))}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-scholarship-pct" className="text-[12.5px] font-semibold text-slate-900">
                Mức học bổng đề xuất
              </label>
              <select
                ref={selectRef}
                id="quote-scholarship-pct"
                value={scholarshipPercent}
                onChange={(e) => handlePercentChange(Number(e.target.value))}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {SCHOLARSHIP_PERCENTS.map((pct) => (
                  <option key={pct} value={pct}>
                    {pct === 0 ? "0% (Học phí chuẩn)" : `Giảm ${pct}% học bổng`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {scholarshipPercent > 0 && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-approval-status" className="text-[12.5px] font-semibold text-slate-900">
                Trạng thái duyệt học bổng
              </label>
              <select
                id="quote-approval-status"
                value={scholarshipStatus}
                onChange={(e) => setScholarshipStatus(e.target.value)}
                disabled={!canApprove && scholarshipPercent > 15}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 disabled:bg-slate-100 disabled:text-slate-600 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="approved">Đã duyệt áp dụng</option>
                <option value="pending">Chờ Manager duyệt</option>
              </select>
              {!canApprove && scholarshipPercent > 15 && (
                <p className="text-[11.5px] font-medium text-amber-700">
                  Mức học bổng lớn hơn 15% yêu cầu Manager/Admin phê duyệt trước khi chốt nhập học.
                </p>
              )}
            </div>
          )}

          {/* Net Tuition Summary */}
          <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3">
            <span className="text-xs font-semibold text-amber-900">
              Học phí sau giảm ({scholarshipPercent}%)
            </span>
            <span className="text-lg font-bold text-amber-900 tabular-nums">
              {formatVnd(finalTuition)}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="quote-note" className="text-[12.5px] font-semibold text-slate-900">
              Ghi chú báo giá (tuỳ chọn)
            </label>
            <textarea
              id="quote-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Đã gửi file báo giá kèm chính sách trả góp 0% qua Zalo..."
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
              <Award className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Lưu báo giá &amp; Chuyển cột</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
