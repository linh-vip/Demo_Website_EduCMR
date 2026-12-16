import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { createInitialRoleStates, ROLE_CONFIGS } from "../data/mockDashboardData";

const RoleContext = createContext(null);

export function formatPhoneDisplay(rawPhone) {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `${digits.slice(0, 4)}.${digits.slice(4, 7)}.${digits.slice(7)}`;
  }
  return rawPhone.trim();
}

export function normalizeVietnameseText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

export function RoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState("sales");
  const [roleStates, setRoleStates] = useState(() => createInitialRoleStates());
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (title, message = "", variant = "success") => {
      toastIdRef.current += 1;
      const id = `toast-${toastIdRef.current}-${Date.now()}`;
      setToasts((prev) => [...prev, { id, title, message, variant }]);

      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const switchRole = useCallback(
    (nextRole) => {
      if (!ROLE_CONFIGS[nextRole] || nextRole === currentRole) {
        return;
      }
      setCurrentRole(nextRole);
      setFilterStatus("all");

      const nextConfig = ROLE_CONFIGS[nextRole];
      showToast(
        `Đã chuyển sang vai trò ${nextConfig.roleLabel}`,
        nextConfig.rbacNotice,
        "info"
      );
    },
    [currentRole, showToast]
  );

  const openAddLeadModal = useCallback(() => {
    setIsAddLeadModalOpen(true);
  }, []);

  const closeAddLeadModal = useCallback(() => {
    setIsAddLeadModalOpen(false);
  }, []);

  const addLead = useCallback(
    ({ fullName, phone, background, track, appointmentTime, priority, taskNote }) => {
      const formattedPhone = formatPhoneDisplay(phone);
      const isUrgent = priority === "urgent";
      const cleanNote = taskNote.trim() || "Gọi tư vấn lần 1 & gửi lộ trình học Webapp";

      const newTask = {
        id: `lead-${Date.now()}`,
        time: appointmentTime,
        urgent: isUrgent,
        isFirstCall: true,
        studentName: fullName.trim(),
        phone: formattedPhone,
        background,
        trackInterest: track,
        taskText: cleanNote,
        actionLabel: "Gọi ngay",
        status: "pending",
        note: "",
        isNew: true,
      };

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextFunnel = currentData.funnelStages.map((stage, idx) =>
          idx === 0 ? { ...stage, count: stage.count + 1 } : stage
        );
        const nextTracks = { ...currentData.tracks };
        if (Object.prototype.hasOwnProperty.call(nextTracks, track)) {
          nextTracks[track] += 1;
        }

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            tasks: [newTask, ...currentData.tasks],
            kpi: {
              ...currentData.kpi,
              leadsCount: currentData.kpi.leadsCount + 1,
              uncalledCount: currentData.kpi.uncalledCount + 1,
              conversionTotal: currentData.kpi.conversionTotal + 1,
            },
            funnelStages: nextFunnel,
            tracks: nextTracks,
          },
        };
      });

      setFilterStatus((prev) => (prev === "done" ? "all" : prev));
      setIsAddLeadModalOpen(false);

      showToast(
        "Đã thêm Lead mới thành công",
        `${fullName.trim()} (${formattedPhone}) đã được đưa lên đầu lịch Follow-up lúc ${appointmentTime}.`,
        "success"
      );
    },
    [currentRole, showToast]
  );

  const completeTask = useCallback(
    (taskId, note = "") => {
      const activeTasks = roleStates[currentRole]?.tasks || [];
      const targetTask = activeTasks.find((t) => t.id === taskId);
      if (!targetTask || targetTask.status === "done") {
        return;
      }

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextTasks = currentData.tasks.map((task) =>
          task.id === taskId
            ? { ...task, status: "done", note: note.trim() }
            : task
        );

        const nextUncalled =
          targetTask.isFirstCall && currentData.kpi.uncalledCount > 0
            ? currentData.kpi.uncalledCount - 1
            : currentData.kpi.uncalledCount;

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            tasks: nextTasks,
            kpi: {
              ...currentData.kpi,
              uncalledCount: nextUncalled,
            },
          },
        };
      });

      showToast(
        "Đã cập nhật trạng thái công việc",
        `Lịch hẹn với ${targetTask.studentName} đã chuyển sang Đã hoàn thành.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setFilterStatus("all");
  }, []);

  const activeRoleData = roleStates[currentRole];

  const pendingTasksCount = useMemo(
    () => activeRoleData.tasks.filter((item) => item.status !== "done").length,
    [activeRoleData.tasks]
  );

  const canAccess = useCallback(
    (allowedRoles) => {
      if (!allowedRoles || allowedRoles.length === 0) {
        return true;
      }
      return allowedRoles.includes(currentRole);
    },
    [currentRole]
  );

  const value = useMemo(
    () => ({
      currentRole,
      activeRoleData,
      pendingTasksCount,
      searchQuery,
      setSearchQuery,
      filterStatus,
      setFilterStatus,
      resetFilters,
      isAddLeadModalOpen,
      openAddLeadModal,
      closeAddLeadModal,
      switchRole,
      addLead,
      completeTask,
      toasts,
      showToast,
      dismissToast,
      canAccess,
    }),
    [
      currentRole,
      activeRoleData,
      pendingTasksCount,
      searchQuery,
      filterStatus,
      resetFilters,
      isAddLeadModalOpen,
      openAddLeadModal,
      closeAddLeadModal,
      switchRole,
      addLead,
      completeTask,
      toasts,
      showToast,
      dismissToast,
      canAccess,
    ]
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    throw new Error("useRole phải được sử dụng bên trong RoleProvider");
  }
  return ctx;
}
