import { RotateCcw, Search, Users, X } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { TASK_TYPE_OPTIONS } from "../../data/mockTasksData";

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
  const { salesTeamMembers } = useRole();
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    taskTypeFilter !== "all" ||
    (showAssigneeFilter && assigneeFilter !== "all") ||
    selectedBucket !== "all";

  return (
    <section
      aria-label="Bộ lọc danh sách lịch nhắc"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search input synced with global search */}
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="tasks-search-input" className="sr-only">
            Tìm kiếm theo tên học viên hoặc số điện thoại
          </label>
          <input
            id="tasks-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên học viên, SĐT, nội dung cần xử lý..."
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

        {/* Task Type filter */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
            <label
              htmlFor="task-type-filter"
              className="whitespace-nowrap text-xs font-medium text-slate-500"
            >
              Nghiệp vụ
            </label>
            <select
              id="task-type-filter"
              value={taskTypeFilter}
              onChange={(e) => onTaskTypeChange(e.target.value)}
              className="w-full cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none sm:w-auto"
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
            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20">
              <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              <label
                htmlFor="task-assignee-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Phụ trách
              </label>
              <select
                id="task-assignee-filter"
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
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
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
