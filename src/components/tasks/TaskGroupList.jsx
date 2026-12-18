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
    titleClass: "text-[#2563EB]",
    badgeClass: "bg-blue-100 text-[#2563EB] border-blue-200",
  },
  {
    key: "upcoming",
    title: "Sắp tới",
    subtitle: "Lịch hẹn Follow-up các ngày tiếp theo",
    icon: CalendarClock,
    headerBg: "bg-cyan-50/60",
    titleClass: "text-[#0891B2]",
    badgeClass: "bg-cyan-100 text-[#0891B2] border-cyan-200",
  },
  {
    key: "done",
    title: "Đã hoàn thành",
    subtitle: "Các công việc đã ghi nhận kết quả trao đổi",
    icon: CheckCircle2,
    headerBg: "bg-emerald-50/60",
    titleClass: "text-emerald-700",
    badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200",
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
      <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
        <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-base font-semibold text-slate-800">
          Không tìm thấy lịch nhắc nào phù hợp
        </p>
        <p className="mb-1.5 text-sm text-slate-600">
          Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc trạng thái.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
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
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 ${group.headerBg}`}
            >
              <div className="flex items-center gap-2.5">
                <GroupIcon
                  className={`h-[18px] w-[18px] shrink-0 ${group.titleClass}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <h2 className={`text-base font-semibold ${group.titleClass}`}>
                    {group.title}
                  </h2>
                  <p className="text-xs font-medium text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <span
                className={`inline-flex h-6 min-w-7 items-center justify-center rounded-full border px-2.5 text-xs font-medium tabular-nums ${group.badgeClass}`}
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
                    className={`flex flex-col gap-3 p-5 transition-colors duration-150 lg:flex-row lg:items-center lg:justify-between lg:gap-4 ${
                      isDone ? "bg-slate-50/65" : "bg-white hover:bg-slate-50/75"
                    }`}
                  >
                    {/* Left: Time + Student + Task details */}
                    <div className="flex min-w-0 flex-1 flex-col gap-2.5 md:flex-row md:items-start md:gap-4">
                      {/* Time & Date column */}
                      <div className="flex shrink-0 flex-wrap items-center gap-2 md:w-[148px] md:flex-col md:items-start md:gap-1">
                        <span
                          className={`font-mono text-sm font-bold tabular-nums ${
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
                            <span className="inline-flex items-center rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600">
                              Quá hạn
                            </span>
                          )}
                          {task.urgent && !isDone && bucket !== "overdue" && (
                            <span className="inline-flex items-center rounded-md border border-pink-200 bg-pink-50 px-2 py-0.5 text-xs font-medium text-[#EC4899]">
                              Gấp
                            </span>
                          )}
                          {task.isNew && !isDone && (
                            <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-[#2563EB]">
                              Mới
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Student & Content */}
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span
                            className={`text-sm font-semibold ${
                              isDone ? "text-slate-500" : "text-slate-900"
                            }`}
                          >
                            {task.studentName}
                          </span>
                          <span className="font-mono inline-flex items-center gap-1 text-xs font-medium text-slate-500 tabular-nums">
                            <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                            {task.phone}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${getTrackBadgeClass(
                              task.trackInterest
                            )}`}
                          >
                            {task.trackInterest}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                            {task.background}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-[#2563EB]">
                            {task.taskType}
                          </span>
                          {showAssigneeBadge && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700">
                              <User className="h-3 w-3 text-slate-400" strokeWidth={2} aria-hidden="true" />
                              {task.assigneeName}
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-sm leading-snug ${
                            isDone ? "text-slate-500" : "text-slate-600"
                          }`}
                        >
                          {task.taskText}
                        </p>

                        {(task.callOutcome || task.note) && (
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-medium text-emerald-800">
                            {task.callOutcome && (
                              <span className="font-semibold">Kết quả: {task.callOutcome}. </span>
                            )}
                            {task.note && <span>Ghi chú: {task.note}</span>}
                            {task.completedAt && (
                              <span className="ml-2 text-emerald-700/80 tabular-nums">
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
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                          Đã hoàn thành
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onRescheduleTask(task)}
                            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:flex-none"
                          >
                            <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Dời lịch</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onCompleteTask(task)}
                            className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:flex-none ${
                              bucket === "overdue" || task.urgent
                                ? "border-transparent bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-sm hover:brightness-105"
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
