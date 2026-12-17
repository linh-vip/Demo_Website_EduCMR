import { useEffect, useState } from "react";
import { Award, Calculator, Copy, Layers, X } from "lucide-react";
import { formatVnd } from "../../data/mockLeadsData";

const PLAN_OPTIONS = [
  { key: "full", label: "Đóng trọn khóa (-5% ưu đãi)" },
  { key: "split_2", label: "Chia 2 đợt (Đợt 1: 60% • Đợt 2: 40%)" },
  { key: "install_6", label: "Trả góp 0% qua thẻ (6 tháng)" },
  { key: "install_9", label: "Trả góp 0% qua thẻ (9 tháng)" },
];

export function CourseSyllabusModal({ course, onClose, onCopyQuote }) {
  const [planKey, setPlanKey] = useState("install_6");
  const [scholarshipPct, setScholarshipPct] = useState(0);

  useEffect(() => {
    if (!course) {
      return undefined;
    }
    setPlanKey("install_6");
    setScholarshipPct(0);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [course, onClose]);

  if (!course) {
    return null;
  }

  const baseTuition = Number(course.tuition) || 0;
  const afterScholarship = Math.round(baseTuition * (1 - scholarshipPct / 100));
  const fullDiscounted = Math.round(afterScholarship * 0.95);

  let breakdownTitle = "";
  let breakdownValue = "";
  let breakdownSub = "";

  if (planKey === "full") {
    breakdownTitle = "Thanh toán 1 lần (Giảm thêm 5%)";
    breakdownValue = formatVnd(fullDiscounted);
    breakdownSub = `Tiết kiệm ${formatVnd(baseTuition - fullDiscounted)} so với giá niêm yết`;
  } else if (planKey === "split_2") {
    const first = Math.round(afterScholarship * 0.6);
    const second = afterScholarship - first;
    breakdownTitle = "Đợt 1 (60%) / Đợt 2 (40%)";
    breakdownValue = `${formatVnd(first)} + ${formatVnd(second)}`;
    breakdownSub = `Tổng sau học bổng: ${formatVnd(afterScholarship)}`;
  } else if (planKey === "install_6") {
    const monthly = Math.round(afterScholarship / 6);
    breakdownTitle = "Mỗi tháng (6 kỳ lãi suất 0%)";
    breakdownValue = `${formatVnd(monthly)} / tháng`;
    breakdownSub = `Tổng thanh toán: ${formatVnd(afterScholarship)}`;
  } else {
    const monthly = Math.round(afterScholarship / 9);
    breakdownTitle = "Mỗi tháng (9 kỳ lãi suất 0%)";
    breakdownValue = `${formatVnd(monthly)} / tháng`;
    breakdownSub = `Tổng thanh toán: ${formatVnd(afterScholarship)}`;
  }

  const handleCopyCalculatedQuote = () => {
    const selectedPlan = PLAN_OPTIONS.find((p) => p.key === planKey)?.label || "";
    const text = `🎓 KHÓA HỌC: ${course.title} (${course.durationLabel})\n💰 Học phí niêm yết: ${formatVnd(
      baseTuition
    )}\n🎁 Học bổng áp dụng: ${scholarshipPct}%\n💳 Phương án (${selectedPlan}): ${breakdownValue}\n🚀 Đồ án đầu ra: ${
      course.capstoneOutput
    }`;
    onCopyQuote(text, course.title);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 tabular-nums">
                {course.code}
              </span>
              <span className="text-xs font-medium text-[#2563EB] tabular-nums">
                {course.durationLabel}
              </span>
            </div>
            <h2 id="syllabus-modal-title" className="mt-1 text-base font-semibold text-slate-800">
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <div className="flex flex-col gap-5 p-6">
          {/* Capstone Output */}
          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
            <div>
              <div className="text-xs font-medium text-blue-900">
                Sản phẩm Đồ án đầu ra
              </div>
              <p className="mt-0.5 text-sm text-blue-800">{course.capstoneOutput}</p>
            </div>
          </div>

          {/* Modules List */}
          <div>
            <h3 className="mb-2.5 flex items-center gap-1.5 text-base font-semibold text-slate-800">
              <Layers className="h-4 w-4 text-slate-500" strokeWidth={2} aria-hidden="true" />
              <span>Đề cương chi tiết từng Module ({course.modules?.length || 0} học phần)</span>
            </h3>

            <div className="flex flex-col gap-2.5">
              {(course.modules || []).map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {mod.title}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
                      {mod.sessions} buổi
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#2563EB]">
                    Công nghệ: {mod.tech}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">Đầu ra: {mod.outcome}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tuition & Installment Calculator */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-800">
              <Calculator className="h-4 w-4 text-emerald-600" strokeWidth={2} aria-hidden="true" />
              <span>Công cụ tính nhanh chia kỳ học phí tư vấn</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="calc-plan" className="text-xs font-medium text-slate-700">
                  Phương thức đóng học phí
                </label>
                <select
                  id="calc-plan"
                  value={planKey}
                  onChange={(e) => setPlanKey(e.target.value)}
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                >
                  {PLAN_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="calc-scholarship" className="text-xs font-medium text-slate-700">
                  Mức học bổng / ưu đãi áp dụng
                </label>
                <select
                  id="calc-scholarship"
                  value={scholarshipPct}
                  onChange={(e) => setScholarshipPct(Number(e.target.value))}
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
                >
                  <option value={0}>0% (Học phí tiêu chuẩn)</option>
                  <option value={10}>10% (Sinh viên IT / Đăng ký sớm)</option>
                  <option value={15}>15% (Học bổng Test đầu vào)</option>
                  <option value={20}>20% (Ưu đãi cựu học viên Upsell)</option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-medium text-slate-600">{breakdownTitle}</div>
                <div className="mt-0.5 text-lg font-bold text-emerald-700 tabular-nums">
                  {breakdownValue}
                </div>
                <div className="text-xs font-medium text-slate-500 tabular-nums">{breakdownSub}</div>
              </div>

              <button
                type="button"
                onClick={handleCopyCalculatedQuote}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
              >
                <Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Sao chép báo giá gửi Zalo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
