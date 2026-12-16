import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { normalizeVietnameseText, useRole } from "../context/RoleContext";
import { getTaskBucket } from "../data/mockTasksData";
import { TaskSummaryBar } from "../components/tasks/TaskSummaryBar";
import { TaskFilterBar } from "../components/tasks/TaskFilterBar";
import { TaskGroupList } from "../components/tasks/TaskGroupList";
import { CompleteTaskModal } from "../components/tasks/CompleteTaskModal";
import { RescheduleTaskModal } from "../components/tasks/RescheduleTaskModal";
import { AddTaskModal } from "../components/tasks/AddTaskModal";

export function TasksPage() {
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    setSearchQuery,
    addTask,
    completeTask,
    rescheduleTask,
  } = useRole();

  const [selectedBucket, setSelectedBucket] = useState("all");
  const [taskTypeFilter, setTaskTypeFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const [taskToComplete, setTaskToComplete] = useState(null);
  const [taskToReschedule, setTaskToReschedule] = useState(null);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const showAssigneeTools = currentRole === "manager" || currentRole === "admin";
  const allTasks = activeRoleData.tasks;

  const baseFilteredTasks = useMemo(() => {
    const query = normalizeVietnameseText(searchQuery.trim());
    const queryDigits = searchQuery.replace(/\D/g, "");

    return allTasks.filter((task) => {
      if (taskTypeFilter !== "all" && task.taskType !== taskTypeFilter) {
        return false;
      }

      if (showAssigneeTools && assigneeFilter !== "all" && task.assigneeId !== assigneeFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeVietnameseText(
        `${task.studentName} ${task.phone} ${task.background} ${task.trackInterest} ${task.taskType} ${task.taskText} ${task.assigneeName || ""}`
      );
      const rawPhoneDigits = task.phone.replace(/\D/g, "");

      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits))
      );
    });
  }, [allTasks, searchQuery, taskTypeFilter, assigneeFilter, showAssigneeTools]);

  const bucketCounts = useMemo(() => {
    const counts = { overdue: 0, today: 0, upcoming: 0, done: 0 };
    baseFilteredTasks.forEach((task) => {
      const bucket = getTaskBucket(task);
      counts[bucket] += 1;
    });
    return counts;
  }, [baseFilteredTasks]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedBucket("all");
    setTaskTypeFilter("all");
    setAssigneeFilter("all");
  };

  return (
    <>
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Lịch nhắc Follow-up &amp; Chăm sóc học viên
          </h2>
          <p className="mt-0.5 text-[13px] text-slate-500">
            {showAssigneeTools
              ? `Quản lý lịch hẹn gọi tư vấn và chăm sóc học viên toàn đội (${allTasks.length} công việc)`
              : "Quản lý lịch hẹn gọi tư vấn và chăm sóc học viên trong ngày"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddTaskOpen(true)}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all duration-150 hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:self-auto lg:h-9 lg:min-h-9 lg:text-[13px]"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Tạo lịch nhắc mới</span>
        </button>
      </section>

      <TaskSummaryBar
        counts={bucketCounts}
        selectedBucket={selectedBucket}
        onSelectBucket={setSelectedBucket}
      />

      <TaskFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        taskTypeFilter={taskTypeFilter}
        onTaskTypeChange={setTaskTypeFilter}
        assigneeFilter={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        selectedBucket={selectedBucket}
        onResetFilters={handleResetFilters}
        showAssigneeFilter={showAssigneeTools}
      />

      <TaskGroupList
        tasks={baseFilteredTasks}
        selectedBucket={selectedBucket}
        showAssigneeBadge={showAssigneeTools}
        onCompleteTask={(task) => setTaskToComplete(task)}
        onRescheduleTask={(task) => setTaskToReschedule(task)}
        onResetFilters={handleResetFilters}
      />

      <CompleteTaskModal
        task={taskToComplete}
        onClose={() => setTaskToComplete(null)}
        onConfirm={completeTask}
      />

      <RescheduleTaskModal
        task={taskToReschedule}
        onClose={() => setTaskToReschedule(null)}
        onConfirm={rescheduleTask}
      />

      <AddTaskModal
        isOpen={isAddTaskOpen}
        showAssigneeSelect={showAssigneeTools}
        onClose={() => setIsAddTaskOpen(false)}
        onConfirm={addTask}
      />
    </>
  );
}
