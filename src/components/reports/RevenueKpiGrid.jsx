import {
  ArrowUpRight,
  Award,
  Clock,
  DollarSign,
  Percent,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import { formatVnd } from "../../data/mockLeadsData";
import { formatShortMillion } from "../../data/mockReportsData";

export function RevenueKpiGrid({ kpis, internalFinance, isAdmin = false }) {
  const progressBarWidth = Math.min(100, Math.max(0, kpis.kpiAchievementPct));

  return (
    <section aria-label="Chỉ số điều hành doanh thu">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* KPI 1: Doanh thu thực thu */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Doanh thu thực thu
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]"
            >
              <DollarSign className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>

          <div className="text-2xl font-bold leading-tight tracking-tight text-slate-900 tabular-nums">
            {formatVnd(kpis.totalRevenue)}
          </div>

          <div className="flex flex-col gap-1.5">
            <div
              role="progressbar"
              aria-valuenow={Math.round(progressBarWidth)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ hoàn thành mục tiêu doanh thu"
              className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-200 ease-out"
                style={{ width: `${progressBarWidth}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-xs font-medium text-[#2563EB] tabular-nums">
                {kpis.kpiAchievementPct}% KPI ({formatShortMillion(kpis.totalRevenue)} /{" "}
                {formatShortMillion(kpis.totalTarget)})
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-700 tabular-nums">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                +{kpis.revenueGrowthPct}%
              </span>
            </div>
          </div>
        </article>

        {/* KPI 2: Công nợ đợt 2 chờ thu */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Công nợ đợt 2 chờ thu
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600"
            >
              <Clock className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>

          <div className="text-2xl font-bold leading-tight tracking-tight text-slate-900 tabular-nums">
            {formatVnd(kpis.pendingDebtAmount)}
          </div>

          <div className="flex min-h-6 flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 tabular-nums">
              {kpis.pendingInstallmentCount} hợp đồng trả góp 2 đợt
            </span>
            {kpis.overdueInstallmentCount > 0 && (
              <span className="inline-flex items-center rounded-md border border-pink-200 bg-pink-50 px-2 py-0.5 text-xs font-medium text-[#EC4899] tabular-nums">
                {kpis.overdueInstallmentCount} quá hạn
              </span>
            )}
          </div>
        </article>

        {/* KPI 3: Tỷ lệ chuyển đổi toàn phễu */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Tỷ lệ chuyển đổi toàn phễu
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
            >
              <TrendingUp className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>

          <div className="text-2xl font-bold leading-tight tracking-tight text-slate-900 tabular-nums">
            {kpis.funnelConversionPct}%
          </div>

          <div className="flex min-h-6 items-center">
            <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 tabular-nums">
              {kpis.totalEnrolled} nhập học / {kpis.totalLeads} Lead đủ điều kiện
            </span>
          </div>
        </article>

        {/* KPI 4: Giá trị trung bình / học viên */}
        <article className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Giá trị trung bình / học viên
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-[#06B6D4]"
            >
              <Award className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>

          <div className="text-2xl font-bold leading-tight tracking-tight text-slate-900 tabular-nums">
            {formatVnd(kpis.averageOrderValue)}
          </div>

          <div className="flex min-h-6 items-center">
            <span className="inline-flex items-center rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-[#0891B2] tabular-nums">
              Tính trên {kpis.totalEnrolled} hồ sơ chốt nhập học
            </span>
          </div>
        </article>
      </div>

      {/* Admin-Only Internal Financial Analysis */}
      {isAdmin && internalFinance && (
        <div
          aria-label="Phân tích tài chính nội bộ dành cho Quản trị viên"
          className="mt-4 rounded-xl border border-pink-200/80 bg-white p-5 shadow-sm"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-pink-50 text-[#EC4899]"
              >
                <ShieldCheck className="h-4 w-4" strokeWidth={2} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Phân tích Tài chính Nội bộ (Chỉ hiển thị cho Quản trị viên)
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-pink-200 bg-pink-50 px-2.5 py-0.5 text-xs font-semibold text-[#EC4899] tabular-nums">
              Lợi nhuận gộp: {formatVnd(internalFinance.grossProfit)}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600">
                  Chi phí quảng cáo &amp; vận hành tuyển sinh
                </span>
                <Wallet className="h-4 w-4 text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="text-xl font-bold text-slate-900 tabular-nums">
                {formatVnd(internalFinance.totalAcquisitionCost)}
              </div>
              <div className="text-xs font-medium text-slate-500 tabular-nums">
                Quảng cáo: {formatVnd(internalFinance.totalAdSpend)} &bull; Vận hành:{" "}
                {formatVnd(internalFinance.totalOpsCost)}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600">
                  Chi phí mỗi học viên nhập học (CAC)
                </span>
                <UserCheck className="h-4 w-4 text-[#0891B2]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="text-xl font-bold text-[#0891B2] tabular-nums">
                {formatVnd(internalFinance.blendedCac)}
              </div>
              <div className="text-xs font-medium text-slate-500 tabular-nums">
                Chi phí thu hút bình quân / 1 học viên chốt đơn
              </div>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-pink-200/80 bg-pink-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Biên lợi nhuận gộp dự kiến (%)
                </span>
                <Percent className="h-4 w-4 text-[#EC4899]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="text-xl font-bold text-[#EC4899] tabular-nums">
                {internalFinance.grossMarginPct}%
              </div>
              <div className="text-xs font-medium text-slate-600 tabular-nums">
                Sau khi trừ chi phí quảng cáo &amp; vận hành lớp
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
