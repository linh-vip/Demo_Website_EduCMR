import { useEffect, useRef, useState } from "react";
import { ArrowRight, Award, ClipboardCheck, Lock, X } from "lucide-react";
import { LEAD_TRACKS } from "../../data/mockLeadsData";
import { CODING_READINESS_OPTIONS } from "../../data/mockTrialsData";

export function AssessmentResultModal({
  trial,
  canGrade,
  isAdmin = false,
  canMoveToQuote = false,
  onClose,
  onSubmitGrade,
  onMoveToQuote,
}) {
  const [logicScore, setLogicScore] = useState(8.5);
  const [codingReadiness, setCodingReadiness] = useState(CODING_READINESS_OPTIONS[1]);
  const [recommendedTrack, setRecommendedTrack] = useState(LEAD_TRACKS[0]);
  const [recommendedLevel, setRecommendedLevel] = useState("Lớp chuẩn K35");
  const [strengths, setStrengths] = useState("");
  const [mentorNote, setMentorNote] = useState("");
  const [error, setError] = useState("");

  const scoreRef = useRef(null);

  useEffect(() => {
    if (!trial) {
      return undefined;
    }
    const existing = trial.assessment;
    setLogicScore(existing?.logicScore ?? 8.0);
    setCodingReadiness(existing?.codingReadiness || CODING_READINESS_OPTIONS[1]);
    setRecommendedTrack(existing?.recommendedTrack || trial.trackInterest || LEAD_TRACKS[0]);
    setRecommendedLevel(existing?.recommendedLevel || "Lớp chuẩn K35");
    setStrengths(existing?.strengths || "");
    setMentorNote(existing?.mentorNote || "");
    setError("");

    if (canGrade) {
      const frame = window.requestAnimationFrame(() => {
        scoreRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [trial, canGrade]);

  useEffect(() => {
    if (!trial) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [trial, onClose]);

  if (!trial) {
    return null;
  }

  const existingAssessment = trial.assessment;

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericScore = Number(logicScore);
    if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 10) {
      setError("Điểm tư duy logic cần nằm trong khoảng từ 0 đến 10.");
      return;
    }
    onSubmitGrade(trial.id, {
      logicScore: numericScore,
      codingReadiness,
      recommendedTrack,
      recommendedLevel,
      strengths,
      mentorNote,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="assessment-modal-title" className="text-base font-semibold text-slate-800">
              {canGrade
                ? "Chấm điểm & Phiếu đánh giá đầu vào"
                : "Phiếu kết quả đánh giá đầu vào"}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {trial.studentName} ({trial.phone}) &bull; Mentor: {trial.mentorName}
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

        <div className="p-6">
          {/* Role Permission Indicator */}
          {!canGrade && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={2} aria-hidden="true" />
              <span>
                Quyền <strong>Xem kết quả</strong> (Sales / Manager) — Quyền chấm điểm thuộc về{" "}
                <strong>Mentor / Admin</strong>.
              </span>
            </div>
          )}

          {canGrade ? (
            /* GRADING MODE (Mentor & Admin) */
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {isAdmin && existingAssessment?.graded && (
                <div className="rounded-lg border border-pink-200 bg-pink-50/75 px-3 py-2 text-xs font-medium text-[#EC4899] tabular-nums">
                  Chế độ Quản trị viên: Lưu thay đổi sẽ ghi đè kết quả đã chấm ({existingAssessment.logicScore}/10) và lưu vết vào Nhật ký hệ thống.
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-score" className="text-xs font-medium text-slate-700">
                    Điểm tư duy logic (0 – 10) <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={scoreRef}
                    id="assess-score"
                    type="number"
                    min={0}
                    max={10}
                    step={0.5}
                    value={logicScore}
                    onChange={(e) => {
                      setLogicScore(e.target.value);
                      setError("");
                    }}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-readiness" className="text-xs font-medium text-slate-700">
                    Kết luận năng lực đầu vào
                  </label>
                  <select
                    id="assess-readiness"
                    value={codingReadiness}
                    onChange={(e) => setCodingReadiness(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  >
                    {CODING_READINESS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-track" className="text-xs font-medium text-slate-700">
                    Mảng Webapp đề xuất
                  </label>
                  <select
                    id="assess-track"
                    value={recommendedTrack}
                    onChange={(e) => setRecommendedTrack(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  >
                    {LEAD_TRACKS.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-level" className="text-xs font-medium text-slate-700">
                    Lớp / Trình độ đề xuất
                  </label>
                  <input
                    id="assess-level"
                    type="text"
                    value={recommendedLevel}
                    onChange={(e) => setRecommendedLevel(e.target.value)}
                    placeholder="Ví dụ: FE-K34 hoặc Lớp bổ trợ"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                  />
                </div>
              </div>

              {error && (
                <span className="text-xs font-medium text-red-600" aria-live="polite">
                  {error}
                </span>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="assess-strengths" className="text-xs font-medium text-slate-700">
                  Điểm mạnh / Nền tảng ghi nhận
                </label>
                <textarea
                  id="assess-strengths"
                  rows={2}
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  placeholder="Ví dụ: Nắm chắc cấu trúc dữ liệu cơ bản, tiếp thu nhanh..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="assess-note" className="text-xs font-medium text-slate-700">
                  Nhận xét gửi Sales &amp; Học viên
                </label>
                <textarea
                  id="assess-note"
                  rows={2}
                  value={mentorNote}
                  onChange={(e) => setMentorNote(e.target.value)}
                  placeholder="Ví dụ: Đề xuất giữ suất học bổng 10% nếu đăng ký lớp K35..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-between sm:gap-2.5">
                {canMoveToQuote && onMoveToQuote ? (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-600 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-[0.97] sm:w-auto"
                  >
                    <span>Chuyển sang bước Báo giá</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-2.5">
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
                    <ClipboardCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {isAdmin && existingAssessment?.graded
                        ? "Ghi đè & Lưu kết quả"
                        : "Lưu kết quả chấm điểm"}
                    </span>
                  </button>
                </div>
              </div>
            </form>
          ) : existingAssessment?.graded ? (
            /* VIEW MODE WITH GRADED RESULT (Sales & Manager) */
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/75 px-4 py-3">
                <div>
                  <span className="text-xs font-medium text-emerald-800">
                    Kết luận đánh giá đầu vào
                  </span>
                  <div className="mt-0.5 text-sm font-semibold text-emerald-900">
                    {existingAssessment.codingReadiness}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-emerald-800">Điểm logic</span>
                  <div className="text-2xl font-bold text-emerald-700 tabular-nums">
                    {existingAssessment.logicScore}/10
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Mảng Webapp đề xuất</dt>
                  <dd className="mt-0.5 font-semibold text-[#2563EB]">
                    {existingAssessment.recommendedTrack}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Lớp đề xuất</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {existingAssessment.recommendedLevel}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">Điểm mạnh / Nền tảng</dt>
                  <dd className="mt-0.5 text-slate-700">
                    {existingAssessment.strengths || "Không có ghi chú thêm."}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">Nhận xét từ Mentor</dt>
                  <dd className="mt-0.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700">
                    {existingAssessment.mentorNote || "Không có nhận xét thêm."}
                  </dd>
                </div>
                <div className="sm:col-span-2 text-xs font-medium text-slate-500 tabular-nums">
                  Chấm bởi <strong>{existingAssessment.gradedBy}</strong> lúc{" "}
                  {existingAssessment.gradedAt}
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {canMoveToQuote && onMoveToQuote ? (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                  >
                    <span>Chuyển sang bước Báo giá</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  Đóng phiếu
                </button>
              </div>
            </div>
          ) : (
            /* VIEW MODE EMPTY STATE (Sales & Manager before Mentor grades) */
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-8 text-center">
              <Award className="h-7 w-7 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-base font-semibold text-slate-800">
                Chưa có kết quả đánh giá từ Mentor
              </p>
              <p className="max-w-sm text-sm text-slate-600">
                Phiếu đánh giá sẽ tự động hiển thị tại đây ngay sau khi Mentor {trial.mentorName} hoàn tất chấm điểm.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                {canMoveToQuote && onMoveToQuote && (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
                  >
                    <span>Chuyển sang bước Báo giá</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
