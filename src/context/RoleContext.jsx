import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { createInitialRoleStates, ROLE_CONFIGS } from "../data/mockDashboardData";
import {
  COURSE_TUITION_MAP,
  formatVnd,
  getInitialLeadsForRole,
  PIPELINE_COLUMNS,
  STAGE_TO_STATUS,
  STATUS_TO_STAGE,
} from "../data/mockLeadsData";
import { getInitialStudentsForRole } from "../data/mockStudentsData";
import { getInitialClasses, getInitialCourses } from "../data/mockCoursesData";
import {
  formatDueDateLabel,
  getInitialTasksForRole,
  SALES_TEAM_MEMBERS,
  TODAY_DATE,
} from "../data/mockTasksData";
import { getInitialTrialsForRole } from "../data/mockTrialsData";
import {
  ADMIN_ROLE_META,
  createDefaultNotificationPrefs,
  getAdminUserInitials,
  getInitialAdminUsers,
  getInitialAuditLogs,
  getInitialRolePermissions,
  getInitialSystemConfig,
  PERMISSION_MODULES,
} from "../data/mockAdminData";

const CURRENT_USER_ID_BY_ROLE = {
  admin: "usr-admin-1",
  manager: "usr-manager-1",
  sales: "usr-sales-1",
  mentor: "usr-mentor-1",
};

const RoleContext = createContext(null);

const STATUS_TO_STAGE_INDEX = Object.fromEntries(
  PIPELINE_COLUMNS.map((col) => [col.status, col.stageIndex])
);

function resolveStageAndStatus(stageOrStatus) {
  if (STAGE_TO_STATUS[stageOrStatus]) {
    return { stage: stageOrStatus, status: STAGE_TO_STATUS[stageOrStatus] };
  }
  if (STATUS_TO_STAGE[stageOrStatus]) {
    return { stage: STATUS_TO_STAGE[stageOrStatus], status: stageOrStatus };
  }
  return { stage: "new", status: "Mới - Chưa gọi" };
}

const REVENUE_BASE_MAP = {
  sales: { amount: 126000000, target: 150000000, targetLabel: "150 triệu" },
  manager: { amount: 642000000, target: 700000000, targetLabel: "700 triệu" },
  admin: { amount: 1280000000, target: 1350000000, targetLabel: "1.35 tỷ" },
  mentor: { amount: 0, target: 0, targetLabel: "" },
};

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

function buildInitialAllRoles() {
  const baseStates = createInitialRoleStates();
  Object.keys(baseStates).forEach((roleKey) => {
    baseStates[roleKey].tasks = getInitialTasksForRole(roleKey);
    baseStates[roleKey].leads = getInitialLeadsForRole(roleKey);
    baseStates[roleKey].students = getInitialStudentsForRole(roleKey);
    baseStates[roleKey].trials = getInitialTrialsForRole(roleKey);
    baseStates[roleKey].courses = getInitialCourses();
    baseStates[roleKey].classes = getInitialClasses();
    const revConfig = REVENUE_BASE_MAP[roleKey];
    if (revConfig) {
      baseStates[roleKey].kpi.revenueAmount = revConfig.amount;
      baseStates[roleKey].kpi.revenueTarget = revConfig.target;
      baseStates[roleKey].kpi.revenueTargetLabel = revConfig.targetLabel;
    }
  });
  return baseStates;
}

function getDefaultAssignee(roleKey) {
  if (roleKey === "mentor") {
    return { id: "mentor-hoang-anh", name: "Hoàng Anh" };
  }
  return { id: "sales-tuan", name: "Minh Tuấn" };
}

function getCurrentTimeStampLabel() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `16/12/2026 ${hh}:${mm}`;
}

function syncFunnelStages(funnelStages, prevStatus, nextStatus) {
  if (prevStatus === nextStatus) {
    return funnelStages;
  }
  const prevIdx = STATUS_TO_STAGE_INDEX[prevStatus];
  const nextIdx = STATUS_TO_STAGE_INDEX[nextStatus];

  return funnelStages.map((stage, idx) => {
    let nextCount = stage.count;
    if (typeof prevIdx === "number" && idx === prevIdx && nextCount > 0) {
      nextCount -= 1;
    }
    if (typeof nextIdx === "number" && idx === nextIdx) {
      nextCount += 1;
    }
    return nextCount === stage.count ? stage : { ...stage, count: nextCount };
  });
}

function formatMillionOrBillion(amount) {
  if (amount >= 1000000000) {
    return `${(amount / 1000000000).toFixed(2)} tỷ`;
  }
  return `${Math.round(amount / 1000000)}`;
}

function roleOwnsAssignee(roleKey, assigneeId) {
  if (roleKey === "manager" || roleKey === "admin") {
    return true;
  }
  if (roleKey === "sales") {
    return assigneeId === "sales-tuan";
  }
  return false;
}

function mapAllRoles(prev, updater) {
  const next = {};
  Object.keys(prev).forEach((roleKey) => {
    next[roleKey] = updater(prev[roleKey], roleKey);
  });
  return next;
}

function applyKpiMetrics(
  kpi,
  roleKey,
  { revenueDelta = 0, conversionDelta = 0, uncalledDelta = 0, leadsDelta = 0, trialsDelta = 0 } = {}
) {
  if (!kpi) {
    return kpi;
  }
  const nextKpi = { ...kpi };
  if (leadsDelta) {
    nextKpi.leadsCount = Math.max(0, (nextKpi.leadsCount || 0) + leadsDelta);
    nextKpi.conversionTotal = Math.max(0, (nextKpi.conversionTotal || 0) + leadsDelta);
  }
  if (trialsDelta) {
    nextKpi.trialsCount = Math.max(0, (nextKpi.trialsCount || 0) + trialsDelta);
  }
  if (uncalledDelta) {
    nextKpi.uncalledCount = Math.max(0, (nextKpi.uncalledCount || 0) + uncalledDelta);
  }
  if (conversionDelta) {
    nextKpi.conversionWon = Math.max(0, (nextKpi.conversionWon || 0) + conversionDelta);
  }
  if (revenueDelta && nextKpi.revenueTarget > 0) {
    const updatedAmount = Math.max(0, (nextKpi.revenueAmount || 0) + revenueDelta);
    const pct = Math.min(100, Math.round((updatedAmount / nextKpi.revenueTarget) * 100));
    const exactPct = ((updatedAmount / nextKpi.revenueTarget) * 100).toFixed(1);
    nextKpi.revenueAmount = updatedAmount;
    nextKpi.revenueValue = formatVnd(updatedAmount);
    nextKpi.revenueProgress = pct;
    nextKpi.revenueMeta = `${
      roleKey === "sales" ? `${pct}%` : `${exactPct}%`
    } KPI (${formatMillionOrBillion(updatedAmount)} / ${nextKpi.revenueTargetLabel})`;
  }
  return nextKpi;
}

