import { RotateCcw, Search, Users } from "lucide-react";
import { SALES_TEAM_MEMBERS, TASK_TYPE_OPTIONS } from "../../data/mockTasksData";

export function TaskFilterBar({
  searchQuery,
  onSearchChange,
  taskTypeFilter,
  onTaskTypeChange,
  assigneeFilter,
  onAssigneeChange,
  selectedBucket,
  onResetFilters,
  showAssigneeFilter,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    taskTypeFilter !== "all" ||
    (showAssigneeFilter && assigneeFilter !== "all") ||
    selectedBucket !== "all";

  return (
    <section
      aria-label="Bộ lọc danh sách lịch nhắc"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search input synced with global search */}
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="tasks-search-input" className="sr-only">
            Tìm kiếm theo tên học viên hoặc số điện thoại
          </label>
          <input
            id="tasks-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên học viên, SĐT, nội dung cần xử lý..."
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 transition-colors duration-150 hover:border-slate-300 focus-visible:border-blue-600 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:h-9 lg:text-[13px]"
          />
        </div>

        {/* Task Type filter */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
            <label
              htmlFor="task-type-filter"
              className="whitespace-nowrap text-xs font-semibold text-slate-500"
            >
              Nghiệp vụ
            </label>
            <select
              id="task-type-filter"
              value={taskTypeFilter}
              onChange={(e) => onTaskTypeChange(e.target.value)}
              className="w-full cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
            >
              <option value="all">Tất cả loại việc</option>
              {TASK_TYPE_OPTIONS.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption}
                </option>
              ))}
            </select>
          </div>

          {/* Assignee filter: Hidden for Sales & Mentor, Visible for Manager & Admin */}
          {showAssigneeFilter && (
            <div className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:h-9">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
              <label
                htmlFor="task-assignee-filter"
                className="whitespace-nowrap text-xs font-semibold text-slate-500"
              >
                Phụ trách
              </label>
              <select
                id="task-assignee-filter"
                value={assigneeFilter}
                onChange={(e) => onAssigneeChange(e.target.value)}
                className="w-full cursor-pointer border-none bg-transparent text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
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

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-9"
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
