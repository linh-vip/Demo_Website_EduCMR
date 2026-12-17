import { AlertTriangle, BadgeDollarSign, Layers, RotateCcw, Users } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { formatVnd, LEAD_TRACKS } from "../../data/mockLeadsData";

export function PipelineSummaryBar({
  deals,
  trackFilter,
  onTrackChange,
  assigneeFilter,
  onAssigneeChange,
  showAssigneeFilter,
  onResetFilters,
}) {
  const { systemConfig, salesTeamMembers } = useRole();
  const leadSlaHours = Number(systemConfig?.leadSlaHours ?? 48);

  const totalDeals = deals.length;
  const totalRevenue = deals.reduce(
    (sum, lead) => sum + (Number(lead.expectedTuition) || 0),
    0
  );
  const staleDealsCount = deals.filter(
    (lead) =>
      lead.hoursSinceLastContact >= leadSlaHours &&
      lead.status !== "Chốt nhập học" &&
      lead.status !== "Tạm dừng"
  ).length;
  const wonCount = deals.filter((lead) => lead.status === "Chốt nhập học").length;

  const hasActiveFilters =
    trackFilter !== "all" || (showAssigneeFilter && assigneeFilter !== "all");

  return (
    <section aria-label="Thống kê và bộ lọc phễu tuyển sinh" className="flex flex-col gap-3">
      {/* 3 Compact Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <span className="text-xs font-medium text-slate-500">
              Tổng cơ hội trên Phễu
            </span>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-xl font-bold tracking-tight text-slate-900 tabular-nums">
                {String(totalDeals).padStart(2, "0")} cơ hội
              </span>
              <span className="text-xs font-medium text-emerald-600 tabular-nums">
                ({wonCount} đã chốt)
              </span>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]"
          >
            <Layers className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <span className="text-xs font-medium text-slate-500">
              Tổng doanh thu dự kiến
            </span>
            <div className="mt-0.5 text-xl font-bold tracking-tight text-emerald-700 tabular-nums">
              {formatVnd(totalRevenue)}
            </div>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
          >
            <BadgeDollarSign className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Cảnh báo &gt;{leadSlaHours}h chưa tương tác
            </span>
            <div className="mt-0.5 text-xl font-bold tracking-tight text-amber-600 tabular-nums">
              {String(staleDealsCount).padStart(2, "0")} hồ sơ
            </div>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600"
          >
            <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          Kéo thả thẻ giữa 5 cột để cập nhật giai đoạn hoặc thả vào vùng cuối màn hình để Từ chối / Bảo lưu.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 sm:flex-none">
            <label
              htmlFor="pipeline-track-filter"
              className="whitespace-nowrap text-xs font-medium text-slate-500"
            >
              Mảng Webapp
            </label>
            <select
              id="pipeline-track-filter"
              value={trackFilter}
              onChange={(e) => onTrackChange(e.target.value)}
              className="w-full cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none sm:w-auto"
            >
              <option value="all">Tất cả mảng</option>
              {LEAD_TRACKS.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
          </div>

          {showAssigneeFilter && (
            <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 sm:flex-none">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              <label
                htmlFor="pipeline-assignee-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Phụ trách
              </label>
              <select
                id="pipeline-assignee-filter"
                value={assigneeFilter}
                onChange={(e) => onAssigneeChange(e.target.value)}
                className="w-full cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none sm:w-auto"
              >
                <option value="all">Tất cả nhân viên</option>
                {salesTeamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                    {member.status === "locked" ? " (Đã khóa)" : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lại</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