export function RoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState("sales");
  const [roleStates, setRoleStates] = useState(() => buildInitialAllRoles());
  const [users, setUsers] = useState(() => getInitialAdminUsers());
  const [rolePermissions, setRolePermissions] = useState(() => getInitialRolePermissions());
  const [systemConfig, setSystemConfig] = useState(() => getInitialSystemConfig());
  const [auditLogs, setAuditLogs] = useState(() => getInitialAuditLogs());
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

  const addAuditLog = useCallback(
    ({ action, module, target, detail, severity = "info", actorName, actorRole }) => {
      const resolvedActorName =
        actorName || roleStates[currentRole]?.userName || "Quốc Bảo";
      const resolvedActorRole =
        actorRole || ADMIN_ROLE_META[currentRole]?.label || "Quản trị viên";
      const newEntry = {
        id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: getCurrentTimeStampLabel(),
        actorName: resolvedActorName,
        actorRole: resolvedActorRole,
        module,
        action,
        target,
        detail,
        severity,
      };
      setAuditLogs((prev) => [newEntry, ...prev]);
      return newEntry;
    },
    [currentRole, roleStates]
  );

  const salesTeamMembers = useMemo(() => {
    const fromUsers = users
      .filter((u) => u.roleKey === "sales")
      .map((u) => ({
        id: u.crmAssigneeId || u.id,
        userId: u.id,
        name: u.fullName,
        status: u.status,
        monthlyKpiTarget: u.monthlyKpiTarget,
      }));
    return fromUsers.length > 0 ? fromUsers : SALES_TEAM_MEMBERS;
  }, [users]);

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
      const cleanName = fullName.trim();
      const cleanNote = taskNote.trim() || "Gọi tư vấn lần 1 & gửi lộ trình học Webapp";
      const defaultAssignee = getDefaultAssignee(currentRole);
      const timestamp = getCurrentTimeStampLabel();
      const newLeadId = `lead-${Date.now()}`;

      const newTask = {
        id: `tsk-${Date.now()}`,
        leadId: newLeadId,
        dueDate: TODAY_DATE,
        time: appointmentTime,
        urgent: isUrgent,
        isFirstCall: true,
        studentName: cleanName,
        phone: formattedPhone,
        background,
        trackInterest: track,
        taskType: "Gọi tư vấn lần 1",
        taskText: cleanNote,
        actionLabel: "Gọi ngay",
        assigneeId: defaultAssignee.id,
        assigneeName: defaultAssignee.name,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
        isNew: true,
      };

      const newLead = {
        id: newLeadId,
        fullName: cleanName,
        phone: formattedPhone,
        email: "",
        source: "Landing Page",
        background,
        trackInterest: track,
        stage: "new",
        status: "Mới - Chưa gọi",
        urgent: isUrgent,
        expectedTuition: COURSE_TUITION_MAP[track] || 18500000,
        scholarshipPercent: 0,
        scholarshipStatus: "none",
        hoursSinceLastContact: 0,
        lostReason: "",
        enrollmentInfo: null,
        goal: `Tìm hiểu lộ trình ${track}`,
        currentJobOrSchool: "Chưa cập nhật",
        preferredSchedule: "Linh hoạt",
        createdAt: timestamp,
        lastContactAt: "Chưa gọi lần 1",
        assigneeId: defaultAssignee.id,
        assigneeName: defaultAssignee.name,
        trialBooking: null,
        callLogs: [
          {
            id: `log-${Date.now()}`,
            timestamp,
            author: defaultAssignee.name,
            type: "system",
            outcome: "Tạo hồ sơ Lead mới & đặt lịch gọi lần 1",
            note: `${cleanNote} (Hẹn lúc ${appointmentTime} hôm nay).`,
          },
        ],
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          if (!roleOwnsAssignee(roleKey, defaultAssignee.id)) {
            return slice;
          }
          const nextFunnel = slice.funnelStages.map((stage, idx) =>
            idx === 0 ? { ...stage, count: stage.count + 1 } : stage
          );
          const nextTracks = { ...slice.tracks };
          if (Object.prototype.hasOwnProperty.call(nextTracks, track)) {
            nextTracks[track] += 1;
          }
          return {
            ...slice,
            leads: [newLead, ...(slice.leads || [])],
            tasks: [newTask, ...slice.tasks],
            kpi: applyKpiMetrics(slice.kpi, roleKey, { leadsDelta: 1, uncalledDelta: 1 }),
            funnelStages: nextFunnel,
            tracks: nextTracks,
          };
        })
      );

      setFilterStatus((prev) => (prev === "done" ? "all" : prev));
      setIsAddLeadModalOpen(false);

      showToast(
        "Đã thêm Lead mới thành công",
        `${cleanName} (${formattedPhone}) đã được cập nhật vào danh sách học viên tiềm năng và lịch hẹn lúc ${appointmentTime}.`,
        "success"
      );
    },
    [currentRole, showToast]
  );

  const movePipelineStage = useCallback(
    (leadId, nextStageOrStatus) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      const { stage: resolvedStage, status: resolvedStatus } =
        resolveStageAndStatus(nextStageOrStatus);
      if (!targetLead || (targetLead.stage === resolvedStage && targetLead.status === resolvedStatus)) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const wasUncalled = targetLead.status === "Mới - Chưa gọi" || targetLead.stage === "new";
      const movedFromUncalled = wasUncalled && resolvedStage !== "new";

      const moveLog = {
        id: `log-move-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "system",
        outcome: `Chuyển giai đoạn trên Pipeline → "${resolvedStatus}"`,
        note: `Từ "${targetLead.status}" sang "${resolvedStatus}".`,
      };

      const wasEnrolled =
        targetLead.stage === "enrolled" || targetLead.status === "Chốt nhập học";
      const movedFromEnrolled = wasEnrolled && resolvedStage !== "enrolled";

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          if (!sliceLead) {
            return slice;
          }
          const nextLeads = slice.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  stage: resolvedStage,
                  status: resolvedStatus,
                  urgent: resolvedStage === "new" ? lead.urgent : false,
                  hoursSinceLastContact: 0,
                  lastContactAt: timestamp,
                  callLogs: [moveLog, ...(lead.callLogs || [])],
                }
              : lead
          );
          return {
            ...slice,
            leads: nextLeads,
            funnelStages: syncFunnelStages(slice.funnelStages, sliceLead.status, resolvedStatus),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: movedFromUncalled ? -1 : 0,
              conversionDelta: movedFromEnrolled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        "Đã cập nhật giai đoạn Phễu tuyển sinh",
        `${targetLead.fullName} đã chuyển sang "${resolvedStatus}".`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const quoteScholarship = useCallback(
    (leadId, { trackInterest, baseTuition, scholarshipPercent, scholarshipStatus, note }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return;
      }

      const cleanBase = Number(baseTuition) || targetLead.expectedTuition || 18500000;
      const pct = Number(scholarshipPercent) || 0;
      const finalTuition = Math.round(cleanBase * (1 - pct / 100));
      const resolvedTrack = trackInterest || targetLead.trackInterest;
      const maxSalesScholarship = Number(systemConfig.maxSalesScholarship ?? 15);
      const isSalesPending = currentRole === "sales" && pct > maxSalesScholarship;
      const resolvedApproval =
        pct === 0
          ? "none"
          : isSalesPending
            ? "pending"
            : scholarshipStatus || "approved";

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const wasUncalled = targetLead.status === "Mới - Chưa gọi" || targetLead.stage === "new";

      const quoteLog = {
        id: `log-quote-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "call",
        outcome:
          pct > 0
            ? `Lập báo giá ${resolvedTrack}: ${formatVnd(finalTuition)} (Học bổng ${pct}% • ${
                resolvedApproval === "approved" ? "Đã duyệt" : "Chờ Manager duyệt"
              })`
            : `Lập báo giá ${resolvedTrack} chuẩn ${formatVnd(finalTuition)}`,
        note: note.trim() || "Đã gửi bảng học phí chi tiết và lộ trình trả góp 0%.",
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          if (!sliceLead) {
            return slice;
          }
          const nextLeads = slice.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  trackInterest: resolvedTrack,
                  stage: "quote",
                  status: "Đã báo giá / Học bổng",
                  urgent: false,
                  expectedTuition: finalTuition,
                  scholarshipPercent: pct,
                  scholarshipStatus: resolvedApproval,
                  hoursSinceLastContact: 0,
                  lastContactAt: timestamp,
                  callLogs: [quoteLog, ...(lead.callLogs || [])],
                }
              : lead
          );
          const sliceWasEnrolled =
            sliceLead.stage === "enrolled" || sliceLead.status === "Chốt nhập học";
          return {
            ...slice,
            leads: nextLeads,
            funnelStages: syncFunnelStages(
              slice.funnelStages,
              sliceLead.status,
              "Đã báo giá / Học bổng"
            ),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: wasUncalled ? -1 : 0,
              conversionDelta: sliceWasEnrolled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        resolvedApproval === "pending"
          ? "Đã lập báo giá (Chờ Manager duyệt học bổng)"
          : "Đã lập Báo giá & Xét học bổng",
        `${targetLead.fullName} • Học phí sau ưu đãi: ${formatVnd(finalTuition)}.`,
        resolvedApproval === "pending" ? "info" : "success"
      );
    },
    [currentRole, roleStates, showToast, systemConfig.maxSalesScholarship]
  );

  const approveScholarship = useCallback(
    (leadId) => {
      if (currentRole !== "manager" && currentRole !== "admin") {
        showToast(
          "Không đủ quyền phê duyệt",
          `Chỉ Trưởng phòng hoặc Quản trị viên mới được duyệt học bổng vượt ${systemConfig.maxSalesScholarship ?? 15}%.`,
          "info"
        );
        return;
      }

      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead || targetLead.scholarshipStatus !== "pending") {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Quản lý";
      const approveLog = {
        id: `log-approve-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "call",
        outcome: `Đã duyệt học bổng ${targetLead.scholarshipPercent}%`,
        note: `Mở khóa chuyển sang giai đoạn Chốt nhập học.`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const hasLead = (slice.leads || []).some((l) => l.id === leadId);
          if (!hasLead) {
            return slice;
          }
          return {
            ...slice,
            leads: slice.leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    scholarshipStatus: "approved",
                    callLogs: [approveLog, ...(lead.callLogs || [])],
                  }
                : lead
            ),
          };
        })
      );

      showToast(
        "Đã phê duyệt học bổng",
        `${targetLead.fullName} (giảm ${targetLead.scholarshipPercent}%) đã sẵn sàng chốt nhập học.`,
        "success"
      );

      addAuditLog({
        module: "Phễu tuyển sinh",
        action: "Phê duyệt học bổng vượt trần",
        target: `Hồ sơ ${targetLead.fullName}`,
        detail: `Đã duyệt mức học bổng ${targetLead.scholarshipPercent}% (ngưỡng Sales ${
          systemConfig.maxSalesScholarship ?? 15
        }%) bởi ${authorName} (${ADMIN_ROLE_META[currentRole]?.label || currentRole}).`,
        severity: "important",
      });
    },
    [addAuditLog, currentRole, roleStates, showToast, systemConfig.maxSalesScholarship]
  );

  const enrollLead = useCallback(
    (leadId, { classCode, paymentMethod, tuitionPaid, note }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return false;
      }

      if (targetLead.scholarshipStatus === "pending") {
        showToast(
          "Không thể chốt nhập học",
          `Hồ sơ ${targetLead.fullName} có học bổng ${targetLead.scholarshipPercent}% đang chờ Manager/Admin duyệt.`,
          "info"
        );
        return false;
      }

      const netTuition = Number(tuitionPaid) || targetLead.expectedTuition || 18500000;
      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const alreadyEnrolled =
        targetLead.stage === "enrolled" || targetLead.status === "Chốt nhập học";
      const wasUncalled =
        targetLead.stage === "new" || targetLead.status === "Mới - Chưa gọi";

      const enrollLog = {
        id: `log-enroll-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "trial",
        outcome: `Chốt nhập học lớp ${classCode} (${formatVnd(netTuition)})`,
        note: `${paymentMethod}${note.trim() ? ` — ${note.trim()}` : ""}`,
      };

      const isSplitPayment = paymentMethod.includes("2 đợt");
      const firstInstallment = isSplitPayment ? Math.round(netTuition * 0.6) : netTuition;
      const secondInstallment = isSplitPayment ? netTuition - firstInstallment : 0;

      const newStudent = {
        id: `stu-${targetLead.id}`,
        leadId: targetLead.id,
        studentCode: `HV-2026-${String(Math.floor(100 + (Date.now() % 900)))}`,
        fullName: targetLead.fullName,
        phone: targetLead.phone,
        email: targetLead.email || "",
        background: targetLead.background,
        classCode,
        trackInterest: targetLead.trackInterest,
        mentorName: "Hoàng Anh",
        assigneeId: targetLead.assigneeId,
        assigneeName: targetLead.assigneeName,
        enrolledAt: "16/12/2026",
        progressPercent: 10,
        completedModules: 0,
        totalModules: targetLead.trackInterest === "Fullstack Webapp" ? 8 : 6,
        attendanceRate: 100,
        isCapstonePhase: false,
        capstoneProjectTitle: `Đồ án ${targetLead.trackInterest} (Chưa mở)`,
        capstoneScore: null,
        modules: [
          { name: "1. Khởi động & Setup môi trường Webapp", status: "Đang thực hiện" },
          { name: "2. Tư duy lập trình & Cấu trúc dữ liệu", status: "Chưa mở" },
          { name: "3. Xây dựng dự án thực chiến", status: "Chưa mở" },
          { name: "4. Đồ án cuối khóa & Review Code", status: "Chưa mở" },
        ],
        totalTuition: netTuition,
        paidAmount: firstInstallment,
        tuitionStatus: isSplitPayment ? "Chờ đóng đợt 2" : "Đã hoàn tất",
        paymentMethod,
        installments: isSplitPayment
          ? [
              {
                label: "Đợt 1 (60%)",
                amount: firstInstallment,
                dueDate: "16/12/2026",
                status: "Đã thanh toán",
                paidAt: "16/12/2026",
              },
              {
                label: "Đợt 2 (40%)",
                amount: secondInstallment,
                dueDate: "15/01/2027",
                status: "Chờ thanh toán",
                paidAt: "Chưa đóng",
              },
            ]
          : [
              {
                label: "Đợt 1 (100%)",
                amount: netTuition,
                dueDate: "16/12/2026",
                status: "Đã thanh toán",
                paidAt: "16/12/2026",
              },
              {
                label: "Đợt 2",
                amount: 0,
                dueDate: "—",
                status: "Không phát sinh",
                paidAt: "—",
              },
            ],
        upsellEligible: targetLead.trackInterest !== "Fullstack Webapp",
        upsellStatus:
          targetLead.trackInterest !== "Fullstack Webapp"
            ? "Gợi ý Upsell"
            : "Không áp dụng",
        upsellTargetTrack:
          targetLead.trackInterest !== "Fullstack Webapp" ? "Fullstack Webapp" : "",
        upsellReason:
          targetLead.trackInterest !== "Fullstack Webapp"
            ? "Có thể học nối tiếp lên lộ trình Fullstack Webapp sau khi hoàn thành khóa nền tảng."
            : "Đang theo học lộ trình Fullstack trọn gói.",
        careLogs: [
          {
            id: `care-enroll-${Date.now()}`,
            timestamp,
            author: authorName,
            type: "tuition",
            title: `Chốt nhập học lớp ${classCode}`,
            note: `${paymentMethod}${note.trim() ? ` — ${note.trim()}` : ""}`,
          },
        ],
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          const nextClasses = !alreadyEnrolled
            ? (slice.classes || []).map((cls) => {
                if (cls.classCode !== classCode) {
                  return cls;
                }
                const nextEnrolled = Math.min(cls.maxSeats, cls.enrolledSeats + 1);
                return {
                  ...cls,
                  enrolledSeats: nextEnrolled,
                  status: nextEnrolled >= cls.maxSeats ? "Đã đầy" : cls.status,
                };
              })
            : slice.classes;

          const existingStudentIndex = (slice.students || []).findIndex(
            (s) => s.leadId === leadId
          );
          const shouldOwnStudent =
            roleKey === "mentor" ||
            roleOwnsAssignee(roleKey, targetLead.assigneeId) ||
            existingStudentIndex >= 0;
          const nextStudents = shouldOwnStudent
            ? existingStudentIndex >= 0
              ? slice.students.map((s, idx) => (idx === existingStudentIndex ? newStudent : s))
              : [newStudent, ...(slice.students || [])]
            : slice.students;

          if (!sliceLead) {
            return {
              ...slice,
              classes: nextClasses,
              students: nextStudents,
            };
          }

          const nextLeads = slice.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  stage: "enrolled",
                  status: "Chốt nhập học",
                  urgent: false,
                  expectedTuition: netTuition,
                  hoursSinceLastContact: 0,
                  lastContactAt: timestamp,
                  enrollmentInfo: {
                    classCode,
                    paymentMethod,
                    tuitionPaid: netTuition,
                    enrolledAt: timestamp,
                    note: note.trim(),
                  },
                  callLogs: [enrollLog, ...(lead.callLogs || [])],
                }
              : lead
          );

          const sliceWasEnrolled =
            sliceLead.stage === "enrolled" || sliceLead.status === "Chốt nhập học";
          const nextKpi = applyKpiMetrics(slice.kpi, roleKey, {
            conversionDelta: !sliceWasEnrolled ? 1 : 0,
            revenueDelta: !sliceWasEnrolled ? netTuition : 0,
            uncalledDelta: wasUncalled ? -1 : 0,
          });

          return {
            ...slice,
            leads: nextLeads,
            students: nextStudents,
            classes: nextClasses,
            funnelStages: syncFunnelStages(slice.funnelStages, sliceLead.status, "Chốt nhập học"),
            kpi: nextKpi,
          };
        })
      );

      showToast(
        "Xác nhận nhập học thành công",
        `Đã xác nhận nhập học thành công cho học viên ${targetLead.fullName}! (Lớp ${classCode})`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const markLeadLost = useCallback(
    (leadId, { decisionType, reason, note }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const wasUncalled = targetLead.status === "Mới - Chưa gọi";

      const lostLog = {
        id: `log-lost-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "system",
        outcome: `${decisionType}: ${reason}`,
        note: note.trim() || "Chuyển hồ sơ ra khỏi phễu đang xử lý.",
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          if (!sliceLead) {
            return slice;
          }
          const sliceWasEnrolled =
            sliceLead.stage === "enrolled" || sliceLead.status === "Chốt nhập học";
          return {
            ...slice,
            leads: slice.leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    stage: "lost",
                    status: "Tạm dừng",
                    urgent: false,
                    lostReason: `${decisionType} — ${reason}`,
                    hoursSinceLastContact: 0,
                    lastContactAt: timestamp,
                    callLogs: [lostLog, ...(lead.callLogs || [])],
                  }
                : lead
            ),
            funnelStages: syncFunnelStages(slice.funnelStages, sliceLead.status, "Tạm dừng"),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: wasUncalled ? -1 : 0,
              conversionDelta: sliceWasEnrolled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        `Đã chuyển sang ${decisionType}`,
        `${targetLead.fullName}: ${reason}. Hồ sơ vẫn được lưu trong danh sách học viên tiềm năng.`,
        "info"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const addCallLog = useCallback(
    (leadId, { outcome, note, nextStatus, followUp }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const { stage: resolvedStage, status: resolvedStatus } = resolveStageAndStatus(
        nextStatus || targetLead.stage || targetLead.status
      );
      const wasUncalled = targetLead.status === "Mới - Chưa gọi" || targetLead.stage === "new";
      const movedFromUncalled = wasUncalled && resolvedStage !== "new";

      const newLogEntry = {
        id: `log-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "call",
        outcome: outcome.trim(),
        note: note.trim(),
      };

      const syncedTask =
        followUp && followUp.dueDate && followUp.time
          ? {
              id: `tsk-lead-${Date.now()}`,
              leadId: targetLead.id,
              dueDate: followUp.dueDate,
              time: followUp.time,
              urgent: false,
              isFirstCall: false,
              isNew: true,
              studentName: targetLead.fullName,
              phone: targetLead.phone,
              background: targetLead.background,
              trackInterest: targetLead.trackInterest,
              taskType: followUp.taskType || "Chăm sóc sau học thử",
              taskText:
                (followUp.taskText || "").trim() ||
                `Follow-up với ${targetLead.fullName}: ${outcome.trim()}`,
              actionLabel: "Gọi ngay",
              assigneeId: targetLead.assigneeId,
              assigneeName: targetLead.assigneeName,
              status: "pending",
              callOutcome: "",
              note: "",
              completedAt: "",
            }
          : null;

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          if (!sliceLead) {
            return slice;
          }
          return {
            ...slice,
            leads: slice.leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    stage: resolvedStage,
                    status: resolvedStatus,
                    urgent: resolvedStage === "new" ? lead.urgent : false,
                    hoursSinceLastContact: 0,
                    lastContactAt: timestamp,
                    callLogs: [newLogEntry, ...(lead.callLogs || [])],
                  }
                : lead
            ),
            tasks: syncedTask ? [syncedTask, ...slice.tasks] : slice.tasks,
            funnelStages: syncFunnelStages(slice.funnelStages, sliceLead.status, resolvedStatus),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: movedFromUncalled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        "Đã ghi nhận nhật ký tư vấn",
        followUp && followUp.dueDate
          ? `Đã lưu cuộc gọi với ${targetLead.fullName} và tạo lịch nhắc mới.`
          : `Đã cập nhật lịch sử tương tác của ${targetLead.fullName}.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const bookTrialForLead = useCallback(
    (leadId, { sessionType, date, time, format, note }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const wasUncalled = targetLead.status === "Mới - Chưa gọi";
      const normalizedFormat = format === "Online Zoom" ? "Online Meet" : format;
      const isTest = sessionType.toLowerCase().includes("test");
      const category = isTest ? "test" : "demo";

      const newLogEntry = {
        id: `log-trial-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "trial",
        outcome: `Đặt lịch ${sessionType} (${formatDueDateLabel(date)} lúc ${time})`,
        note: `${normalizedFormat}${note.trim() ? ` — ${note.trim()}` : ""}`,
      };

      const syncedTask = {
        id: `tsk-trial-${Date.now()}`,
        leadId: targetLead.id,
        dueDate: date,
        time,
        urgent: date === TODAY_DATE,
        isFirstCall: false,
        isNew: true,
        studentName: targetLead.fullName,
        phone: targetLead.phone,
        background: targetLead.background,
        trackInterest: targetLead.trackInterest,
        taskType: isTest ? "Chấm Test & Phỏng vấn" : "Nhắc lịch học thử",
        taskText: `Nhắc tham gia ${sessionType} (${normalizedFormat})`,
        actionLabel: "Xác nhận",
        assigneeId: targetLead.assigneeId,
        assigneeName: targetLead.assigneeName,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      const syncedTrial = {
        id: `trl-${Date.now()}`,
        leadId: targetLead.id,
        category,
        sessionTitle: sessionType,
        studentName: targetLead.fullName,
        phone: targetLead.phone,
        background: targetLead.background,
        trackInterest: targetLead.trackInterest,
        date,
        time,
        format: normalizedFormat,
        meetingLink:
          normalizedFormat === "Online Meet"
            ? `https://meet.google.com/edu-${category}-${String(Date.now()).slice(-4)}`
            : normalizedFormat,
        mentorName: "Hoàng Anh",
        assigneeId: targetLead.assigneeId,
        assigneeName: targetLead.assigneeName,
        attendanceStatus: "Chờ xác nhận",
        assessment: null,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          const shouldOwnTrial =
            roleKey === "mentor" || roleOwnsAssignee(roleKey, targetLead.assigneeId);
          const nextTrials = shouldOwnTrial
            ? [syncedTrial, ...(slice.trials || [])]
            : slice.trials;

          if (!sliceLead) {
            return { ...slice, trials: nextTrials };
          }

          return {
            ...slice,
            leads: slice.leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    stage: "trial",
                    status: "Đã hẹn học thử / Test",
                    urgent: false,
                    hoursSinceLastContact: 0,
                    lastContactAt: timestamp,
                    trialBooking: {
                      sessionType,
                      date,
                      time,
                      format: normalizedFormat,
                      note: note.trim(),
                    },
                    callLogs: [newLogEntry, ...(lead.callLogs || [])],
                  }
                : lead
            ),
            tasks: [syncedTask, ...slice.tasks],
            trials: nextTrials,
            funnelStages: syncFunnelStages(
              slice.funnelStages,
              sliceLead.status,
              "Đã hẹn học thử / Test"
            ),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              trialsDelta: 1,
              uncalledDelta: wasUncalled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        "Đã đặt lịch Học thử / Test thành công",
        `${targetLead.fullName} • ${formatDueDateLabel(date)} lúc ${time} đã được cập nhật vào lịch học thử và lịch nhắc việc.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const scheduleTrial = useCallback(
    ({
      leadId,
      studentName,
      phone,
      background,
      trackInterest,
      category,
      sessionTitle,
      date,
      time,
      format,
      meetingLink,
      mentorName,
    }) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const matchedLead = leadId ? currentLeads.find((l) => l.id === leadId) : null;
      const cleanName = matchedLead ? matchedLead.fullName : studentName.trim();
      const cleanPhone = matchedLead ? matchedLead.phone : formatPhoneDisplay(phone);
      const cleanBg = matchedLead ? matchedLead.background : background;
      const cleanTrack = matchedLead ? matchedLead.trackInterest : trackInterest;
      const defaultAssignee = matchedLead
        ? { id: matchedLead.assigneeId, name: matchedLead.assigneeName }
        : getDefaultAssignee(currentRole);

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";

      const newTrial = {
        id: `trl-${Date.now()}`,
        leadId: matchedLead?.id || null,
        category,
        sessionTitle: sessionTitle.trim(),
        studentName: cleanName,
        phone: cleanPhone,
        background: cleanBg,
        trackInterest: cleanTrack,
        date,
        time,
        format,
        meetingLink:
          meetingLink.trim() ||
          (format === "Online Meet"
            ? `https://meet.google.com/edu-${category}-${String(Date.now()).slice(-4)}`
            : format),
        mentorName: mentorName || "Hoàng Anh",
        assigneeId: defaultAssignee.id,
        assigneeName: defaultAssignee.name,
        attendanceStatus: "Chờ xác nhận",
        assessment: null,
      };

      const syncedTask = {
        id: `tsk-trial-${Date.now()}`,
        leadId: matchedLead?.id || null,
        dueDate: date,
        time,
        urgent: date === TODAY_DATE,
        isFirstCall: false,
        isNew: true,
        studentName: cleanName,
        phone: cleanPhone,
        background: cleanBg,
        trackInterest: cleanTrack,
        taskType: category === "test" ? "Chấm Test & Phỏng vấn" : "Nhắc lịch học thử",
        taskText: `Nhắc tham gia ${sessionTitle.trim()} (${format})`,
        actionLabel: "Xác nhận",
        assigneeId: defaultAssignee.id,
        assigneeName: defaultAssignee.name,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const isLeadOwner = roleOwnsAssignee(roleKey, defaultAssignee.id);
          const shouldOwnTrial = roleKey === "mentor" || isLeadOwner;
          if (!shouldOwnTrial) {
            return slice;
          }

          let nextLeads = slice.leads || [];
          let nextFunnel = slice.funnelStages;
          let uncalledDelta = 0;

          const sliceMatchedLead = matchedLead
            ? nextLeads.find((l) => l.id === matchedLead.id)
            : null;
          if (sliceMatchedLead) {
            if (sliceMatchedLead.status === "Mới - Chưa gọi") {
              uncalledDelta = -1;
            }
            nextFunnel = syncFunnelStages(
              slice.funnelStages,
              sliceMatchedLead.status,
              "Đã hẹn học thử / Test"
            );
            const logEntry = {
              id: `log-trl-${Date.now()}`,
              timestamp,
              author: authorName,
              type: "trial",
              outcome: `Đặt lịch ${sessionTitle.trim()} (${formatDueDateLabel(date)} lúc ${time})`,
              note: `${format} • Mentor: ${mentorName || "Hoàng Anh"}`,
            };
            nextLeads = nextLeads.map((lead) =>
              lead.id === sliceMatchedLead.id
                ? {
                    ...lead,
                    stage: "trial",
                    status: "Đã hẹn học thử / Test",
                    urgent: false,
                    hoursSinceLastContact: 0,
                    lastContactAt: timestamp,
                    trialBooking: {
                      sessionType: sessionTitle.trim(),
                      date,
                      time,
                      format,
                      note: `Mentor ${mentorName || "Hoàng Anh"}`,
                    },
                    callLogs: [logEntry, ...(lead.callLogs || [])],
                  }
                : lead
            );
          }

          return {
            ...slice,
            leads: nextLeads,
            trials: [newTrial, ...(slice.trials || [])],
            tasks: isLeadOwner ? [syncedTask, ...slice.tasks] : slice.tasks,
            funnelStages: nextFunnel,
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              trialsDelta: 1,
              uncalledDelta,
            }),
          };
        })
      );

      showToast(
        "Đã tạo lịch Học thử / Test mới",
        `${cleanName} • ${formatDueDateLabel(date)} lúc ${time} đã đồng bộ sang Lịch nhắc việc & Phễu.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const confirmTrialAttendance = useCallback(
    (trialId, nextStatus) => {
      const currentTrials = roleStates[currentRole]?.trials || [];
      const targetTrial = currentTrials.find((t) => t.id === trialId);
      if (!targetTrial) {
        return;
      }

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          if (!(slice.trials || []).some((t) => t.id === trialId)) {
            return slice;
          }
          return {
            ...slice,
            trials: slice.trials.map((trial) =>
              trial.id === trialId ? { ...trial, attendanceStatus: nextStatus } : trial
            ),
          };
        })
      );

      showToast(
        "Đã cập nhật trạng thái tham gia",
        `${targetTrial.studentName} → ${nextStatus}.`,
        nextStatus === "Vắng mặt" ? "info" : "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const rescheduleTrial = useCallback(
    (trialId, { date, time, format, meetingLink, mentorName }) => {
      const currentTrials = roleStates[currentRole]?.trials || [];
      const targetTrial = currentTrials.find((t) => t.id === trialId);
      if (!targetTrial) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const hasTrial = (slice.trials || []).some((t) => t.id === trialId);
          const hasLead = (slice.leads || []).some((l) => l.id === targetTrial.leadId);
          if (!hasTrial && !hasLead) {
            return slice;
          }
          const nextTrials = (slice.trials || []).map((trial) =>
            trial.id === trialId
              ? {
                  ...trial,
                  date,
                  time,
                  format: format || trial.format,
                  meetingLink: meetingLink?.trim() || trial.meetingLink,
                  mentorName: mentorName || trial.mentorName,
                  attendanceStatus: "Chờ xác nhận",
                }
              : trial
          );

          const nextLeads = (slice.leads || []).map((lead) => {
            if (lead.id !== targetTrial.leadId) {
              return lead;
            }
            const logEntry = {
              id: `log-retrl-${Date.now()}`,
              timestamp,
              author: authorName,
              type: "trial",
              outcome: `Dời lịch ${targetTrial.sessionTitle} sang ${formatDueDateLabel(date)} lúc ${time}`,
              note: `${format || targetTrial.format} • Mentor: ${mentorName || targetTrial.mentorName}`,
            };
            return {
              ...lead,
              trialBooking: {
                sessionType: targetTrial.sessionTitle,
                date,
                time,
                format: format || targetTrial.format,
                note: "Đã xếp lại lịch hẹn mới.",
              },
              callLogs: [logEntry, ...(lead.callLogs || [])],
            };
          });

          return {
            ...slice,
            trials: nextTrials,
            leads: nextLeads,
          };
        })
      );

      showToast(
        "Đã xếp lại lịch Học thử / Test",
        `${targetTrial.studentName} được chuyển sang ${formatDueDateLabel(date)} lúc ${time}.`,
        "info"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const submitTrialAssessment = useCallback(
    (
      trialId,
      { logicScore, codingReadiness, recommendedTrack, recommendedLevel, strengths, mentorNote }
    ) => {
      if (currentRole !== "mentor" && currentRole !== "admin") {
        return;
      }
      const currentTrials = roleStates[currentRole]?.trials || [];
      const targetTrial = currentTrials.find((t) => t.id === trialId);
      if (!targetTrial) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const graderName = roleStates[currentRole]?.userName || "Hoàng Anh";
      const isAdminActor = currentRole === "admin";
      const wasAlreadyGraded = Boolean(targetTrial.assessment?.graded);
      const prevScore = targetTrial.assessment?.logicScore;
      const assessmentPayload = {
        graded: true,
        logicScore: Number(logicScore),
        codingReadiness,
        recommendedTrack,
        recommendedLevel: recommendedLevel.trim() || "Lớp chuẩn K35",
        strengths: strengths.trim(),
        mentorNote: mentorNote.trim(),
        gradedBy: isAdminActor ? `${graderName} (Quản trị viên)` : graderName,
        gradedAt: timestamp,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const hasTrial = (slice.trials || []).some((t) => t.id === trialId);
          const hasLead = (slice.leads || []).some((l) => l.id === targetTrial.leadId);
          if (!hasTrial && !hasLead) {
            return slice;
          }
          const nextTrials = (slice.trials || []).map((trial) =>
            trial.id === trialId
              ? {
                  ...trial,
                  attendanceStatus: "Đã tham gia",
                  assessment: assessmentPayload,
                }
              : trial
          );

          const nextLeads = (slice.leads || []).map((lead) => {
            if (lead.id !== targetTrial.leadId) {
              return lead;
            }
            const logEntry = {
              id: `log-grade-${Date.now()}`,
              timestamp,
              author: isAdminActor ? `Quản trị viên ${graderName}` : `Mentor ${graderName}`,
              type: "trial",
              outcome: `${
                isAdminActor && wasAlreadyGraded ? "Ghi đè đánh giá" : "Phiếu đánh giá"
              }: ${logicScore}/10 • ${codingReadiness}`,
              note: `Đề xuất ${recommendedTrack} (${assessmentPayload.recommendedLevel}). ${
                mentorNote.trim() || strengths.trim()
              }`,
            };
            return {
              ...lead,
              trackInterest: recommendedTrack || lead.trackInterest,
              callLogs: [logEntry, ...(lead.callLogs || [])],
            };
          });

          return {
            ...slice,
            trials: nextTrials,
            leads: nextLeads,
          };
        })
      );

      if (isAdminActor) {
        addAuditLog({
          module: "Học viên tiềm năng",
          action: wasAlreadyGraded
            ? "Ghi đè điểm đánh giá đầu vào (Quản trị viên)"
            : "Chấm điểm đánh giá đầu vào (Quản trị viên)",
          target: `${targetTrial.studentName} (${targetTrial.phone})`,
          detail: `${
            wasAlreadyGraded
              ? `Điều chỉnh điểm logic ${prevScore}/10 → ${Number(logicScore)}/10`
              : `Ghi nhận điểm logic ${Number(logicScore)}/10`
          } • Kết luận: ${codingReadiness} • Đề xuất ${recommendedTrack} (${
            assessmentPayload.recommendedLevel
          }).`,
          severity: wasAlreadyGraded ? "warning" : "important",
        });
      }

      showToast(
        isAdminActor && wasAlreadyGraded
          ? "Đã ghi đè kết quả đánh giá đầu vào"
          : "Đã lưu Phiếu đánh giá đầu vào",
        `${targetTrial.studentName}: ${logicScore}/10 (${codingReadiness}).`,
        "success"
      );
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const assignLead = useCallback(
    (leadId, { assigneeId, note }) => {
      if (currentRole !== "manager" && currentRole !== "admin") {
        return;
      }
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      const nextMember =
        salesTeamMembers.find((m) => m.id === assigneeId) ||
        SALES_TEAM_MEMBERS.find((m) => m.id === assigneeId);
      if (!targetLead || !nextMember) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Quản lý";
      const assignLog = {
        id: `log-assign-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "assign",
        outcome: `Điều chuyển Lead cho Sales ${nextMember.name}`,
        note: note.trim() || `Chuyển phụ trách từ ${targetLead.assigneeName} sang ${nextMember.name}.`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const updatedLeadBase = {
            ...targetLead,
            assigneeId: nextMember.id,
            assigneeName: nextMember.name,
            callLogs: [assignLog, ...(targetLead.callLogs || [])],
          };

          let nextLeads = slice.leads || [];
          const hasLead = nextLeads.some((l) => l.id === leadId);

          if (roleKey === "sales") {
            if (nextMember.id === "sales-tuan") {
              nextLeads = hasLead
                ? nextLeads.map((lead) => (lead.id === leadId ? updatedLeadBase : lead))
                : [updatedLeadBase, ...nextLeads];
            } else {
              nextLeads = nextLeads.filter((lead) => lead.id !== leadId);
            }
          } else if (hasLead) {
            nextLeads = nextLeads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    assigneeId: nextMember.id,
                    assigneeName: nextMember.name,
                    callLogs: [assignLog, ...(lead.callLogs || [])],
                  }
                : lead
            );
          }

          const nextTasks = slice.tasks.map((task) => {
            const matchesLead =
              task.leadId === leadId ||
              (task.studentName === targetLead.fullName && task.phone === targetLead.phone);
            if (matchesLead && task.status !== "done") {
              return {
                ...task,
                assigneeId: nextMember.id,
                assigneeName: nextMember.name,
              };
            }
            return task;
          });

          return {
            ...slice,
            leads: nextLeads,
            tasks: nextTasks,
          };
        })
      );

      showToast(
        "Đã điều chuyển nhân viên phụ trách",
        `Lead ${targetLead.fullName} đã được giao cho Sales ${nextMember.name}.`,
        "info"
      );
    },
    [currentRole, roleStates, salesTeamMembers, showToast]
  );

  const deleteLead = useCallback(
    (leadId, reason = "") => {
      if (currentRole !== "admin") {
        showToast(
          "Không có quyền xóa hồ sơ",
          "Chỉ Quản trị viên mới được phép xóa vĩnh viễn hồ sơ học viên tiềm năng.",
          "info"
        );
        return false;
      }
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetLead) {
        return false;
      }
      const cleanReason = reason.trim();
      if (systemConfig.requireDeleteReason && !cleanReason) {
        return false;
      }

      const wasUncalled =
        targetLead.status === "Mới - Chưa gọi" || targetLead.stage === "new";
      const wasEnrolled =
        targetLead.stage === "enrolled" || targetLead.status === "Chốt nhập học";

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          const nextTasks = (slice.tasks || []).filter(
            (task) => task.leadId !== leadId
          );
          if (!sliceLead) {
            return nextTasks.length !== (slice.tasks || []).length
              ? { ...slice, tasks: nextTasks }
              : slice;
          }

          const nextLeads = slice.leads.filter((l) => l.id !== leadId);
          const targetIdx = STATUS_TO_STAGE_INDEX[sliceLead.status];
          const nextFunnel = slice.funnelStages.map((stage, idx) =>
            typeof targetIdx === "number" && idx === targetIdx && stage.count > 0
              ? { ...stage, count: stage.count - 1 }
              : stage
          );

          return {
            ...slice,
            leads: nextLeads,
            tasks: nextTasks,
            funnelStages: nextFunnel,
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              leadsDelta: -1,
              uncalledDelta: wasUncalled ? -1 : 0,
              conversionDelta: wasEnrolled ? -1 : 0,
            }),
          };
        })
      );

      addAuditLog({
        module: "Học viên tiềm năng",
        action: "Xóa vĩnh viễn hồ sơ",
        target: `${targetLead.fullName} (${targetLead.phone})`,
        detail: `Đã xóa vĩnh viễn hồ sơ khỏi danh sách và phễu tuyển sinh. Lý do: ${
          cleanReason || "Xóa theo yêu cầu Quản trị viên"
        }.`,
        severity: "warning",
      });

      showToast(
        "Đã xóa vĩnh viễn hồ sơ",
        `${targetLead.fullName} (${targetLead.phone}) đã được gỡ bỏ và ghi vào nhật ký hệ thống.`,
        "info"
      );
      return true;
    },
    [
      addAuditLog,
      currentRole,
      roleStates,
      showToast,
      systemConfig.requireDeleteReason,
    ]
  );

  const updateLeadStatus = useCallback(
    (leadId, nextStageOrStatus) => {
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      const { stage: resolvedStage, status: resolvedStatus } =
        resolveStageAndStatus(nextStageOrStatus);
      if (!targetLead || (targetLead.stage === resolvedStage && targetLead.status === resolvedStatus)) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const statusLog = {
        id: `log-status-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "system",
        outcome: `Chuyển trạng thái sang "${resolvedStatus}"`,
        note: `Cập nhật trực tiếp trên hồ sơ Lead.`,
      };

      const wasUncalled = targetLead.status === "Mới - Chưa gọi" || targetLead.stage === "new";
      const movedFromUncalled = wasUncalled && resolvedStage !== "new";
      const wasEnrolled =
        targetLead.stage === "enrolled" || targetLead.status === "Chốt nhập học";
      const movedFromEnrolled = wasEnrolled && resolvedStage !== "enrolled";

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const sliceLead = (slice.leads || []).find((l) => l.id === leadId);
          if (!sliceLead) {
            return slice;
          }
          return {
            ...slice,
            leads: slice.leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    stage: resolvedStage,
                    status: resolvedStatus,
                    urgent: resolvedStage === "new" ? lead.urgent : false,
                    hoursSinceLastContact: 0,
                    callLogs: [statusLog, ...(lead.callLogs || [])],
                  }
                : lead
            ),
            funnelStages: syncFunnelStages(slice.funnelStages, sliceLead.status, resolvedStatus),
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: movedFromUncalled ? -1 : 0,
              conversionDelta: movedFromEnrolled ? -1 : 0,
            }),
          };
        })
      );

      showToast(
        "Đã cập nhật trạng thái Lead",
        `${targetLead.fullName} → ${resolvedStatus}.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const moveTrialToQuote = useCallback(
    (trial) => {
      if (!trial) {
        return;
      }
      const currentLeads = roleStates[currentRole]?.leads || [];
      const matchedLead =
        currentLeads.find((l) => l.id === trial.leadId) ||
        currentLeads.find(
          (l) => l.fullName === trial.studentName && l.phone === trial.phone
        );

      if (matchedLead) {
        if (matchedLead.stage === "enrolled" || matchedLead.status === "Chốt nhập học") {
          showToast(
            "Học viên đã chốt nhập học",
            `${matchedLead.fullName} đã hoàn tất nhập học — đang mở Phễu tuyển sinh.`,
            "info"
          );
          return;
        }
        movePipelineStage(matchedLead.id, "quote");
      } else {
        showToast(
          "Đã mở Phễu báo giá",
          `Đang điều hướng tới bảng Kanban cho ${trial.studentName}.`,
          "info"
        );
      }
    },
    [currentRole, roleStates, movePipelineStage, showToast]
  );

  const addTask = useCallback(
    ({
      studentName,
      phone,
      background,
      trackInterest,
      taskType,
      dueDate,
      time,
      priority,
      taskText,
      assigneeId,
    }) => {
      const formattedPhone = formatPhoneDisplay(phone);
      const isUrgent = priority === "urgent";
      const matchedMember =
        salesTeamMembers.find((member) => member.id === assigneeId) ||
        SALES_TEAM_MEMBERS.find((member) => member.id === assigneeId) ||
        getDefaultAssignee(currentRole);

      const newTask = {
        id: `tsk-${Date.now()}`,
        dueDate: dueDate || TODAY_DATE,
        time: time || "15:00",
        urgent: isUrgent,
        isFirstCall: taskType === "Gọi tư vấn lần 1",
        isNew: true,
        studentName: studentName.trim(),
        phone: formattedPhone,
        background,
        trackInterest,
        taskType,
        taskText: taskText.trim(),
        actionLabel:
          taskType === "Gọi tư vấn lần 1"
            ? "Gọi ngay"
            : taskType === "Nhắc lịch học thử"
              ? "Xác nhận"
              : "Cập nhật",
        assigneeId: matchedMember.id,
        assigneeName: matchedMember.name,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          if (!roleOwnsAssignee(roleKey, matchedMember.id)) {
            return slice;
          }
          return {
            ...slice,
            tasks: [newTask, ...slice.tasks],
          };
        })
      );

      showToast(
        "Đã tạo lịch nhắc Follow-up mới",
        `${studentName.trim()} • ${formatDueDateLabel(newTask.dueDate)} lúc ${newTask.time}.`,
        "success"
      );
    },
    [currentRole, salesTeamMembers, showToast]
  );

  const completeTask = useCallback(
    (taskId, payload = "") => {
      const activeTasks = roleStates[currentRole]?.tasks || [];
      const targetTask = activeTasks.find((t) => t.id === taskId);
      if (!targetTask || targetTask.status === "done") {
        return;
      }

      const normalizedPayload =
        typeof payload === "string"
          ? { note: payload, callOutcome: "", nextFollowUp: null }
          : payload;

      const noteText = (normalizedPayload.note || "").trim();
      const outcomeText = (normalizedPayload.callOutcome || "").trim();
      const nextFollowUp = normalizedPayload.nextFollowUp || null;

      const now = new Date();
      const completedAt = `16/12 ${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;
      const fullTimestamp = getCurrentTimeStampLabel();

      const followUpTask =
        nextFollowUp && nextFollowUp.dueDate && nextFollowUp.time
          ? {
              id: `tsk-next-${Date.now()}`,
              leadId: targetTask.leadId,
              dueDate: nextFollowUp.dueDate,
              time: nextFollowUp.time,
              urgent: Boolean(nextFollowUp.urgent),
              isFirstCall: false,
              isNew: true,
              studentName: targetTask.studentName,
              phone: targetTask.phone,
              background: targetTask.background,
              trackInterest: targetTask.trackInterest,
              taskType: nextFollowUp.taskType || "Chăm sóc sau học thử",
              taskText:
                (nextFollowUp.taskText || "").trim() ||
                `Follow-up tiếp theo với ${targetTask.studentName}`,
              actionLabel: "Cập nhật",
              assigneeId: targetTask.assigneeId,
              assigneeName: targetTask.assigneeName,
              status: "pending",
              callOutcome: "",
              note: "",
              completedAt: "",
            }
          : null;

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const hasTask = slice.tasks.some((task) => task.id === taskId);
          if (!hasTask && !roleOwnsAssignee(roleKey, targetTask.assigneeId)) {
            return slice;
          }

          let nextTasks = slice.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  status: "done",
                  callOutcome: outcomeText,
                  note: noteText,
                  completedAt,
                }
              : task
          );
          if (followUpTask && roleOwnsAssignee(roleKey, targetTask.assigneeId)) {
            nextTasks = [followUpTask, ...nextTasks];
          }

          let nextFunnel = slice.funnelStages;
          const nextLeads = (slice.leads || []).map((lead) => {
            const matchesLead =
              lead.id === targetTask.leadId ||
              (lead.fullName === targetTask.studentName && lead.phone === targetTask.phone);
            if (!matchesLead) {
              return lead;
            }
            const nextStatus =
              lead.status === "Mới - Chưa gọi" ? "Đang tư vấn lộ trình" : lead.status;
            if (nextStatus !== lead.status) {
              nextFunnel = syncFunnelStages(nextFunnel, lead.status, nextStatus);
            }
            const logEntry = {
              id: `log-tsk-${Date.now()}`,
              timestamp: fullTimestamp,
              author: slice.userName || targetTask.assigneeName,
              type: "call",
              outcome: outcomeText || `Hoàn thành: ${targetTask.taskText}`,
              note: noteText || "Đã hoàn tất từ danh sách nhắc việc.",
            };
            return {
              ...lead,
              hoursSinceLastContact: 0,
              lastContactAt: fullTimestamp,
              stage: lead.stage === "new" ? "consulting" : lead.stage,
              status: nextStatus,
              urgent: false,
              callLogs: [logEntry, ...(lead.callLogs || [])],
            };
          });

          return {
            ...slice,
            leads: nextLeads,
            tasks: nextTasks,
            funnelStages: nextFunnel,
            kpi: applyKpiMetrics(slice.kpi, roleKey, {
              uncalledDelta: hasTask && targetTask.isFirstCall ? -1 : 0,
            }),
          };
        })
      );

      if (nextFollowUp && nextFollowUp.dueDate) {
        showToast(
          "Đã hoàn thành & tạo lịch nhắc kế tiếp",
          `${targetTask.studentName} đã hoàn tất; lịch nhắc mới vào ${formatDueDateLabel(
            nextFollowUp.dueDate
          )} lúc ${nextFollowUp.time}.`,
          "success"
        );
      } else {
        showToast(
          "Đã cập nhật trạng thái công việc",
          `Lịch hẹn với ${targetTask.studentName} đã chuyển sang Đã hoàn thành.`,
          "success"
        );
      }
    },
    [currentRole, roleStates, showToast]
  );

  const rescheduleTask = useCallback(
    (taskId, { dueDate, time, note }) => {
      const activeTasks = roleStates[currentRole]?.tasks || [];
      const targetTask = activeTasks.find((t) => t.id === taskId);
      if (!targetTask) {
        return;
      }

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          if (!slice.tasks.some((task) => task.id === taskId)) {
            return slice;
          }
          return {
            ...slice,
            tasks: slice.tasks.map((task) =>
              task.id === taskId
                ? {
                    ...task,
                    dueDate,
                    time,
                    status: "pending",
                    note: note?.trim() ? note.trim() : task.note,
                  }
                : task
            ),
          };
        })
      );

      showToast(
        "Đã dời lịch Follow-up",
        `${targetTask.studentName} được chuyển sang ${formatDueDateLabel(dueDate)} lúc ${time}.`,
        "info"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const remindInstallment2 = useCallback(
    (studentId) => {
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return;
      }

      const remaining = Math.max(
        0,
        (targetStudent.totalTuition || 0) - (targetStudent.paidAmount || 0)
      );
      const isOverdue = targetStudent.tuitionStatus === "Quá hạn đợt 2";
      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";

      const syncedTask = {
        id: `tsk-tuition-${Date.now()}`,
        dueDate: TODAY_DATE,
        time: "16:30",
        urgent: isOverdue,
        isFirstCall: false,
        isNew: true,
        studentName: targetStudent.fullName,
        phone: targetStudent.phone,
        background: targetStudent.background,
        trackInterest: targetStudent.trackInterest,
        taskType: "Gửi báo giá & học bổng",
        taskText: `Nhắc đóng học phí đợt 2 lớp ${targetStudent.classCode} (${formatVnd(remaining)})`,
        actionLabel: "Gọi ngay",
        assigneeId: targetStudent.assigneeId,
        assigneeName: targetStudent.assigneeName,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      const careEntry = {
        id: `care-tuition-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "tuition",
        title: "Tạo lịch nhắc đóng học phí đợt 2",
        note: `Đã tạo lịch nhắc đóng ${formatVnd(remaining)} vào lúc 16:30 hôm nay.`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const hasStudent = (slice.students || []).some((stu) => stu.id === studentId);
          const shouldAddTask = roleOwnsAssignee(roleKey, targetStudent.assigneeId);
          if (!hasStudent && !shouldAddTask) {
            return slice;
          }
          return {
            ...slice,
            students: hasStudent
              ? slice.students.map((stu) =>
                  stu.id === studentId
                    ? { ...stu, careLogs: [careEntry, ...(stu.careLogs || [])] }
                    : stu
                )
              : slice.students,
            tasks: shouldAddTask ? [syncedTask, ...slice.tasks] : slice.tasks,
          };
        })
      );

      showToast(
        "Đã tạo lịch nhắc học phí đợt 2",
        `${targetStudent.fullName} (${formatVnd(remaining)}) đã được thêm vào Lịch nhắc việc hôm nay.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const markInstallment2Paid = useCallback(
    (studentId, paymentNote = "") => {
      if (currentRole !== "admin") {
        showToast(
          "Không đủ quyền xác nhận thu tiền",
          "Chỉ Quản trị viên mới có quyền xác nhận đã thu học phí đợt 2.",
          "info"
        );
        return false;
      }

      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return false;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Quốc Bảo";
      const remaining = Math.max(
        0,
        (targetStudent.totalTuition || 0) - (targetStudent.paidAmount || 0)
      );

      if (remaining <= 0) {
        return false;
      }

      const careEntry = {
        id: `care-paid-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "tuition",
        title: "Xác nhận đã thu học phí đợt 2 (Hoàn tất 100%)",
        note: `Quản trị viên ${authorName} xác nhận thu đủ ${formatVnd(remaining)}${
          paymentNote.trim() ? ` — ${paymentNote.trim()}` : ""
        }.`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const hasStudent = (slice.students || []).some((stu) => stu.id === studentId);
          if (!hasStudent) {
            return slice;
          }
          const shouldCreditRevenue =
            roleKey === "admin" ||
            roleKey === "manager" ||
            roleOwnsAssignee(roleKey, targetStudent.assigneeId);

          return {
            ...slice,
            students: slice.students.map((stu) => {
              if (stu.id !== studentId) {
                return stu;
              }
              const nextInstallments = (stu.installments || []).map((inst, idx) =>
                idx === 1
                  ? { ...inst, status: "Đã thanh toán", paidAt: "16/12/2026" }
                  : inst
              );
              return {
                ...stu,
                paidAmount: stu.totalTuition,
                tuitionStatus: "Đã hoàn tất",
                installment2CollectedAmount:
                  (stu.installment2CollectedAmount || 0) + remaining,
                installment2CollectedAt: "16/12/2026",
                installments: nextInstallments,
                careLogs: [careEntry, ...(stu.careLogs || [])],
              };
            }),
            kpi: shouldCreditRevenue
              ? applyKpiMetrics(slice.kpi, roleKey, { revenueDelta: remaining })
              : slice.kpi,
          };
        })
      );

      addAuditLog({
        module: "Học phí",
        action: "Xác nhận đã thu học phí đợt 2",
        target: `${targetStudent.fullName} (${targetStudent.studentCode})`,
        detail: `Xác nhận thu đủ ${formatVnd(remaining)} đợt 2 • Trạng thái học phí chuyển sang Đã hoàn tất 100% và cộng doanh thu vào báo cáo.`,
        severity: "important",
      });

      showToast(
        "Đã xác nhận hoàn tất 100% học phí",
        `${targetStudent.fullName} đã thu đủ ${formatVnd(remaining)} đợt 2 và cập nhật báo cáo doanh thu.`,
        "success"
      );
      return true;
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const createUpsellDeal = useCallback(
    (
      studentId,
      { targetTrack, baseTuition, alumniDiscountPercent, appointmentDate, appointmentTime, note }
    ) => {
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return;
      }

      const cleanBase = Number(baseTuition) || COURSE_TUITION_MAP[targetTrack] || 18500000;
      const discount = Number(alumniDiscountPercent) || 20;
      const finalTuition = Math.round(cleanBase * (1 - discount / 100));
      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const upsellLeadId = `lead-upsell-${Date.now()}`;

      const newUpsellLead = {
        id: upsellLeadId,
        fullName: `${targetStudent.fullName} (Upsell)`,
        phone: targetStudent.phone,
        email: targetStudent.email || "",
        source: "Cựu học viên Upsell",
        background: "Đã biết cơ bản",
        trackInterest: targetTrack,
        stage: "quote",
        status: "Đã báo giá / Học bổng",
        urgent: false,
        expectedTuition: finalTuition,
        scholarshipPercent: discount,
        scholarshipStatus: "approved",
        hoursSinceLastContact: 0,
        lostReason: "",
        enrollmentInfo: null,
        goal: `Học nâng cao từ lớp ${targetStudent.classCode} lên ${targetTrack}`,
        currentJobOrSchool: `Học viên lớp ${targetStudent.classCode} (${targetStudent.studentCode})`,
        preferredSchedule: "Linh hoạt theo lịch lớp mới",
        createdAt: timestamp,
        lastContactAt: timestamp,
        assigneeId: targetStudent.assigneeId,
        assigneeName: targetStudent.assigneeName,
        trialBooking: null,
        callLogs: [
          {
            id: `log-upsell-${Date.now()}`,
            timestamp,
            author: authorName,
            type: "call",
            outcome: `Tạo cơ hội Upsell lên ${targetTrack} (Ưu đãi cựu HV ${discount}%)`,
            note: `Học phí sau ưu đãi: ${formatVnd(finalTuition)}. ${note.trim()}`,
          },
        ],
      };

      const upsellTask = {
        id: `tsk-upsell-${Date.now()}`,
        leadId: upsellLeadId,
        dueDate: appointmentDate || TODAY_DATE,
        time: appointmentTime || "17:00",
        urgent: false,
        isFirstCall: false,
        isNew: true,
        studentName: targetStudent.fullName,
        phone: targetStudent.phone,
        background: "Đã biết cơ bản",
        trackInterest: targetTrack,
        taskType: "Gửi báo giá & học bổng",
        taskText: `Tư vấn lộ trình Upsell lên ${targetTrack} (Ưu đãi ${discount}% còn ${formatVnd(finalTuition)})`,
        actionLabel: "Gọi ngay",
        assigneeId: targetStudent.assigneeId,
        assigneeName: targetStudent.assigneeName,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      const careEntry = {
        id: `care-upsell-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "upsell",
        title: `Tạo cơ hội Upsell lên ${targetTrack}`,
        note: `Áp dụng ưu đãi cựu học viên ${discount}% (${formatVnd(finalTuition)}), đã chuyển sang Phễu tuyển sinh & Lịch nhắc việc.`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const hasStudent = (slice.students || []).some((stu) => stu.id === studentId);
          const isLeadOwner = roleOwnsAssignee(roleKey, targetStudent.assigneeId);
          if (!hasStudent && !isLeadOwner) {
            return slice;
          }
          const nextStudents = hasStudent
            ? slice.students.map((stu) =>
                stu.id === studentId
                  ? {
                      ...stu,
                      upsellStatus: "Đã tạo cơ hội",
                      careLogs: [careEntry, ...(stu.careLogs || [])],
                    }
                  : stu
              )
            : slice.students;

          const nextFunnel = isLeadOwner
            ? slice.funnelStages.map((stage, idx) =>
                idx === 3 ? { ...stage, count: stage.count + 1 } : stage
              )
            : slice.funnelStages;

          return {
            ...slice,
            students: nextStudents,
            leads: isLeadOwner ? [newUpsellLead, ...(slice.leads || [])] : slice.leads,
            tasks: isLeadOwner ? [upsellTask, ...slice.tasks] : slice.tasks,
            funnelStages: nextFunnel,
          };
        })
      );

      showToast(
        "Đã tạo cơ hội Upsell thành công",
        `${targetStudent.fullName} → ${targetTrack} (${formatVnd(finalTuition)}) đã được tạo trong Phễu tuyển sinh và Lịch nhắc việc.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const addStudentCareLog = useCallback(
    (studentId, { title, note }) => {
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const careEntry = {
        id: `care-${Date.now()}`,
        timestamp,
        author: authorName,
        type: currentRole === "mentor" ? "academic" : "care",
        title: title.trim(),
        note: note.trim(),
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          if (!(slice.students || []).some((stu) => stu.id === studentId)) {
            return slice;
          }
          return {
            ...slice,
            students: slice.students.map((stu) =>
              stu.id === studentId
                ? { ...stu, careLogs: [careEntry, ...(stu.careLogs || [])] }
                : stu
            ),
          };
        })
      );

      showToast(
        "Đã ghi nhận nhật ký chăm sóc",
        `Đã lưu tương tác mới cho học viên ${targetStudent.fullName}.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const updateStudentProgress = useCallback(
    (studentId, { progressPercent, capstoneScore, isCapstonePhase, mentorNote }) => {
      if (currentRole !== "mentor" && currentRole !== "admin") {
        return;
      }
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Hoàng Anh";
      const numericProgress = Math.min(100, Math.max(0, Number(progressPercent) || 0));
      const numericScore =
        capstoneScore === "" || capstoneScore === null ? null : Number(capstoneScore);

      const academicLog = {
        id: `care-acad-${Date.now()}`,
        timestamp,
        author: `Mentor ${authorName}`,
        type: "academic",
        title: `Cập nhật tiến độ học tập (${numericProgress}%)`,
        note: `${
          numericScore !== null ? `Điểm đồ án: ${numericScore}/10. ` : ""
        }${mentorNote?.trim() || ""}`,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          if (!(slice.students || []).some((stu) => stu.id === studentId)) {
            return slice;
          }
          return {
            ...slice,
            students: slice.students.map((stu) => {
              if (stu.id !== studentId) {
                return stu;
              }
              const completedModules = Math.round(
                (numericProgress / 100) * (stu.totalModules || 6)
              );
              return {
                ...stu,
                progressPercent: numericProgress,
                completedModules,
                capstoneScore: numericScore,
                isCapstonePhase: Boolean(isCapstonePhase),
                careLogs: [academicLog, ...(stu.careLogs || [])],
              };
            }),
          };
        })
      );

      showToast(
        "Đã cập nhật tiến độ & điểm đồ án",
        `${targetStudent.fullName}: ${numericProgress}% hoàn thành.`,
        "success"
      );

      if (currentRole === "admin") {
        addAuditLog({
          module: "Khóa học",
          action: "Cập nhật tiến độ & điểm đồ án (Quản trị viên)",
          target: `${targetStudent.fullName} (${targetStudent.studentCode})`,
          detail: `Tiến độ: ${targetStudent.progressPercent}% → ${numericProgress}%${
            numericScore !== null ? ` • Điểm đồ án: ${numericScore}/10` : ""
          }.`,
          severity: "important",
        });
      }
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const transferStudentClass = useCallback(
    (studentId, nextClassCode, reason = "") => {
      if (currentRole !== "admin") {
        return false;
      }
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      const currentClasses = roleStates[currentRole]?.classes || [];
      const targetClass = currentClasses.find((c) => c.classCode === nextClassCode);
      if (!targetStudent || !targetClass || targetStudent.classCode === nextClassCode) {
        return false;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Quốc Bảo";
      const oldClassCode = targetStudent.classCode;
      const cleanReason = reason.trim() || "Điều phối khẩn cấp bởi Quản trị viên";

      const transferCareLog = {
        id: `care-transfer-${Date.now()}`,
        timestamp,
        author: `Quản trị viên ${authorName}`,
        type: "academic",
        title: `Chuyển lớp khẩn cấp: ${oldClassCode} → ${nextClassCode}`,
        note: cleanReason,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const nextClasses = (slice.classes || []).map((cls) => {
            if (cls.classCode === oldClassCode && cls.enrolledSeats > 0) {
              const updatedSeats = cls.enrolledSeats - 1;
              return {
                ...cls,
                enrolledSeats: updatedSeats,
                status: cls.status === "Đã đầy" ? "Đang tuyển sinh" : cls.status,
              };
            }
            if (cls.classCode === nextClassCode) {
              const updatedSeats = Math.min(cls.maxSeats, cls.enrolledSeats + 1);
              return {
                ...cls,
                enrolledSeats: updatedSeats,
                status: updatedSeats >= cls.maxSeats ? "Đã đầy" : cls.status,
              };
            }
            return cls;
          });

          const nextStudents = (slice.students || []).map((stu) =>
            stu.id === studentId
              ? {
                  ...stu,
                  classCode: targetClass.classCode,
                  trackInterest: targetClass.trackInterest || stu.trackInterest,
                  mentorName: targetClass.mentorName || stu.mentorName,
                  careLogs: [transferCareLog, ...(stu.careLogs || [])],
                }
              : stu
          );

          return {
            ...slice,
            classes: nextClasses,
            students: nextStudents,
          };
        })
      );

      addAuditLog({
        module: "Khóa học",
        action: "Chuyển lớp khẩn cấp cho học viên",
        target: `${targetStudent.fullName} (${targetStudent.studentCode})`,
        detail: `Chuyển lớp ${oldClassCode} → ${nextClassCode}. Lý do: ${cleanReason}.`,
        severity: "warning",
      });

      showToast(
        "Đã chuyển lớp khẩn cấp thành công",
        `${targetStudent.fullName} đã chuyển từ ${oldClassCode} sang ${nextClassCode}.`,
        "success"
      );
      return true;
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const reserveSeatForLead = useCallback(
    (classId, { leadId, note = "" }) => {
      const currentClasses = roleStates[currentRole]?.classes || [];
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetClass = currentClasses.find((c) => c.id === classId);
      const targetLead = currentLeads.find((l) => l.id === leadId);
      if (!targetClass || !targetLead) {
        return;
      }
      if (targetClass.enrolledSeats >= targetClass.maxSeats) {
        showToast(
          "Lớp đã đủ sĩ số",
          `Lớp ${targetClass.classCode} hiện không còn chỗ trống.`,
          "info"
        );
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";

      const reserveLog = {
        id: `log-rsv-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "trial",
        outcome: `Giữ chỗ lớp ${targetClass.classCode} (Khai giảng ${targetClass.startDate})`,
        note: note.trim() || `Đã giữ 01 suất học lớp ${targetClass.courseTitle}.`,
      };

      const syncedTask = {
        id: `tsk-rsv-${Date.now()}`,
        leadId: targetLead.id,
        dueDate: TODAY_DATE,
        time: "17:30",
        urgent: false,
        isFirstCall: false,
        isNew: true,
        studentName: targetLead.fullName,
        phone: targetLead.phone,
        background: targetLead.background,
        trackInterest: targetClass.trackInterest,
        taskType: "Gửi báo giá & học bổng",
        taskText: `Hoàn tất thủ tục nhập học giữ chỗ lớp ${targetClass.classCode}`,
        actionLabel: "Cập nhật",
        assigneeId: targetLead.assigneeId,
        assigneeName: targetLead.assigneeName,
        status: "pending",
        callOutcome: "",
        note: "",
        completedAt: "",
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const nextClasses = (slice.classes || []).map((cls) => {
            if (cls.id !== classId) {
              return cls;
            }
            const nextEnrolled = Math.min(cls.maxSeats, cls.enrolledSeats + 1);
            return {
              ...cls,
              enrolledSeats: nextEnrolled,
              status: nextEnrolled >= cls.maxSeats ? "Đã đầy" : cls.status,
            };
          });
          const hasLead = (slice.leads || []).some((l) => l.id === leadId);
          const shouldAddTask = roleOwnsAssignee(roleKey, targetLead.assigneeId);

          return {
            ...slice,
            classes: nextClasses,
            leads: hasLead
              ? slice.leads.map((lead) =>
                  lead.id === leadId
                    ? {
                        ...lead,
                        lastContactAt: timestamp,
                        hoursSinceLastContact: 0,
                        callLogs: [reserveLog, ...(lead.callLogs || [])],
                      }
                    : lead
                )
              : slice.leads,
            tasks: shouldAddTask ? [syncedTask, ...slice.tasks] : slice.tasks,
          };
        })
      );

      showToast(
        `Đã giữ chỗ lớp ${targetClass.classCode}`,
        `Đã giữ 1 suất cho ${targetLead.fullName} và đồng bộ sang Lịch nhắc việc.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const saveCourse = useCallback(
    (coursePayload) => {
      if (currentRole !== "admin" && currentRole !== "mentor") {
        return;
      }
      const isEdit = Boolean(coursePayload.id);
      const currentCourses = roleStates[currentRole]?.courses || [];
      const prevCourse = isEdit
        ? currentCourses.find((c) => c.id === coursePayload.id)
        : null;

      const nextCourse = {
        id: coursePayload.id || `crs-${Date.now()}`,
        code: coursePayload.code.trim().toUpperCase(),
        title: coursePayload.title.trim(),
        trackInterest: coursePayload.trackInterest,
        durationLabel: coursePayload.durationLabel.trim(),
        tuition: Number(coursePayload.tuition) || 15000000,
        installmentSummary:
          coursePayload.installmentSummary.trim() || "Trả góp 0% • Chia 2 đợt",
        targetAudience: coursePayload.targetAudience.trim(),
        capstoneOutput: coursePayload.capstoneOutput.trim(),
        techTags: coursePayload.techTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        modules: coursePayload.modules || [
          {
            title: "Module 1: Nền tảng & Dự án thực hành",
            sessions: 12,
            tech: coursePayload.techTags,
            outcome: coursePayload.capstoneOutput.trim(),
          },
        ],
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const existing = slice.courses || [];
          const nextCourses = isEdit
            ? existing.map((c) => (c.id === nextCourse.id ? nextCourse : c))
            : [nextCourse, ...existing];
          const nextClasses = isEdit
            ? (slice.classes || []).map((cls) =>
                cls.courseId === nextCourse.id
                  ? {
                      ...cls,
                      courseTitle: nextCourse.title,
                      trackInterest: nextCourse.trackInterest,
                    }
                  : cls
              )
            : slice.classes;
          return {
            ...slice,
            courses: nextCourses,
            classes: nextClasses,
          };
        })
      );

      if (currentRole === "admin") {
        const tuitionChanged = prevCourse && prevCourse.tuition !== nextCourse.tuition;
        addAuditLog({
          module: "Khóa học",
          action: isEdit
            ? "Cập nhật khóa học & học phí gốc"
            : "Thêm khóa học mới",
          target: `${nextCourse.title} (${nextCourse.code})`,
          detail: isEdit
            ? `${
                tuitionChanged
                  ? `Học phí niêm yết: ${formatVnd(prevCourse.tuition)} → ${formatVnd(
                      nextCourse.tuition
                    )}`
                  : `Cập nhật thông tin & đề cương (${formatVnd(nextCourse.tuition)})`
              } • Đồng bộ sang báo giá Phễu tuyển sinh.`
            : `Khởi tạo khóa học ${nextCourse.trackInterest} với học phí niêm yết ${formatVnd(
                nextCourse.tuition
              )}.`,
          severity: tuitionChanged ? "warning" : "important",
        });
      }

      showToast(
        isEdit ? "Đã cập nhật khóa học" : "Đã thêm khóa học mới",
        `${nextCourse.title} (${formatVnd(nextCourse.tuition)}).`,
        "success"
      );
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const deleteCourse = useCallback(
    (courseId) => {
      if (currentRole !== "admin") {
        return false;
      }
      const currentCourses = roleStates[currentRole]?.courses || [];
      const currentClasses = roleStates[currentRole]?.classes || [];
      const targetCourse = currentCourses.find((c) => c.id === courseId);
      if (!targetCourse) {
        return false;
      }

      const blockingClass = currentClasses.find(
        (cls) =>
          cls.courseId === courseId &&
          (cls.status === "Đang học" || cls.enrolledSeats > 0)
      );
      if (blockingClass) {
        showToast(
          "Không thể xóa khóa học đang vận hành",
          `Lớp ${blockingClass.classCode} thuộc khóa này đang có học viên hoặc đang học.`,
          "info"
        );
        return false;
      }

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => ({
          ...slice,
          courses: (slice.courses || []).filter((c) => c.id !== courseId),
          classes: (slice.classes || []).filter((cls) => cls.courseId !== courseId),
        }))
      );

      addAuditLog({
        module: "Khóa học",
        action: "Xóa khóa học chưa có lớp hoạt động",
        target: `${targetCourse.title} (${targetCourse.code})`,
        detail: `Đã xóa khóa học ${targetCourse.code} (học phí ${formatVnd(
          targetCourse.tuition
        )}) khỏi danh mục đào tạo.`,
        severity: "warning",
      });

      showToast(
        "Đã xóa khóa học",
        `Khóa "${targetCourse.title}" đã được gỡ khỏi danh mục.`,
        "info"
      );
      return true;
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const saveClass = useCallback(
    (classPayload) => {
      if (currentRole !== "admin" && currentRole !== "mentor") {
        return;
      }
      const isEdit = Boolean(classPayload.id);
      const currentCourses = roleStates[currentRole]?.courses || [];
      const matchedCourse = currentCourses.find((c) => c.id === classPayload.courseId);
      const maxSeats = Math.max(1, Number(classPayload.maxSeats) || 20);
      const enrolledSeats = Math.min(maxSeats, Math.max(0, Number(classPayload.enrolledSeats) || 0));

      const nextClass = {
        id: classPayload.id || `cls-${Date.now()}`,
        classCode: classPayload.classCode.trim().toUpperCase(),
        courseId: classPayload.courseId,
        courseTitle: matchedCourse?.title || classPayload.courseTitle || "Khóa học Webapp",
        trackInterest: matchedCourse?.trackInterest || classPayload.trackInterest || "Fullstack Webapp",
        startDate: classPayload.startDate.trim(),
        schedule: classPayload.schedule.trim(),
        format: classPayload.format,
        mentorName: classPayload.mentorName,
        maxSeats,
        enrolledSeats,
        status: enrolledSeats >= maxSeats ? "Đã đầy" : classPayload.status,
      };

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice) => {
          const existing = slice.classes || [];
          const nextClasses = isEdit
            ? existing.map((c) => (c.id === nextClass.id ? nextClass : c))
            : [nextClass, ...existing];
          return {
            ...slice,
            classes: nextClasses,
          };
        })
      );

      if (currentRole === "admin") {
        addAuditLog({
          module: "Khóa học",
          action: isEdit ? "Cập nhật lớp khai giảng" : "Mở lớp khai giảng mới",
          target: `${nextClass.classCode} (${nextClass.courseTitle})`,
          detail: `Khai giảng ${nextClass.startDate} • Sĩ số ${nextClass.enrolledSeats}/${nextClass.maxSeats} • Mentor ${nextClass.mentorName}.`,
          severity: "info",
        });
      }

      showToast(
        isEdit ? "Đã cập nhật thông tin lớp" : "Đã mở lớp khai giảng mới",
        `${nextClass.classCode} • Khai giảng ${nextClass.startDate} (${nextClass.enrolledSeats}/${nextClass.maxSeats} chỗ).`,
        "success"
      );
    },
    [addAuditLog, currentRole, roleStates, showToast]
  );

  const saveUser = useCallback(
    (userPayload) => {
      if (currentRole !== "admin") {
        return false;
      }
      const isEdit = Boolean(userPayload.id);
      const cleanName = userPayload.fullName.trim();
      const cleanEmail = userPayload.email.trim().toLowerCase();
      const formattedPhone = formatPhoneDisplay(userPayload.phone);
      const roleKey = userPayload.roleKey || "sales";
      const kpiType =
        roleKey === "sales" || roleKey === "manager"
          ? "revenue"
          : roleKey === "mentor"
            ? "sessions"
            : "system";
      const monthlyKpiTarget =
        roleKey === "admin" ? 0 : Math.max(0, Number(userPayload.monthlyKpiTarget) || 0);

      const nextUser = {
        id: userPayload.id || `usr-${roleKey}-${Date.now()}`,
        staffCode:
          prevUser?.staffCode ||
          userPayload.staffCode ||
          `NV-${roleKey.slice(0, 3).toUpperCase()}-${String(users.length + 1).padStart(3, "0")}`,
        fullName: cleanName,
        email: cleanEmail,
        phone: formattedPhone,
        roleKey,
        campus: userPayload.campus || "Cơ sở Quận 1 - TP.HCM",
        team: userPayload.team?.trim() || "Nhóm Tuyển sinh",
        monthlyKpiTarget,
        kpiType,
        status: userPayload.status || "active",
        lastLoginAt: userPayload.lastLoginAt || "Chưa đăng nhập",
        isCurrentAdmin: Boolean(userPayload.isCurrentAdmin),
        avatarUrl: prevUser?.avatarUrl || "",
        bio: prevUser?.bio || "",
        zaloSignature: prevUser?.zaloSignature || "",
        twoFactorEnabled: Boolean(prevUser?.twoFactorEnabled),
        activeSessions: prevUser?.activeSessions || [],
        notificationPrefs:
          prevUser?.notificationPrefs || createDefaultNotificationPrefs(roleKey),
      };

      const prevUser = isEdit ? users.find((u) => u.id === nextUser.id) : null;
      const resolvedCrmAssigneeId =
        prevUser?.crmAssigneeId ||
        userPayload.crmAssigneeId ||
        (roleKey === "sales" && !isEdit ? nextUser.id : undefined);

      const userToSave = {
        ...nextUser,
        crmAssigneeId: resolvedCrmAssigneeId,
      };

      setUsers((prev) =>
        isEdit
          ? prev.map((u) => (u.id === userToSave.id ? userToSave : u))
          : [userToSave, ...prev]
      );

      if (isEdit && prevUser && prevUser.fullName !== cleanName && resolvedCrmAssigneeId) {
        setRoleStates((prev) =>
          mapAllRoles(prev, (slice) => ({
            ...slice,
            leads: (slice.leads || []).map((l) =>
              l.assigneeId === resolvedCrmAssigneeId
                ? { ...l, assigneeName: cleanName }
                : l
            ),
            tasks: (slice.tasks || []).map((t) =>
              t.assigneeId === resolvedCrmAssigneeId
                ? { ...t, assigneeName: cleanName }
                : t
            ),
            students: (slice.students || []).map((s) =>
              s.assigneeId === resolvedCrmAssigneeId
                ? { ...s, assigneeName: cleanName }
                : s
            ),
          }))
        );
      }

      const roleLabel = ADMIN_ROLE_META[roleKey]?.label || roleKey;
      addAuditLog({
        module: "Tài khoản",
        action: isEdit ? "Cập nhật thông tin nhân sự" : "Cấp tài khoản nhân sự mới",
        target: `${cleanName} (${cleanEmail})`,
        detail: isEdit
          ? `Cập nhật hồ sơ ${cleanName}: vai trò ${prevUser ? `${ADMIN_ROLE_META[prevUser.roleKey]?.label || prevUser.roleKey} → ` : ""}${roleLabel}, cơ sở ${nextUser.campus}.`
          : `Tạo mới tài khoản ${roleLabel} tại ${nextUser.campus}.`,
        severity: isEdit && prevUser && prevUser.roleKey !== roleKey ? "important" : "info",
      });

      showToast(
        isEdit ? "Đã cập nhật tài khoản nhân sự" : "Đã thêm nhân sự mới thành công",
        `${cleanName} (${roleLabel}) đã được lưu vào danh sách nhân sự.`,
        "success"
      );
      return true;
    },
    [addAuditLog, currentRole, showToast, users]
  );

  const toggleUserLock = useCallback(
    (userId) => {
      if (currentRole !== "admin") {
        return;
      }
      const targetUser = users.find((u) => u.id === userId);
      if (!targetUser) {
        return;
      }
      if (targetUser.isCurrentAdmin) {
        showToast(
          "Không thể tự khóa tài khoản",
          "Tài khoản Quản trị viên đang đăng nhập được bảo vệ để tránh gián đoạn quyền quản trị.",
          "info"
        );
        return;
      }

      const nextStatus = targetUser.status === "active" ? "locked" : "active";
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
      );

      const isLocking = nextStatus === "locked";
      addAuditLog({
        module: "Tài khoản",
        action: isLocking ? "Khóa tài khoản nhân sự" : "Mở khóa tài khoản nhân sự",
        target: `${targetUser.fullName} (${targetUser.email})`,
        detail: isLocking
          ? `Vô hiệu hóa tạm thời quyền đăng nhập của tài khoản ${targetUser.fullName}.`
          : `Khôi phục trạng thái hoạt động cho tài khoản ${targetUser.fullName}.`,
        severity: isLocking ? "warning" : "important",
      });

      showToast(
        isLocking ? "Đã khóa tài khoản nhân sự" : "Đã mở khóa tài khoản nhân sự",
        `${targetUser.fullName} hiện ở trạng thái "${isLocking ? "Đã khóa" : "Đang hoạt động"}".`,
        isLocking ? "info" : "success"
      );
    },
    [addAuditLog, currentRole, showToast, users]
  );

  const resetUserPassword = useCallback(
    (userId) => {
      if (currentRole !== "admin") {
        return;
      }
      const targetUser = users.find((u) => u.id === userId);
      if (!targetUser) {
        return;
      }

      addAuditLog({
        module: "Tài khoản",
        action: "Đặt lại mật khẩu đăng nhập",
        target: `${targetUser.fullName} (${targetUser.email})`,
        detail: `Cấp liên kết khởi tạo mật khẩu mới và yêu cầu đổi mật khẩu ở lần đăng nhập kế tiếp.`,
        severity: "important",
      });

      showToast(
        "Đã đặt lại mật khẩu thành công",
        `Đã gửi hướng dẫn đặt lại mật khẩu về email ${targetUser.email}.`,
        "success"
      );
    },
    [addAuditLog, currentRole, showToast, users]
  );

  const updateRolePermissions = useCallback(
    (nextPermissions) => {
      if (currentRole !== "admin") {
        return;
      }
      const lockedAdminKeys = new Set();
      PERMISSION_MODULES.forEach((mod) => {
        mod.permissions.forEach((perm) => {
          if (perm.adminLocked) {
            lockedAdminKeys.add(perm.key);
          }
        });
      });

      const sanitized = structuredClone(nextPermissions);
      lockedAdminKeys.forEach((permKey) => {
        if (sanitized[permKey]) {
          sanitized[permKey].admin = true;
        }
      });

      let changedCount = 0;
      Object.keys(sanitized).forEach((permKey) => {
        const prevRow = rolePermissions[permKey] || {};
        const nextRow = sanitized[permKey] || {};
        ["sales", "manager", "mentor", "admin"].forEach((rk) => {
          if (Boolean(prevRow[rk]) !== Boolean(nextRow[rk])) {
            changedCount += 1;
          }
        });
      });

      setRolePermissions(sanitized);

      addAuditLog({
        module: "Phân quyền",
        action: "Cập nhật Ma trận phân quyền",
        target: "4 vai trò hệ thống",
        detail:
          changedCount > 0
            ? `Đã lưu ${changedCount} thay đổi quyền truy cập trên ma trận phân quyền.`
            : "Xác nhận lưu cấu hình ma trận phân quyền hiện tại.",
        severity: "important",
      });

      showToast(
        "Đã lưu thay đổi phân quyền",
        changedCount > 0
          ? `Đã áp dụng ${changedCount} điều chỉnh quyền truy cập cho các vai trò.`
          : "Ma trận phân quyền đã được đồng bộ thành công.",
        "success"
      );
    },
    [addAuditLog, currentRole, rolePermissions, showToast]
  );

  const resetRolePermissions = useCallback(() => {
    if (currentRole !== "admin") {
      return;
    }
    const defaults = getInitialRolePermissions();
    setRolePermissions(defaults);

    addAuditLog({
      module: "Phân quyền",
      action: "Khôi phục ma trận phân quyền mặc định",
      target: "Toàn bộ phân hệ nghiệp vụ",
      detail: "Khôi phục toàn bộ quyền truy cập của 4 vai trò về cấu hình tiêu chuẩn ban đầu.",
      severity: "warning",
    });

    showToast(
      "Đã khôi phục phân quyền mặc định",
      "Toàn bộ quyền truy cập đã trở về cấu hình tiêu chuẩn.",
      "info"
    );
  }, [addAuditLog, currentRole, showToast]);

  const updateSystemConfig = useCallback(
    (nextConfig) => {
      if (currentRole !== "admin") {
        return;
      }
      const normalized = {
        ...systemConfig,
        ...nextConfig,
        maxSalesScholarship: Math.max(0, Math.min(50, Number(nextConfig.maxSalesScholarship) || 0)),
        leadSlaHours: Math.max(1, Math.min(240, Number(nextConfig.leadSlaHours) || 48)),
        maxInstallments: Math.max(1, Math.min(4, Number(nextConfig.maxInstallments) || 2)),
        auditRetentionDays: Number(nextConfig.auditRetentionDays) || 180,
      };

      const diffs = [];
      if (systemConfig.maxSalesScholarship !== normalized.maxSalesScholarship) {
        diffs.push(
          `Trần học bổng Sales: ${systemConfig.maxSalesScholarship}% → ${normalized.maxSalesScholarship}%`
        );
      }
      if (systemConfig.leadSlaHours !== normalized.leadSlaHours) {
        diffs.push(
          `Cảnh báo SLA: ${systemConfig.leadSlaHours}h → ${normalized.leadSlaHours}h`
        );
      }
      if (systemConfig.maxInstallments !== normalized.maxInstallments) {
        diffs.push(
          `Số đợt trả góp: ${systemConfig.maxInstallments} đợt → ${normalized.maxInstallments} đợt`
        );
      }
      if (systemConfig.brandName !== normalized.brandName) {
        diffs.push(`Tên hệ thống: ${systemConfig.brandName} → ${normalized.brandName}`);
      }
      if (systemConfig.hotline !== normalized.hotline) {
        diffs.push(`Hotline: ${systemConfig.hotline} → ${normalized.hotline}`);
      }
      if (systemConfig.supportEmail !== normalized.supportEmail) {
        diffs.push(`Email: ${systemConfig.supportEmail} → ${normalized.supportEmail}`);
      }
      if (systemConfig.headquartersAddress !== normalized.headquartersAddress) {
        diffs.push("Cập nhật địa chỉ cơ sở chính");
      }
      if (systemConfig.defaultTrialMeetingLink !== normalized.defaultTrialMeetingLink) {
        diffs.push("Cập nhật liên kết phòng họp học thử mặc định");
      }
      if (systemConfig.requireDeleteReason !== normalized.requireDeleteReason) {
        diffs.push(
          `Bắt buộc lý do khi xóa: ${systemConfig.requireDeleteReason ? "Bật" : "Tắt"} → ${
            normalized.requireDeleteReason ? "Bật" : "Tắt"
          }`
        );
      }
      if (systemConfig.auditRetentionDays !== normalized.auditRetentionDays) {
        diffs.push(
          `Lưu vết nhật ký: ${systemConfig.auditRetentionDays} ngày → ${normalized.auditRetentionDays} ngày`
        );
      }
      if (systemConfig.alertOverLimitScholarship !== normalized.alertOverLimitScholarship) {
        diffs.push(
          `Cảnh báo vượt khung học bổng: ${systemConfig.alertOverLimitScholarship ? "Bật" : "Tắt"} → ${
            normalized.alertOverLimitScholarship ? "Bật" : "Tắt"
          }`
        );
      }

      setSystemConfig(normalized);

      addAuditLog({
        module: "Chính sách",
        action: "Lưu cấu hình chính sách hệ thống",
        target: `${normalized.brandName} • Chính sách & Bảo mật`,
        detail:
          diffs.length > 0
            ? diffs.join(" • ")
            : "Xác nhận lưu lại cấu hình chính sách hệ thống hiện hành.",
        severity: "important",
      });

      showToast(
        "Đã lưu cấu hình hệ thống",
        diffs.length > 0
          ? `${diffs.length} thiết lập chính sách đã được cập nhật và ghi nhật ký.`
          : "Cấu hình hệ thống đã được đồng bộ thành công.",
        "success"
      );
    },
    [addAuditLog, currentRole, showToast, systemConfig]
  );

  const currentUserProfile = useMemo(() => {
    const preferredId = CURRENT_USER_ID_BY_ROLE[currentRole];
    return (
      users.find((u) => u.id === preferredId) ||
      users.find((u) => u.roleKey === currentRole) ||
      users[0]
    );
  }, [users, currentRole]);

  const updateCurrentProfile = useCallback(
    (payload = {}) => {
      if (!currentUserProfile) {
        return false;
      }

      // Privilege Escalation Guard: only safe personal profile fields may be updated here
      const safeFullName =
        typeof payload.fullName === "string" && payload.fullName.trim()
          ? payload.fullName.trim()
          : currentUserProfile.fullName;
      const safePhone =
        typeof payload.phone === "string" && payload.phone.trim()
          ? formatPhoneDisplay(payload.phone)
          : currentUserProfile.phone;
      const safeCampus =
        typeof payload.campus === "string" && payload.campus.trim()
          ? payload.campus.trim()
          : currentUserProfile.campus;
      const safeBio =
        typeof payload.bio === "string" ? payload.bio.trim() : currentUserProfile.bio || "";
      const safeZaloSignature =
        typeof payload.zaloSignature === "string"
          ? payload.zaloSignature.trim()
          : currentUserProfile.zaloSignature || "";
      const safeAvatarUrl =
        typeof payload.avatarUrl === "string"
          ? payload.avatarUrl
          : currentUserProfile.avatarUrl || "";
      const safeTwoFactor =
        typeof payload.twoFactorEnabled === "boolean"
          ? payload.twoFactorEnabled
          : Boolean(currentUserProfile.twoFactorEnabled);
      const safeNotificationPrefs =
        payload.notificationPrefs && typeof payload.notificationPrefs === "object"
          ? payload.notificationPrefs
          : currentUserProfile.notificationPrefs;

      const prevName = currentUserProfile.fullName;
      const nextInitials = getAdminUserInitials(safeFullName);
      const targetId = currentUserProfile.id;
      const crmAssigneeId = currentUserProfile.crmAssigneeId;

      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetId
            ? {
                ...u,
                fullName: safeFullName,
                phone: safePhone,
                campus: safeCampus,
                bio: safeBio,
                zaloSignature: safeZaloSignature,
                avatarUrl: safeAvatarUrl,
                twoFactorEnabled: safeTwoFactor,
                notificationPrefs: safeNotificationPrefs,
              }
            : u
        )
      );

      setRoleStates((prev) =>
        mapAllRoles(prev, (slice, roleKey) => {
          const isCurrentSlice = roleKey === currentRole;
          const shouldRenameAssignee = prevName !== safeFullName && Boolean(crmAssigneeId);
          return {
            ...slice,
            userName: isCurrentSlice ? safeFullName : slice.userName,
            initials: isCurrentSlice ? nextInitials : slice.initials,
            leads: shouldRenameAssignee
              ? (slice.leads || []).map((l) =>
                  l.assigneeId === crmAssigneeId ? { ...l, assigneeName: safeFullName } : l
                )
              : slice.leads,
            tasks: shouldRenameAssignee
              ? (slice.tasks || []).map((t) =>
                  t.assigneeId === crmAssigneeId ? { ...t, assigneeName: safeFullName } : t
                )
              : slice.tasks,
            students: shouldRenameAssignee
              ? (slice.students || []).map((s) =>
                  s.assigneeId === crmAssigneeId ? { ...s, assigneeName: safeFullName } : s
                )
              : slice.students,
          };
        })
      );

      if (!payload.silent) {
        const changes = [];
        if (prevName !== safeFullName) {
          changes.push(`Họ tên: ${prevName} → ${safeFullName}`);
        }
        if (currentUserProfile.phone !== safePhone) {
          changes.push(`SĐT: ${safePhone}`);
        }
        if (currentUserProfile.campus !== safeCampus) {
          changes.push(`Cơ sở: ${safeCampus}`);
        }
        if ((currentUserProfile.avatarUrl || "") !== safeAvatarUrl) {
          changes.push(safeAvatarUrl ? "Cập nhật ảnh đại diện" : "Gỡ ảnh đại diện");
        }
        if ((currentUserProfile.zaloSignature || "") !== safeZaloSignature) {
          changes.push("Cập nhật chữ ký Zalo");
        }
        if ((currentUserProfile.bio || "") !== safeBio) {
          changes.push("Cập nhật giới thiệu");
        }

        addAuditLog({
          module: "Tài khoản",
          action: payload.auditAction || "Cập nhật hồ sơ cá nhân",
          target: `${safeFullName} (${currentUserProfile.email})`,
          detail:
            payload.auditDetail ||
            (changes.length > 0
              ? changes.join(" • ")
              : "Đồng bộ lại thông tin hồ sơ cá nhân."),
          severity: "info",
          actorName: safeFullName,
        });

        showToast(
          payload.toastTitle || "Đã cập nhật hồ sơ cá nhân",
          payload.toastMessage ||
            "Thông tin tài khoản đã được lưu và đồng bộ trên toàn hệ thống.",
          "success"
        );
      }

      return true;
    },
    [addAuditLog, currentRole, currentUserProfile, showToast]
  );

  const changeCurrentPassword = useCallback(() => {
    if (!currentUserProfile) {
      return false;
    }
    addAuditLog({
      module: "Tài khoản",
      action: "Đổi mật khẩu tài khoản",
      target: `${currentUserProfile.fullName} (${currentUserProfile.email})`,
      detail: "Tài khoản đã cập nhật mật khẩu đăng nhập mới đạt chuẩn bảo mật.",
      severity: "important",
      actorName: currentUserProfile.fullName,
    });
    showToast(
      "Đổi mật khẩu thành công",
      "Mật khẩu mới đã được áp dụng cho tài khoản của bạn.",
      "success"
    );
    return true;
  }, [addAuditLog, currentUserProfile, showToast]);

  const toggleCurrentTwoFactor = useCallback(
    (nextEnabled) => {
      if (!currentUserProfile) {
        return;
      }
      const enabled = Boolean(nextEnabled);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserProfile.id ? { ...u, twoFactorEnabled: enabled } : u
        )
      );
      addAuditLog({
        module: "Tài khoản",
        action: enabled ? "Bật xác thực 2 lớp (2FA)" : "Tắt xác thực 2 lớp (2FA)",
        target: `${currentUserProfile.fullName} (${currentUserProfile.email})`,
        detail: enabled
          ? "Kích hoạt lớp bảo vệ xác thực 2 bước khi đăng nhập từ thiết bị lạ."
          : "Tắt chế độ xác thực 2 lớp trên tài khoản cá nhân.",
        severity: "important",
        actorName: currentUserProfile.fullName,
      });
      showToast(
        enabled ? "Đã bật xác thực 2 lớp (2FA)" : "Đã tắt xác thực 2 lớp (2FA)",
        enabled
          ? "Tài khoản của bạn được tăng cường bảo mật khi đăng nhập."
          : "Đã tắt yêu cầu mã xác thực bổ sung.",
        enabled ? "success" : "info"
      );
    },
    [addAuditLog, currentUserProfile, showToast]
  );

  const revokeCurrentSession = useCallback(
    (sessionId) => {
      if (!currentUserProfile) {
        return;
      }
      const sessions = currentUserProfile.activeSessions || [];
      const targetSession = sessions.find((s) => s.id === sessionId);
      if (!targetSession || targetSession.isCurrent) {
        return;
      }

      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserProfile.id
            ? {
                ...u,
                activeSessions: (u.activeSessions || []).filter((s) => s.id !== sessionId),
              }
            : u
        )
      );

      addAuditLog({
        module: "Tài khoản",
        action: "Đăng xuất thiết bị từ xa",
        target: `${currentUserProfile.fullName} (${targetSession.deviceName})`,
        detail: `Đã thu hồi phiên đăng nhập trên ${targetSession.deviceName} (${targetSession.location}).`,
        severity: "warning",
        actorName: currentUserProfile.fullName,
      });

      showToast(
        "Đã đăng xuất thiết bị",
        `Phiên làm việc trên "${targetSession.deviceName}" đã được ngắt kết nối.`,
        "info"
      );
    },
    [addAuditLog, currentUserProfile, showToast]
  );

  const updateCurrentPreferences = useCallback(
    (nextPrefs) => {
      if (!currentUserProfile) {
        return;
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserProfile.id ? { ...u, notificationPrefs: nextPrefs } : u
        )
      );
      addAuditLog({
        module: "Tài khoản",
        action: "Cập nhật tùy chọn thông báo",
        target: `${currentUserProfile.fullName} (${currentUserProfile.email})`,
        detail: "Cập nhật danh mục nhận thông báo trong hệ thống và qua email.",
        severity: "info",
        actorName: currentUserProfile.fullName,
      });
      showToast(
        "Đã lưu tùy chọn thông báo",
        "Cấu hình nhận thông báo theo vai trò đã được cập nhật.",
        "success"
      );
    },
    [addAuditLog, currentUserProfile, showToast]
  );

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setFilterStatus("all");
  }, []);

  const activeRoleData = useMemo(() => {
    const base = roleStates[currentRole];
    if (!currentUserProfile) {
      return base;
    }
    return {
      ...base,
      userName: currentUserProfile.fullName,
      initials: getAdminUserInitials(currentUserProfile.fullName),
      avatarUrl: currentUserProfile.avatarUrl || "",
    };
  }, [roleStates, currentRole, currentUserProfile]);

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
      movePipelineStage,
      quoteScholarship,
      approveScholarship,
      enrollLead,
      markLeadLost,
      addCallLog,
      bookTrialForLead,
      scheduleTrial,
      confirmTrialAttendance,
      rescheduleTrial,
      submitTrialAssessment,
      moveTrialToQuote,
      assignLead,
      deleteLead,
      updateLeadStatus,
      addTask,
      completeTask,
      rescheduleTask,
      remindInstallment2,
      markInstallment2Paid,
      createUpsellDeal,
      addStudentCareLog,
      updateStudentProgress,
      transferStudentClass,
      reserveSeatForLead,
      saveCourse,
      deleteCourse,
      saveClass,
      users,
      currentUserProfile,
      salesTeamMembers,
      rolePermissions,
      systemConfig,
      auditLogs,
      addAuditLog,
      saveUser,
      toggleUserLock,
      resetUserPassword,
      updateRolePermissions,
      resetRolePermissions,
      updateSystemConfig,
      updateCurrentProfile,
      changeCurrentPassword,
      toggleCurrentTwoFactor,
      revokeCurrentSession,
      updateCurrentPreferences,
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
      movePipelineStage,
      quoteScholarship,
      approveScholarship,
      enrollLead,
      markLeadLost,
      addCallLog,
      bookTrialForLead,
      scheduleTrial,
      confirmTrialAttendance,
      rescheduleTrial,
      submitTrialAssessment,
      moveTrialToQuote,
      assignLead,
      deleteLead,
      updateLeadStatus,
      addTask,
      completeTask,
      rescheduleTask,
      remindInstallment2,
      markInstallment2Paid,
      createUpsellDeal,
      addStudentCareLog,
      updateStudentProgress,
      transferStudentClass,
      reserveSeatForLead,
      saveCourse,
      deleteCourse,
      saveClass,
      users,
      currentUserProfile,
      salesTeamMembers,
      rolePermissions,
      systemConfig,
      auditLogs,
      addAuditLog,
      saveUser,
      toggleUserLock,
      resetUserPassword,
      updateRolePermissions,
      resetRolePermissions,
      updateSystemConfig,
      updateCurrentProfile,
      changeCurrentPassword,
      toggleCurrentTwoFactor,
      revokeCurrentSession,
      updateCurrentPreferences,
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
