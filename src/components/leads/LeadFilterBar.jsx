import { RotateCcw, Search, Users } from "lucide-react";
import {
  LEAD_BACKGROUNDS,
  LEAD_SOURCES,
  LEAD_STATUSES,
  LEAD_TRACKS,
} from "../../data/mockLeadsData";
import { SALES_TEAM_MEMBERS } from "../../data/mockTasksData";

export function LeadFilterBar({
  searchQuery,
  onSearchChange,
  trackFilter,
  onTrackChange,
  backgroundFilter,
  onBackgroundChange,
  statusFilter,
  onStatusChange,
  sourceFilter,
  onSourceChange,
  assigneeFilter,
  onAssigneeChange,
  showAssigneeFilter,
  onResetFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    trackFilter !== "all" ||
    backgroundFilter !== "all" ||
    statusFilter !== "all" ||
    sourceFilter !== "all" ||
    (showAssigneeFilter && assigneeFilter !== "all");

  return (
    <section
      aria-label="Tìm kiếm và lọc hồ sơ học viên tiềm năng"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="flex flex-col gap-3">
        {/* Top Row: Search + Reset */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <label htmlFor="leads-search-input" className="sr-only">
              Tìm theo họ tên, số điện thoại, email hoặc mục tiêu học tập
            </label>
            <input
              id="leads-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tên học viên, SĐT, email, mục tiêu học Webapp..."
              autoComplete="off"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 transition-colors duration-150 hover:border-slate-300 focus-visible:border-blue-600 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:h-9 lg:text-[13px]"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-[13px] font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-9"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lại bộ lọc</span>
            </button>
          )}
        </div>

        {/* Bottom Row: 4 Webapp Filters + Assignee Filter (Manager/Admin only) */}
        <div
          className={`grid grid-cols-1 gap-2 sm:grid-cols-2 ${
            showAssigneeFilter ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
            <label
              htmlFor="lead-track-filter"
              className="whitespace-nowrap text-xs font-semibold text-slate-500"
            >
              Mảng
            </label>
            <select
              id="lead-track-filter"
              value={trackFilter}
              onChange={(e) => onTrackChange(e.target.value)}
              className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <option value="all">Tất cả mảng Webapp</option>
              {LEAD_TRACKS.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
          </div>

          <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
            <label
              htmlFor="lead-background-filter"
              className="whitespace-nowrap text-xs font-semibold text-slate-500"
            >
              Nền tảng
            </label>
            <select
              id="lead-background-filter"
              value={backgroundFilter}
              onChange={(e) => onBackgroundChange(e.target.value)}
              className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <option value="all">Tất cả nền tảng</option>
              {LEAD_BACKGROUNDS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
            <label
              htmlFor="lead-status-filter"
              className="whitespace-nowrap text-xs font-semibold text-slate-500"
            >
              Trạng thái
            </label>
            <select
              id="lead-status-filter"
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <option value="all">Tất cả trạng thái</option>
              {LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
            <label
              htmlFor="lead-source-filter"
              className="whitespace-nowrap text-xs font-semibold text-slate-500"
            >
              Nguồn
            </label>
            <select
              id="lead-source-filter"
              value={sourceFilter}
              onChange={(e) => onSourceChange(e.target.value)}
              className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <option value="all">Tất cả nguồn Lead</option>
              {LEAD_SOURCES.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>

          {showAssigneeFilter && (
            <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 sm:col-span-2 lg:col-span-1 lg:h-9">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
              <label
                htmlFor="lead-assignee-filter"
                className="whitespace-nowrap text-xs font-semibold text-slate-500"
              >
                Phụ trách
              </label>
              <select
                id="lead-assignee-filter"
                value={assigneeFilter}
                onChange={(e) => onAssigneeChange(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <option value="all">Tất cả nhân viên</option>
                {SALES_TEAM_MEMBERS.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
