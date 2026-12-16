import {
  AlertTriangle,
  CalendarClock,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Phone,
  RotateCcw,
  Search,
  User,
} from "lucide-react";
import { formatDueDateLabel, getTaskBucket } from "../../data/mockTasksData";
import { getTrackBadgeClass } from "../../data/mockLeadsData";

const GROUP_CONFIG = [
  {
    key: "overdue",
    title: "Quá hạn",
    subtitle: "Các lịch hẹn đã trễ hạn, cần ưu tiên xử lý ngay",
    icon: AlertTriangle,
    headerBg: "bg-red-50/70",
    titleClass: "text-red-700",
    badgeClass: "bg-red-100 text-red-700 border-red-200",
  },
  {
    key: "today",
    title: "Hôm nay",
    subtitle: "Danh sách cần chăm sóc trong ngày 16/12/2026",
    icon: Clock,
    headerBg: "bg-blue-50/60",
    titleClass: "text-blue-700",
    badgeClass: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    key: "upcoming",
    title: "Sắp tới",
    subtitle: "Lịch hẹn Follow-up các ngày tiếp theo",
    icon: CalendarClock,
    headerBg: "bg-sky-50/60",
    titleClass: "text-sky-700",
    badgeClass: "bg-sky-100 text-sky-700 border-sky-200",
  },
  {
    key: "done",
    title: "Đã hoàn thành",
    subtitle: "Các công việc đã ghi nhận kết quả trao đổi",
    icon: CheckCircle2,
    headerBg: "bg-green-50/60",
    titleClass: "text-green-700",
    badgeClass: "bg-green-100 text-green-700 border-green-200",
  },
];

export function TaskGroupList({
  tasks,
  selectedBucket,
  showAssigneeBadge,
  onCompleteTask,
  onRescheduleTask,
  onResetFilters,
}) {
  const visibleGroups =
    selectedBucket === "all"
      ? GROUP_CONFIG
      : GROUP_CONFIG.filter((group) => group.key === selectedBucket);

  const groupedTasks = visibleGroups
    .map((group) => {
      const items = tasks
        .filter((task) => getTaskBucket(task) === group.key)
        .sort((a, b) => {
          const dateCompare = a.dueDate.localeCompare(b.dueDate);
          if (dateCompare !== 0) {
            return dateCompare;
          }
          return a.time.localeCompare(b.time);
        });
      return { ...group, items };
    })
    .filter((group) => selectedBucket !== "all" || group.items.length > 0);

  if (tasks.length === 0 || groupedTasks.every((g) => g.items.length === 0)) {
    return (
      <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-900">
          Không tìm thấy lịch nhắc nào phù hợp
        </p>
        <p className="mb-1.5 text-[12.5px] text-slate-500">
          Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc trạng thái.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Đặt lại bộ lọc</span>
        </button>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {groupedTasks.map((group) => {
        const GroupIcon = group.icon;

        return (
          <section
            key={group.key}
            aria-label={`Nhóm công việc ${group.title}`}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)]"
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 sm:px-5 ${group.headerBg}`}
            >
              <div className="flex items-center gap-2.5">
                <GroupIcon
                  className={`h-[18px] w-[18px] shrink-0 ${group.titleClass}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <h2 className={`text-[14.5px] font-bold tracking-tight ${group.titleClass}`}>
                    {group.title}
                  </h2>
                  <p className="text-xs text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <span
                className={`inline-flex h-6 min-w-7 items-center justify-center rounded-full border px-2.5 text-xs font-bold tabular-nums ${group.badgeClass}`}
              >
                {group.items.length} việc
              </span>
            </div>

            <ul className="divide-y divide-slate-200">
              {group.items.map((task) => {
                const isDone = task.status === "done";
                const bucket = getTaskBucket(task);

                return (
                  <li
                    key={task.id}
                    className={`flex flex-col gap-3 p-4 transition-colors duration-150 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 ${
                      isDone ? "bg-slate-50/65" : "bg-white hover:bg-slate-50/75"
                    }`}
                  >
                    {/* Left: Time + Student + Task details */}
                    <div className="flex min-w-0 flex-1 flex-col gap-2.5 md:flex-row md:items-start md:gap-4">
                      {/* Time & Date column */}
                      <div className="flex shrink-0 flex-wrap items-center gap-2 md:w-[148px] md:flex-col md:items-start md:gap-1">
                        <span
                          className={`font-mono-num text-[14px] font-bold ${
                            bucket === "overdue"
                              ? "text-red-600"
                              : isDone
                                ? "text-slate-500"
                                : "text-slate-900"
                          }`}
                        >
                          {task.time}
                        </span>
                        <span className="text-xs font-medium text-slate-500 tabular-nums">
                          {formatDueDateLabel(task.dueDate)}
                        </span>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {bucket === "overdue" && (
                            <span className="inline-flex items-center rounded-[5px] border border-red-200 bg-red-50 px-1.5 py-0.5 text-[11px] font-bold text-red-600">
                              Quá hạn
                            </span>
                          )}
                          {task.urgent && !isDone && bucket !== "overdue" && (
                            <span className="inline-flex items-center rounded-[5px] border border-pink-200 bg-pink-50 px-1.5 py-0.5 text-[11px] font-bold text-[#DB2777]">
                              Gấp
                            </span>
                          )}
                          {task.isNew && !isDone && (
                            <span className="inline-flex items-center rounded-[5px] border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[11px] font-bold text-blue-600">
                              Mới
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Student & Content */}
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span
                            className={`text-[14px] font-bold ${
                              isDone ? "text-slate-500" : "text-slate-900"
                            }`}
                          >
                            {task.studentName}
                          </span>
                          <span className="font-mono-num inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                            {task.phone}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-semibold ${getTrackBadgeClass(
                              task.trackInterest
                            )}`}
                          >
                            {task.trackInterest}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11.5px] font-medium text-slate-600">
                            {task.background}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-blue-200/70 bg-blue-50/70 px-2 py-0.5 text-[11.5px] font-semibold text-blue-700">
                            {task.taskType}
                          </span>
                          {showAssigneeBadge && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11.5px] font-semibold text-slate-700">
                              <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
                              {task.assigneeName}
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-[13px] leading-snug ${
                            isDone ? "text-slate-500" : "text-slate-800"
                          }`}
                        >
                          {task.taskText}
                        </p>

                        {(task.callOutcome || task.note) && (
                          <div className="rounded-lg border border-green-200/80 bg-green-50/70 px-3 py-1.5 text-xs text-green-800">
                            {task.callOutcome && (
                              <span className="font-semibold">Kết quả: {task.callOutcome}. </span>
                            )}
                            {task.note && <span>Ghi chú: {task.note}</span>}
                            {task.completedAt && (
                              <span className="ml-2 text-green-700/80 tabular-nums">
                                ({task.completedAt})
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Quick Actions */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2 pt-1 lg:pt-0">
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-green-600/20 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                          Đã hoàn thành
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onRescheduleTask(task)}
                            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:flex-none lg:min-h-[34px] lg:text-[12.5px]"
                          >
                            <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Dời lịch</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onCompleteTask(task)}
                            className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:flex-none lg:min-h-[34px] lg:text-[12.5px] ${
                              bucket === "overdue" || task.urgent
                                ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#0284C7] text-white shadow-xs hover:from-[#1D4ED8] hover:to-[#0369A1]"
                                : "border-[#2563EB]/25 bg-blue-50 text-[#2563EB] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                            <span>Hoàn thành</span>
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
