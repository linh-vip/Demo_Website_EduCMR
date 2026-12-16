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

export function RoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState("sales");
  const [roleStates, setRoleStates] = useState(() => buildInitialAllRoles());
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
            leads: [newLead, ...(currentData.leads || [])],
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          resolvedStatus
        );

        const nextUncalled =
          movedFromUncalled && currentData.kpi.uncalledCount > 0
            ? currentData.kpi.uncalledCount - 1
            : currentData.kpi.uncalledCount;

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            funnelStages: nextFunnel,
            kpi: {
              ...currentData.kpi,
              uncalledCount: nextUncalled,
            },
          },
        };
      });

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
      const isSalesPending = currentRole === "sales" && pct > 15;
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          "Đã báo giá / Học bổng"
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            funnelStages: nextFunnel,
            kpi: {
              ...currentData.kpi,
              uncalledCount:
                wasUncalled && currentData.kpi.uncalledCount > 0
                  ? currentData.kpi.uncalledCount - 1
                  : currentData.kpi.uncalledCount,
            },
          },
        };
      });

      showToast(
        resolvedApproval === "pending"
          ? "Đã lập báo giá (Chờ Manager duyệt học bổng)"
          : "Đã lập Báo giá & Xét học bổng",
        `${targetLead.fullName} • Học phí sau ưu đãi: ${formatVnd(finalTuition)}.`,
        resolvedApproval === "pending" ? "info" : "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const approveScholarship = useCallback(
    (leadId) => {
      if (currentRole !== "manager" && currentRole !== "admin") {
        showToast(
          "Không đủ quyền phê duyệt",
          "Chỉ Manager hoặc Admin mới được duyệt học bổng > 15%.",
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                scholarshipStatus: "approved",
                callLogs: [approveLog, ...(lead.callLogs || [])],
              }
            : lead
        );
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
          },
        };
      });

      showToast(
        "Đã phê duyệt học bổng",
        `${targetLead.fullName} (giảm ${targetLead.scholarshipPercent}%) đã sẵn sàng chốt nhập học.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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

        const existingStudentIndex = (currentData.students || []).findIndex(
          (s) => s.leadId === leadId
        );
        const nextStudents =
          existingStudentIndex >= 0
            ? currentData.students.map((s, idx) =>
                idx === existingStudentIndex ? newStudent : s
              )
            : [newStudent, ...(currentData.students || [])];

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          "Chốt nhập học"
        );

        const nextClasses = !alreadyEnrolled
          ? (currentData.classes || []).map((cls) => {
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
          : currentData.classes;

        const nextKpi = { ...currentData.kpi };
        if (!alreadyEnrolled) {
          nextKpi.conversionWon += 1;
          if (nextKpi.revenueTarget > 0) {
            const updatedAmount = (nextKpi.revenueAmount || 0) + netTuition;
            const pct = Math.min(
              100,
              Math.round((updatedAmount / nextKpi.revenueTarget) * 100)
            );
            const exactPct = ((updatedAmount / nextKpi.revenueTarget) * 100).toFixed(1);
            nextKpi.revenueAmount = updatedAmount;
            nextKpi.revenueValue = formatVnd(updatedAmount);
            nextKpi.revenueProgress = pct;
            nextKpi.revenueMeta = `${
              currentRole === "sales" ? `${pct}%` : `${exactPct}%`
            } KPI (${formatMillionOrBillion(updatedAmount)} / ${
              nextKpi.revenueTargetLabel
            })`;
          }
        }
        if (wasUncalled && nextKpi.uncalledCount > 0) {
          nextKpi.uncalledCount -= 1;
        }

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            students: nextStudents,
            classes: nextClasses,
            funnelStages: nextFunnel,
            kpi: nextKpi,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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
        );

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          "Tạm dừng"
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            funnelStages: nextFunnel,
            kpi: {
              ...currentData.kpi,
              uncalledCount:
                wasUncalled && currentData.kpi.uncalledCount > 0
                  ? currentData.kpi.uncalledCount - 1
                  : currentData.kpi.uncalledCount,
            },
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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
        );

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          resolvedStatus
        );

        let nextTasks = currentData.tasks;
        if (followUp && followUp.dueDate && followUp.time) {
          const syncedTask = {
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
          };
          nextTasks = [syncedTask, ...nextTasks];
        }

        const nextUncalled =
          movedFromUncalled && currentData.kpi.uncalledCount > 0
            ? currentData.kpi.uncalledCount - 1
            : currentData.kpi.uncalledCount;

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            tasks: nextTasks,
            funnelStages: nextFunnel,
            kpi: {
              ...currentData.kpi,
              uncalledCount: nextUncalled,
            },
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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
        );

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          "Đã hẹn học thử / Test"
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            tasks: [syncedTask, ...currentData.tasks],
            trials: [syncedTrial, ...(currentData.trials || [])],
            kpi: {
              ...currentData.kpi,
              trialsCount: currentData.kpi.trialsCount + 1,
              uncalledCount:
                wasUncalled && currentData.kpi.uncalledCount > 0
                  ? currentData.kpi.uncalledCount - 1
                  : currentData.kpi.uncalledCount,
            },
            funnelStages: nextFunnel,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        let nextLeads = currentData.leads || [];
        let nextFunnel = currentData.funnelStages;
        let nextUncalled = currentData.kpi.uncalledCount;

        if (matchedLead) {
          const wasUncalled = matchedLead.status === "Mới - Chưa gọi";
          if (wasUncalled && nextUncalled > 0) {
            nextUncalled -= 1;
          }
          nextFunnel = syncFunnelStages(
            currentData.funnelStages,
            matchedLead.status,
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
            lead.id === matchedLead.id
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
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            trials: [newTrial, ...(currentData.trials || [])],
            tasks: [syncedTask, ...currentData.tasks],
            funnelStages: nextFunnel,
            kpi: {
              ...currentData.kpi,
              trialsCount: currentData.kpi.trialsCount + 1,
              uncalledCount: nextUncalled,
            },
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextTrials = (currentData.trials || []).map((trial) =>
          trial.id === trialId ? { ...trial, attendanceStatus: nextStatus } : trial
        );
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            trials: nextTrials,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextTrials = (currentData.trials || []).map((trial) =>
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

        const nextLeads = (currentData.leads || []).map((lead) => {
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
          ...prev,
          [currentRole]: {
            ...currentData,
            trials: nextTrials,
            leads: nextLeads,
          },
        };
      });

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
      const assessmentPayload = {
        graded: true,
        logicScore: Number(logicScore),
        codingReadiness,
        recommendedTrack,
        recommendedLevel: recommendedLevel.trim() || "Lớp chuẩn K35",
        strengths: strengths.trim(),
        mentorNote: mentorNote.trim(),
        gradedBy: graderName,
        gradedAt: timestamp,
      };

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextTrials = (currentData.trials || []).map((trial) =>
          trial.id === trialId
            ? {
                ...trial,
                attendanceStatus: "Đã tham gia",
                assessment: assessmentPayload,
              }
            : trial
        );

        const nextLeads = (currentData.leads || []).map((lead) => {
          if (lead.id !== targetTrial.leadId) {
            return lead;
          }
          const logEntry = {
            id: `log-grade-${Date.now()}`,
            timestamp,
            author: `Mentor ${graderName}`,
            type: "trial",
            outcome: `Phiếu đánh giá: ${logicScore}/10 • ${codingReadiness}`,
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
          ...prev,
          [currentRole]: {
            ...currentData,
            trials: nextTrials,
            leads: nextLeads,
          },
        };
      });

      showToast(
        "Đã lưu Phiếu đánh giá đầu vào",
        `${targetTrial.studentName}: ${logicScore}/10 (${codingReadiness}).`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
  );

  const assignLead = useCallback(
    (leadId, { assigneeId, note }) => {
      if (currentRole !== "manager" && currentRole !== "admin") {
        return;
      }
      const currentLeads = roleStates[currentRole]?.leads || [];
      const targetLead = currentLeads.find((l) => l.id === leadId);
      const nextMember = SALES_TEAM_MEMBERS.find((m) => m.id === assigneeId);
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                assigneeId: nextMember.id,
                assigneeName: nextMember.name,
                callLogs: [assignLog, ...(lead.callLogs || [])],
              }
            : lead
        );

        const nextTasks = currentData.tasks.map((task) => {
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
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            tasks: nextTasks,
          },
        };
      });

      showToast(
        "Đã điều chuyển nhân viên phụ trách",
        `Lead ${targetLead.fullName} đã được giao cho Sales ${nextMember.name}.`,
        "info"
      );
    },
    [currentRole, roleStates, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextLeads = currentData.leads.map((lead) =>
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
        );

        const nextFunnel = syncFunnelStages(
          currentData.funnelStages,
          targetLead.status,
          resolvedStatus
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            funnelStages: nextFunnel,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            tasks: [newTask, ...currentData.tasks],
          },
        };
      });

      showToast(
        "Đã tạo lịch nhắc Follow-up mới",
        `${studentName.trim()} • ${formatDueDateLabel(newTask.dueDate)} lúc ${newTask.time}.`,
        "success"
      );
    },
    [currentRole, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        let nextTasks = currentData.tasks.map((task) =>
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

        const nextLeads = (currentData.leads || []).map((lead) => {
          const matchesLead =
            lead.id === targetTask.leadId ||
            (lead.fullName === targetTask.studentName && lead.phone === targetTask.phone);
          if (!matchesLead) {
            return lead;
          }
          const logEntry = {
            id: `log-tsk-${Date.now()}`,
            timestamp: fullTimestamp,
            author: currentData.userName || targetTask.assigneeName,
            type: "call",
            outcome: outcomeText || `Hoàn thành: ${targetTask.taskText}`,
            note: noteText || "Đã hoàn tất từ danh sách nhắc việc.",
          };
          return {
            ...lead,
            hoursSinceLastContact: 0,
            lastContactAt: fullTimestamp,
            stage: lead.stage === "new" ? "consulting" : lead.stage,
            status:
              lead.status === "Mới - Chưa gọi" ? "Đang tư vấn lộ trình" : lead.status,
            urgent: false,
            callLogs: [logEntry, ...(lead.callLogs || [])],
          };
        });

        if (nextFollowUp && nextFollowUp.dueDate && nextFollowUp.time) {
          const followUpTask = {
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
          };
          nextTasks = [followUpTask, ...nextTasks];
        }

        const nextUncalled =
          targetTask.isFirstCall && currentData.kpi.uncalledCount > 0
            ? currentData.kpi.uncalledCount - 1
            : currentData.kpi.uncalledCount;

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            leads: nextLeads,
            tasks: nextTasks,
            kpi: {
              ...currentData.kpi,
              uncalledCount: nextUncalled,
            },
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextTasks = currentData.tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                dueDate,
                time,
                status: "pending",
                note: note?.trim() ? note.trim() : task.note,
              }
            : task
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            tasks: nextTasks,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextStudents = (currentData.students || []).map((stu) =>
          stu.id === studentId
            ? { ...stu, careLogs: [careEntry, ...(stu.careLogs || [])] }
            : stu
        );
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            students: nextStudents,
            tasks: [syncedTask, ...currentData.tasks],
          },
        };
      });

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
      const currentStudents = roleStates[currentRole]?.students || [];
      const targetStudent = currentStudents.find((s) => s.id === studentId);
      if (!targetStudent) {
        return;
      }

      const timestamp = getCurrentTimeStampLabel();
      const authorName = roleStates[currentRole]?.userName || "Minh Tuấn";
      const remaining = Math.max(
        0,
        (targetStudent.totalTuition || 0) - (targetStudent.paidAmount || 0)
      );

      const careEntry = {
        id: `care-paid-${Date.now()}`,
        timestamp,
        author: authorName,
        type: "tuition",
        title: "Xác nhận hoàn tất học phí đợt 2",
        note: `Đã thu đủ ${formatVnd(remaining)}${paymentNote.trim() ? ` — ${paymentNote.trim()}` : ""}.`,
      };

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextStudents = (currentData.students || []).map((stu) => {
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
            installments: nextInstallments,
            careLogs: [careEntry, ...(stu.careLogs || [])],
          };
        });

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            students: nextStudents,
          },
        };
      });

      showToast(
        "Đã xác nhận hoàn tất học phí",
        `${targetStudent.fullName} đã thanh toán đủ 100% học phí.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextStudents = (currentData.students || []).map((stu) =>
          stu.id === studentId
            ? {
                ...stu,
                upsellStatus: "Đã tạo cơ hội",
                careLogs: [careEntry, ...(stu.careLogs || [])],
              }
            : stu
        );

        const nextFunnel = currentData.funnelStages.map((stage, idx) =>
          idx === 3 ? { ...stage, count: stage.count + 1 } : stage
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            students: nextStudents,
            leads: [newUpsellLead, ...(currentData.leads || [])],
            tasks: [upsellTask, ...currentData.tasks],
            funnelStages: nextFunnel,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextStudents = (currentData.students || []).map((stu) =>
          stu.id === studentId
            ? { ...stu, careLogs: [careEntry, ...(stu.careLogs || [])] }
            : stu
        );
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            students: nextStudents,
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextStudents = (currentData.students || []).map((stu) => {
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
        });

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            students: nextStudents,
          },
        };
      });

      showToast(
        "Đã cập nhật tiến độ & điểm đồ án",
        `${targetStudent.fullName}: ${numericProgress}% hoàn thành.`,
        "success"
      );
    },
    [currentRole, roleStates, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const nextClasses = (currentData.classes || []).map((cls) => {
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

        const nextLeads = (currentData.leads || []).map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                lastContactAt: timestamp,
                hoursSinceLastContact: 0,
                callLogs: [reserveLog, ...(lead.callLogs || [])],
              }
            : lead
        );

        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            classes: nextClasses,
            leads: nextLeads,
            tasks: [syncedTask, ...currentData.tasks],
          },
        };
      });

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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const existing = currentData.courses || [];
        const nextCourses = isEdit
          ? existing.map((c) => (c.id === nextCourse.id ? nextCourse : c))
          : [nextCourse, ...existing];
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            courses: nextCourses,
          },
        };
      });

      showToast(
        isEdit ? "Đã cập nhật khóa học" : "Đã thêm khóa học mới",
        `${nextCourse.title} (${formatVnd(nextCourse.tuition)}).`,
        "success"
      );
    },
    [currentRole, showToast]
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

      setRoleStates((prev) => {
        const currentData = prev[currentRole];
        const existing = currentData.classes || [];
        const nextClasses = isEdit
          ? existing.map((c) => (c.id === nextClass.id ? nextClass : c))
          : [nextClass, ...existing];
        return {
          ...prev,
          [currentRole]: {
            ...currentData,
            classes: nextClasses,
          },
        };
      });

      showToast(
        isEdit ? "Đã cập nhật thông tin lớp" : "Đã mở lớp khai giảng mới",
        `${nextClass.classCode} • Khai giảng ${nextClass.startDate} (${nextClass.enrolledSeats}/${nextClass.maxSeats} chỗ).`,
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
      updateLeadStatus,
      addTask,
      completeTask,
      rescheduleTask,
      remindInstallment2,
      markInstallment2Paid,
      createUpsellDeal,
      addStudentCareLog,
      updateStudentProgress,
      reserveSeatForLead,
      saveCourse,
      saveClass,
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
      updateLeadStatus,
      addTask,
      completeTask,
      rescheduleTask,
      remindInstallment2,
      markInstallment2Paid,
      createUpsellDeal,
      addStudentCareLog,
      updateStudentProgress,
      reserveSeatForLead,
      saveCourse,
      saveClass,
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
