import { Calendar, Download, Layers, RotateCcw } from "lucide-react";
import { REPORT_PERIOD_OPTIONS, REPORT_TRACK_OPTIONS } from "../../data/mockReportsData";

export function ReportFilterBar({
  selectedPeriod,
  selectedTrack,
  onChangePeriod,
  onChangeTrack,
  onResetFilters,
  onExportExcel,
  isExporting = false,
}) {
  const hasActiveFilter = selectedPeriod !== "month_12_2026" || selectedTrack !== "all";

  return (
    <section
      aria-label="Bộ lọc báo cáo doanh thu"
      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
          <label
            htmlFor="report-period-select"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap"
          >
            <Calendar className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={2} aria-hidden="true" />
            <span>Kỳ báo cáo:</span>
          </label>
          <select
            id="report-period-select"
            name="reportPeriod"
            value={selectedPeriod}
            onChange={(e) => onChangePeriod(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
          >
            {REPORT_PERIOD_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
          <label
            htmlFor="report-track-select"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap"
          >
            <Layers className="h-3.5 w-3.5 text-[#06B6D4]" strokeWidth={2} aria-hidden="true" />
            <span>Mảng khóa học:</span>
          </label>
          <select
            id="report-track-select"
            name="reportTrack"
            value={selectedTrack}
            onChange={(e) => onChangeTrack(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
          >
            {REPORT_TRACK_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Mặc định T12/2026</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onExportExcel}
          disabled={isExporting}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50"
        >
          <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>{isExporting ? "Đang xuất tệp..." : "Xuất báo cáo Excel"}</span>
        </button>
      </div>
    </section>
  );
}
