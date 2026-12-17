import { useEffect, useMemo, useRef, useState } from "react";
import { Award, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { COURSE_TUITION_MAP, formatVnd, LEAD_TRACKS } from "../../data/mockLeadsData";

const SCHOLARSHIP_PERCENTS = [0, 10, 15, 20, 25];

const PRIMARY_COURSE_CODE_BY_TRACK = {
  "Fullstack Webapp": "FS-WEBAPP",
  "Frontend ReactJS": "FE-REACT",
  "Backend Laravel/Node": "BE-API",
};

export function QuoteScholarshipModal({ lead, canApprove, onClose, onConfirm }) {
  const { systemConfig, activeRoleData } = useRole();
  const maxSalesScholarship = Number(systemConfig?.maxSalesScholarship ?? 15);

  const availableCourses = useMemo(() => {
    const liveCourses = activeRoleData?.courses || [];
    if (liveCourses.length > 0) {
      return liveCourses;
    }
    return LEAD_TRACKS.map((track) => ({
      id: `track-${track}`,
      code: PRIMARY_COURSE_CODE_BY_TRACK[track] || "WEBAPP",
      title: track,
      trackInterest: track,
      tuition: COURSE_TUITION_MAP[track] || 18500000,
    }));
  }, [activeRoleData?.courses]);

  const primaryCourseByTrack = useMemo(() => {
    const map = {};
    // Priority 1: match canonical primary course codes (e.g. FS-WEBAPP 18.5M over WEB-FOUND 10.5M)
    availableCourses.forEach((course) => {
      if (
        course.trackInterest &&
        PRIMARY_COURSE_CODE_BY_TRACK[course.trackInterest] === course.code &&
        !map[course.trackInterest]
      ) {
        map[course.trackInterest] = course;
      }
    });
    // Priority 2: fallback to first course matching trackInterest without overwriting
    availableCourses.forEach((course) => {
      if (course.trackInterest && !map[course.trackInterest]) {
        map[course.trackInterest] = course;
      }
    });
    return map;
  }, [availableCourses]);

  const [selectedCourseId, setSelectedCourseId] = useState(availableCourses[0]?.id || "");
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
    const matchedCourse =
      primaryCourseByTrack[track] ||
      availableCourses.find((c) => c.trackInterest === track) ||
      availableCourses[0];
    const base =
      Number(matchedCourse?.tuition) ||
      COURSE_TUITION_MAP[track] ||
      lead.expectedTuition ||
      18500000;
    const pct = lead.scholarshipPercent || 0;

    setSelectedCourseId(matchedCourse?.id || "");
    setTrackInterest(matchedCourse?.trackInterest || track);
    setBaseTuition(base);
    setScholarshipPercent(pct);
    setScholarshipStatus(
      lead.scholarshipStatus === "pending" || (!canApprove && pct > maxSalesScholarship)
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
  }, [lead, canApprove, maxSalesScholarship, availableCourses, primaryCourseByTrack, onClose]);

  if (!lead) {
    return null;
  }

  const finalTuition = Math.round((Number(baseTuition) || 0) * (1 - scholarshipPercent / 100));

  const handleCourseChange = (nextCourseId) => {
    setSelectedCourseId(nextCourseId);
    const matched = availableCourses.find((c) => c.id === nextCourseId);
    if (matched) {
      setTrackInterest(matched.trackInterest || LEAD_TRACKS[0]);
      setBaseTuition(Number(matched.tuition) || COURSE_TUITION_MAP[matched.trackInterest] || 18500000);
    }
  };

  const handlePercentChange = (nextPct) => {
    setScholarshipPercent(nextPct);
    if (!canApprove && nextPct > maxSalesScholarship) {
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
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="quote-modal-title" className="text-base font-semibold text-slate-800">
              Lập Báo giá &amp; Xét Học bổng
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {lead.fullName} ({lead.phone})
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
            <label htmlFor="quote-course-track" className="text-xs font-medium text-slate-700">
              Khóa học đăng ký báo giá
            </label>
            <select
              id="quote-course-track"
              value={selectedCourseId}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              {availableCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} • {course.title} ({formatVnd(course.tuition)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-base-tuition" className="text-xs font-medium text-slate-700">
                Học phí niêm yết (VNĐ)
              </label>
              <input
                id="quote-base-tuition"
                type="number"
                min={0}
                step={1000}
                value={baseTuition}
                onChange={(e) => setBaseTuition(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-scholarship-pct" className="text-xs font-medium text-slate-700">
                Mức học bổng đề xuất
              </label>
              <select
                ref={selectRef}
                id="quote-scholarship-pct"
                value={scholarshipPercent}
                onChange={(e) => handlePercentChange(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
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
              <label htmlFor="quote-approval-status" className="text-xs font-medium text-slate-700">
                Trạng thái duyệt học bổng
              </label>
              <select
                id="quote-approval-status"
                value={scholarshipStatus}
                onChange={(e) => setScholarshipStatus(e.target.value)}
                disabled={!canApprove && scholarshipPercent > maxSalesScholarship}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20 disabled:bg-slate-100 disabled:text-slate-600"
              >
                <option value="approved">Đã duyệt áp dụng</option>
                <option value="pending">Chờ Trưởng phòng duyệt</option>
              </select>
              {!canApprove && scholarshipPercent > maxSalesScholarship && (
                <p className="text-xs font-medium text-amber-700 tabular-nums">
                  Mức học bổng lớn hơn {maxSalesScholarship}% yêu cầu Trưởng phòng hoặc Quản trị viên phê duyệt trước khi chốt nhập học.
                </p>
              )}
            </div>
          )}

          {/* Net Tuition Summary */}
          <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3">
            <span className="text-xs font-medium text-amber-900">
              Học phí sau giảm ({scholarshipPercent}%)
            </span>
            <span className="text-lg font-bold text-amber-900 tabular-nums">
              {formatVnd(finalTuition)}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="quote-note" className="text-xs font-medium text-slate-700">
              Ghi chú báo giá (tuỳ chọn)
            </label>
            <textarea
              id="quote-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Đã gửi file báo giá kèm chính sách trả góp 0% qua Zalo..."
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
              <Award className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Lưu báo giá &amp; Chuyển cột</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
