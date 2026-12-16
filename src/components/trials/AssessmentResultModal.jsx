import { useEffect, useRef, useState } from "react";
import { ArrowRight, Award, ClipboardCheck, Lock, X } from "lucide-react";
import { LEAD_TRACKS } from "../../data/mockLeadsData";
import { CODING_READINESS_OPTIONS } from "../../data/mockTrialsData";

export function AssessmentResultModal({
  trial,
  canGrade,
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
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="assessment-modal-title" className="text-[15.5px] font-bold text-slate-900">
              {canGrade
                ? "Chấm điểm & Phiếu đánh giá đầu vào"
                : "Phiếu kết quả đánh giá đầu vào"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {trial.studentName} ({trial.phone}) &bull; Mentor: {trial.mentorName}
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

        <div className="p-[18px]">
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
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-score" className="text-[12.5px] font-semibold text-slate-900">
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
                    className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-readiness" className="text-[12.5px] font-semibold text-slate-900">
                    Kết luận năng lực đầu vào
                  </label>
                  <select
                    id="assess-readiness"
                    value={codingReadiness}
                    onChange={(e) => setCodingReadiness(e.target.value)}
                    className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                  >
                    {CODING_READINESS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="assess-track" className="text-[12.5px] font-semibold text-slate-900">
                    Mảng Webapp đề xuất
                  </label>
                  <select
                    id="assess-track"
                    value={recommendedTrack}
                    onChange={(e) => setRecommendedTrack(e.target.value)}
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
                  <label htmlFor="assess-level" className="text-[12.5px] font-semibold text-slate-900">
                    Lớp / Trình độ đề xuất
                  </label>
                  <input
                    id="assess-level"
                    type="text"
                    value={recommendedLevel}
                    onChange={(e) => setRecommendedLevel(e.target.value)}
                    placeholder="Ví dụ: FE-K34 hoặc Lớp bổ trợ"
                    className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
                  />
                </div>
              </div>

              {error && (
                <span className="text-xs font-medium text-red-600" aria-live="polite">
                  {error}
                </span>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="assess-strengths" className="text-[12.5px] font-semibold text-slate-900">
                  Điểm mạnh / Nền tảng ghi nhận
                </label>
                <textarea
                  id="assess-strengths"
                  rows={2}
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  placeholder="Ví dụ: Nắm chắc cấu trúc dữ liệu cơ bản, tiếp thu nhanh..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="assess-note" className="text-[12.5px] font-semibold text-slate-900">
                  Nhận xét gửi Sales &amp; Học viên
                </label>
                <textarea
                  id="assess-note"
                  rows={2}
                  value={mentorNote}
                  onChange={(e) => setMentorNote(e.target.value)}
                  placeholder="Ví dụ: Đề xuất giữ suất học bổng 10% nếu đăng ký lớp K35..."
                  className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-between sm:gap-2.5">
                {canMoveToQuote && onMoveToQuote ? (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-600 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-[0.97] sm:w-auto lg:min-h-9"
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
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
                  >
                    <ClipboardCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Lưu kết quả chấm điểm</span>
                  </button>
                </div>
              </div>
            </form>
          ) : existingAssessment?.graded ? (
            /* VIEW MODE WITH GRADED RESULT (Sales & Manager) */
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50/75 px-4 py-3">
                <div>
                  <span className="text-xs font-semibold text-green-800">
                    Kết luận đánh giá đầu vào
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-green-900">
                    {existingAssessment.codingReadiness}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-green-800">Điểm logic</span>
                  <div className="text-2xl font-bold text-green-700 tabular-nums">
                    {existingAssessment.logicScore}/10
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 text-[13px] sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Mảng Webapp đề xuất</dt>
                  <dd className="mt-0.5 font-semibold text-blue-700">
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
                  <dd className="mt-0.5 text-slate-800">
                    {existingAssessment.strengths || "Không có ghi chú thêm."}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">Nhận xét từ Mentor</dt>
                  <dd className="mt-0.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-800">
                    {existingAssessment.mentorNote || "Không có nhận xét thêm."}
                  </dd>
                </div>
                <div className="sm:col-span-2 text-xs text-slate-500 tabular-nums">
                  Chấm bởi <strong>{existingAssessment.gradedBy}</strong> lúc{" "}
                  {existingAssessment.gradedAt}
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {canMoveToQuote && onMoveToQuote ? (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13px] font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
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
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  Đóng phiếu
                </button>
              </div>
            </div>
          ) : (
            /* VIEW MODE EMPTY STATE (Sales & Manager before Mentor grades) */
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-8 text-center">
              <Award className="h-7 w-7 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-900">
                Chưa có kết quả đánh giá từ Mentor
              </p>
              <p className="max-w-sm text-xs text-slate-500">
                Phiếu đánh giá sẽ tự động hiển thị tại đây ngay sau khi Mentor {trial.mentorName} hoàn tất chấm điểm.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                {canMoveToQuote && onMoveToQuote && (
                  <button
                    type="button"
                    onClick={() => onMoveToQuote(trial)}
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] active:scale-[0.97]"
                  >
                    <span>Chuyển sang bước Báo giá</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100"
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
