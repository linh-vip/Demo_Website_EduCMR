import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { normalizeVietnameseText, useRole } from "../../context/RoleContext";
import { formatDueDateLabel, getTaskBucket } from "../../data/mockTasksData";
import { getTrackBadgeClass } from "../../data/mockLeadsData";

const FILTER_TABS = [
  { key: "all", label: "Tất cả" },
  { key: "urgent", label: "Gấp" },
  { key: "pending", label: "Chờ xử lý" },
  { key: "done", label: "Đã xong" },
];

export function FollowUpTableCard() {
  const {
    activeRoleData,
    filterStatus,
    setFilterStatus,
    searchQuery,
    resetFilters,
    completeTask,
  } = useRole();

  const [selectedTask, setSelectedTask] = useState(null);
  const [resultNote, setResultNote] = useState("");
  const noteInputRef = useRef(null);

  const tasks = activeRoleData.tasks;

  const counts = useMemo(
    () => ({
      all: tasks.length,
      urgent: tasks.filter((t) => t.urgent && t.status !== "done").length,
      pending: tasks.filter((t) => t.status !== "done").length,
      done: tasks.filter((t) => t.status === "done").length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return tasks.filter((task) => {
      const matchesTab =
        filterStatus === "all" ||
        (filterStatus === "urgent" && task.urgent && task.status !== "done") ||
        (filterStatus === "pending" && task.status !== "done") ||
        (filterStatus === "done" && task.status === "done");

      if (!matchesTab) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${task.studentName} ${task.phone} ${task.background} ${task.trackInterest} ${task.taskText}`
      );
      const rawPhoneDigits = task.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [tasks, filterStatus, searchQuery]);

  useEffect(() => {
    if (!selectedTask) {
      return undefined;
    }
    const frame = window.requestAnimationFrame(() => {
      noteInputRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedTask(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedTask]);

  const handleOpenActionModal = (task) => {
    setSelectedTask(task);
    setResultNote("");
  };

  const handleConfirmAction = (event) => {
    event.preventDefault();
    if (!selectedTask) {
      return;
    }
    completeTask(selectedTask.id, resultNote);
    setSelectedTask(null);
    setResultNote("");
  };

  return (
    <>
      <section
        aria-label="Lịch nhắc Follow-up ưu tiên hôm nay"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(15,23,42,0.08)]"
      >
        <div className="flex flex-col items-stretch gap-3 border-b border-slate-200 p-4 md:flex-row md:flex-wrap md:items-center md:justify-between md:px-5 md:py-[18px]">
          <div>
            <h2 className="text-[15px] font-bold tracking-tight text-slate-900">
              {activeRoleData.tableTitle}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              {activeRoleData.tableSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc trạng thái công việc"
            className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 sm:inline-flex sm:self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filterStatus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilterStatus(tab.key)}
                  className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 lg:min-h-[30px] lg:py-1 ${
                    isSelected
                      ? "bg-white text-slate-900 shadow-xs"
                      : "bg-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      isSelected
                        ? "bg-blue-50 text-[#2563EB]"
                        : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-5 py-9 text-center text-slate-500">
            <Search className="h-7 w-7 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-900">
              Không tìm thấy lịch nhắc phù hợp
            </p>
            <p className="mb-1.5 text-[12.5px] text-slate-500">
              Thử thay đổi từ khóa tìm kiếm hoặc chuyển bộ lọc trạng thái.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:min-h-9 lg:text-[13px]"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="w-full md:overflow-x-auto">
            <table className="block w-full text-left md:table md:border-collapse">
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
                  >
                    Giờ hẹn
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
                  >
                    Học viên tiềm năng
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
                  >
                    Nền tảng &amp; Mảng quan tâm
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-xs font-semibold text-slate-500"
                  >
                    Nội dung công việc cần xử lý
                  </th>
                  <th
                    scope="col"
                    className="w-[170px] whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-[11px] text-right text-xs font-semibold text-slate-500"
                  >
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody className="flex flex-col gap-3 p-3 md:table-row-group md:p-0">
                {filteredTasks.map((task) => {
                  const isDone = task.status === "done";
                  const bucket = getTaskBucket(task);

                  return (
                    <tr
                      key={task.id}
                      className={`flex flex-col gap-2.5 rounded-lg border border-slate-200 p-3.5 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50 ${
                        isDone ? "bg-slate-50/70" : "bg-white"
                      }`}
                    >
                      <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                          Giờ hẹn
                        </span>
                        <div className="inline-flex flex-wrap items-center gap-2">
                          <span className="font-mono-num text-[13.5px] font-bold text-slate-900">
                            {task.time}
                          </span>
                          {bucket === "overdue" && (
                            <span className="inline-flex items-center rounded-[5px] border border-red-600/20 bg-red-50 px-1.5 py-0.5 text-[11px] font-bold text-red-600">
                              Quá hạn
                            </span>
                          )}
                          {task.urgent && !isDone && bucket !== "overdue" && (
                            <span className="inline-flex items-center rounded-[5px] border border-pink-200 bg-pink-50 px-1.5 py-0.5 text-[11px] font-bold text-[#DB2777]">
                              Gấp
                            </span>
                          )}
                          {task.isNew && !isDone && (
                            <span className="inline-flex items-center rounded-[5px] border border-blue-600/20 bg-blue-50 px-1.5 py-0.5 text-[11px] font-bold text-blue-600">
                              Mới
                            </span>
                          )}
                          {bucket === "upcoming" && (
                            <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                              {formatDueDateLabel(task.dueDate)}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                          Học viên
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <span
                            className={`font-semibold ${
                              isDone ? "text-slate-500" : "text-slate-900"
                            }`}
                          >
                            {task.studentName}
                          </span>
                          <span className="font-mono-num text-xs text-slate-500">
                            {task.phone}
                          </span>
                        </div>
                      </td>

                      <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                          Lộ trình
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${getTrackBadgeClass(
                              task.trackInterest
                            )}`}
                          >
                            {task.trackInterest}
                          </span>
                          <span className="inline-flex rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                            {task.background}
                          </span>
                        </div>
                      </td>

                      <td className="flex flex-col gap-1 text-[13px] md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-[11px] font-semibold text-slate-500 md:hidden">
                          Công việc
                        </span>
                        <div className={isDone ? "text-slate-500" : "text-slate-900"}>
                          {task.taskText}
                        </div>
                        {(task.callOutcome || task.note) && (
                          <div className="mt-1 text-[11.5px] text-green-600">
                            {task.callOutcome && (
                              <span className="font-semibold">{task.callOutcome}. </span>
                            )}
                            {task.note && <span>Ghi chú: {task.note}</span>}
                          </div>
                        )}
                      </td>

                      <td className="pt-1 md:table-cell md:whitespace-nowrap md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                        {isDone ? (
                          <span className="inline-flex items-center justify-center gap-1 rounded-md border border-green-600/20 bg-green-50 px-2.5 py-1.5 text-xs font-semibold text-green-600">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                            Đã hoàn thành
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenActionModal(task)}
                            className={`inline-flex min-h-10 w-full items-center justify-center rounded-md border px-3.5 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] md:w-auto lg:h-[30px] lg:min-h-[30px] lg:px-3 lg:text-[12.5px] ${
                              task.urgent
                                ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#0284C7] text-white shadow-xs hover:from-[#1D4ED8] hover:to-[#0369A1]"
                                : "border-[#2563EB]/25 bg-blue-50 text-[#2563EB] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                            }`}
                          >
                            {task.actionLabel}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Quick Action Confirmation Modal */}
      {selectedTask && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="row-action-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTask(null);
            }
          }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
        >
          <div className="animate-modal-in max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
              <div>
                <h2 id="row-action-title" className="text-[15.5px] font-bold text-slate-900">
                  {selectedTask.actionLabel} — Hoàn thành công việc
                </h2>
                <p className="mt-0.5 text-[12.5px] text-slate-500">
                  {selectedTask.studentName} ({selectedTask.phone}) &bull; Hẹn lúc{" "}
                  {selectedTask.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                aria-label="Đóng hộp thoại"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={2} />
              </button>
            </div>

            <form onSubmit={handleConfirmAction} className="flex flex-col gap-3.5 p-[18px]">
              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[13px] text-slate-600">
                {selectedTask.taskText}
              </p>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="action-result-note"
                  className="text-[12.5px] font-semibold text-slate-900"
                >
                  Ghi chú kết quả trao đổi (tuỳ chọn)
                </label>
                <textarea
                  ref={noteInputRef}
                  id="action-result-note"
                  rows={3}
                  value={resultNote}
                  onChange={(e) => setResultNote(e.target.value)}
                  placeholder="Ví dụ: Đã gọi trao đổi lộ trình, học viên hẹn học thử tối thứ 5..."
                  className="min-h-[84px] w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:text-[13px]"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-green-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
                >
                  Đánh dấu Đã hoàn thành
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
