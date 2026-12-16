import { Calendar, DollarSign, TrendingUp, UserPlus } from "lucide-react";
import { useRole } from "../../context/RoleContext";

function formatTwoDigits(value) {
  return String(value).padStart(2, "0");
}

export function KpiCardGrid() {
  const { activeRoleData } = useRole();
  const { kpi } = activeRoleData;

  const conversionPct =
    kpi.conversionTotal > 0
      ? ((kpi.conversionWon / kpi.conversionTotal) * 100).toFixed(1)
      : "0.0";

  return (
    <section aria-label="Chỉ số hiệu suất chính">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {/* KPI 1: Doanh số / Bài Test */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 lg:px-5 lg:py-[18px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-semibold text-slate-600">
              {kpi.revenueTitle}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]"
            >
              <DollarSign className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="text-[22px] font-bold leading-tight tracking-tight text-slate-900 tabular-nums sm:text-2xl">
            {kpi.revenueValue}
          </div>
          <div className="flex flex-col gap-1.5">
            <div
              role="progressbar"
              aria-valuenow={kpi.revenueProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-[7px] w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-200 ease-out"
                style={{ width: `${kpi.revenueProgress}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
              {kpi.revenueMeta}
            </span>
          </div>
        </article>

        {/* KPI 2: Lead hôm nay */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 lg:px-5 lg:py-[18px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-semibold text-slate-600">
              {kpi.leadsTitle}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-pink-50 text-[#EC4899]"
            >
              <UserPlus className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="text-[22px] font-bold leading-tight tracking-tight text-slate-900 tabular-nums sm:text-2xl">
            {formatTwoDigits(kpi.leadsCount)} {kpi.leadsUnit}
          </div>
          <div className="flex min-h-6 items-center">
            {kpi.uncalledCount > 0 ? (
              <span className="inline-flex items-center rounded-md border border-pink-200 bg-pink-50 px-2.5 py-0.5 text-xs font-semibold text-[#DB2777] tabular-nums">
                {kpi.uncalledCount} {kpi.uncalledSuffix}
              </span>
            ) : (
              <span className="inline-flex items-center rounded-md border border-emerald-600/20 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 tabular-nums">
                Đã xử lý 100% đầu việc ưu tiên
              </span>
            )}
          </div>
        </article>

        {/* KPI 3: Lịch học thử / Test */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 lg:px-5 lg:py-[18px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-semibold text-slate-600">
              {kpi.trialsTitle}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-[#06B6D4]"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="text-[22px] font-bold leading-tight tracking-tight text-slate-900 tabular-nums sm:text-2xl">
            {formatTwoDigits(kpi.trialsCount)} {kpi.trialsUnit}
          </div>
          <div className="flex min-h-6 items-center">
            <span className="inline-flex items-center rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-[#0891B2] tabular-nums">
              {kpi.trialsMeta}
            </span>
          </div>
        </article>

        {/* KPI 4: Tỷ lệ chốt */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 lg:px-5 lg:py-[18px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-semibold text-slate-600">
              {kpi.conversionTitle}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]"
            >
              <TrendingUp className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="text-[22px] font-bold leading-tight tracking-tight text-slate-900 tabular-nums sm:text-2xl">
            {conversionPct}%
          </div>
          <div className="flex min-h-6 items-center">
            <span className="text-[12.5px] font-medium text-slate-500 tabular-nums">
              {kpi.conversionWon} nhập học / {kpi.conversionTotal} {kpi.conversionUnit}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
