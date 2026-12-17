import { RotateCcw, Search, Users, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { LEAD_TRACKS } from "../../data/mockLeadsData";
import {
  TUITION_STATUS_OPTIONS,
  UPSELL_FILTER_OPTIONS,
} from "../../data/mockStudentsData";

export function StudentFilterBar({
  searchQuery,
  onSearchChange,
  courseFilter,
  onCourseChange,
  tuitionFilter,
  onTuitionChange,
  upsellFilter,
  onUpsellChange,
  assigneeFilter,
  onAssigneeChange,
  showAssigneeFilter,
  canViewFinance,
  quickFilter,
  onResetFilters,
}) {
  const { salesTeamMembers } = useRole();
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    courseFilter !== "all" ||
    (canViewFinance && tuitionFilter !== "all") ||
    (canViewFinance && upsellFilter !== "all") ||
    (showAssigneeFilter && assigneeFilter !== "all") ||
    quickFilter !== "all";

  const filterColCount =
    1 + (canViewFinance ? 2 : 0) + (showAssigneeFilter ? 1 : 0);

  return (
    <section
      aria-label="Tìm kiếm và lọc học viên chính thức"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <label htmlFor="students-search-input" className="sr-only">
              Tìm theo Mã học viên, họ tên hoặc số điện thoại
            </label>
            <input
              id="students-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm theo Mã HV (HV-2026-...), Họ tên, SĐT hoặc lớp học..."
              autoComplete="off"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute top-1/2 right-2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Đặt lại bộ lọc</span>
            </button>
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
            filterColCount >= 4
              ? "lg:grid-cols-4"
              : filterColCount === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-1"
          }`}
        >
          <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
            <label
              htmlFor="student-course-filter"
              className="whitespace-nowrap text-xs font-medium text-slate-500"
            >
              Khóa học
            </label>
            <select
              id="student-course-filter"
              value={courseFilter}
              onChange={(e) => onCourseChange(e.target.value)}
              className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
            >
              <option value="all">Tất cả khóa Webapp</option>
              {LEAD_TRACKS.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
          </div>

          {canViewFinance && (
            <>
              <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
                <label
                  htmlFor="student-tuition-filter"
                  className="whitespace-nowrap text-xs font-medium text-slate-500"
                >
                  Học phí
                </label>
                <select
                  id="student-tuition-filter"
                  value={tuitionFilter}
                  onChange={(e) => onTuitionChange(e.target.value)}
                  className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
                >
                  <option value="all">Tất cả trạng thái</option>
                  {TUITION_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
                <label
                  htmlFor="student-upsell-filter"
                  className="whitespace-nowrap text-xs font-medium text-slate-500"
                >
                  Upsell
                </label>
                <select
                  id="student-upsell-filter"
                  value={upsellFilter}
                  onChange={(e) => onUpsellChange(e.target.value)}
                  className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
                >
                  <option value="all">Tất cả gợi ý</option>
                  {UPSELL_FILTER_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {showAssigneeFilter && (
            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              <label
                htmlFor="student-assignee-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Sales
              </label>
              <select
                id="student-assignee-filter"
                value={assigneeFilter}
                onChange={(e) => onAssigneeChange(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
              >
                <option value="all">Tất cả Sales</option>
                {salesTeamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                    {member.status === "locked" ? " (Đã khóa)" : ""}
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
