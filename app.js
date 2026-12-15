"use strict";

(function initEduCrmDashboard() {
  /**
   * Role configurations for live RBAC switching.
   * Default on page load is always "sales".
   */
  const ROLE_CONFIGS = {
    sales: {
      roleKey: "sales",
      roleLabel: "Sales",
      userName: "Minh Tuấn",
      initials: "MT",
      headerTitle: "Tổng quan Chỉ tiêu Cá nhân",
      period: "Tháng 12/2026",
      rbacNotice: "Phân quyền RBAC (Sales): Đã ẩn mục Báo cáo tổng & Cài đặt hệ thống",
      navLabels: {
        dashboard: "Tổng quan KPI",
        tasks: "Lịch nhắc việc",
        trials: "Học thử & Test"
      },
      kpi: {
        revenueTitle: "Doanh số cá nhân (Tháng)",
        revenueValue: "126.000.000 đ",
        revenueProgress: 84,
        revenueMeta: "84% KPI (126 / 150 triệu)",
        leadsTitle: "Lead được giao hôm nay",
        leadsCount: 8,
        leadsUnit: "Học viên",
        uncalledCount: 3,
        uncalledSuffix: "Lead mới chưa gọi lần 1",
        trialsTitle: "Lịch học thử / Test tuần này",
        trialsCount: 6,
        trialsUnit: "Buổi hẹn",
        trialsMeta: "4 đã xác nhận • 2 chờ nhắc",
        conversionTitle: "Tỷ lệ chốt cá nhân",
        conversionWon: 9,
        conversionTotal: 40,
        conversionUnit: "Lead phụ trách"
      },
      funnelTitle: "Biểu đồ Phễu Tuyển sinh Cá nhân",
      funnelSubtitle: "Theo dõi chuyển đổi theo từng giai đoạn tư vấn Webapp",
      funnelStages: [
        { label: "1. Mới tiếp nhận", count: 18, unit: "Leads", barClass: "bar-blue-1", isWon: false },
        { label: "2. Đã tư vấn lộ trình Webapp", count: 12, unit: "Leads", barClass: "bar-blue-2", isWon: false },
        { label: "3. Đăng ký học thử Demo / Test logic", count: 7, unit: "Leads", barClass: "bar-blue-3", isWon: false },
        { label: "4. Đã báo giá & xét học bổng", count: 5, unit: "Leads", barClass: "bar-blue-4", isWon: false },
        { label: "5. Chốt nhập học", count: 9, unit: "Học viên", barClass: "bar-won", isWon: true }
      ],
      donutTitle: "Nhu cầu Học viên theo Mảng Webapp",
      donutSubtitle: "Phân bổ định hướng lộ trình của Lead",
      donutScope: "Cá nhân",
      tracks: {
        "Fullstack Webapp": 18,
        "Frontend ReactJS": 14,
        "Backend Laravel/Node": 8
      },
      tableTitle: "Lịch nhắc Follow-up Ưu tiên Hôm nay",
      tableSubtitle: "Đồng bộ trực tiếp từ Lịch nhắc việc",
      tasks: [
        {
          id: "task-1",
          time: "14:30",
          urgent: true,
          isFirstCall: true,
          studentName: "Lê Hoàng Nam",
          phone: "0909.123.456",
          background: "Trái ngành",
          trackInterest: "Fullstack React/Laravel",
          taskText: "Gọi tư vấn lần 1 & gửi lộ trình học",
          actionLabel: "Gọi ngay",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "task-2",
          time: "16:00",
          urgent: false,
          isFirstCall: false,
          studentName: "Phạm Thị Mai",
          phone: "0912.456.789",
          background: "Sinh viên IT",
          trackInterest: "Frontend ReactJS",
          taskText: "Nhắc lịch tham gia lớp học thử Demo 19:00 tối",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "task-3",
          time: "17:15",
          urgent: false,
          isFirstCall: false,
          studentName: "Đỗ Gia Huy",
          phone: "0988.789.012",
          background: "Đã biết cơ bản",
          trackInterest: "Backend Laravel",
          taskText: "Gửi báo giá học phí & chính sách trả góp 0%",
          actionLabel: "Cập nhật",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "task-4",
          time: "18:30",
          urgent: false,
          isFirstCall: false,
          studentName: "Trần Ngọc Lan",
          phone: "0933.221.889",
          background: "Trái ngành",
          trackInterest: "Frontend ReactJS",
          taskText: "Tư vấn chuyển đổi lộ trình từ cơ bản lên React",
          actionLabel: "Gọi ngay",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "task-5",
          time: "20:00",
          urgent: false,
          isFirstCall: false,
          studentName: "Võ Minh Khang",
          phone: "0977.654.321",
          background: "Sinh viên IT",
          trackInterest: "Fullstack Webapp",
          taskText: "Gửi kết quả bài test logic & xếp lịch phỏng vấn",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        }
      ]
    },
    manager: {
      roleKey: "manager",
      roleLabel: "Manager",
      userName: "Thu Hà",
      initials: "TH",
      headerTitle: "Tổng quan Hiệu suất Đội ngũ Tuyển sinh",
      period: "Tháng 12/2026",
      rbacNotice: "Phân quyền RBAC (Manager): Đã mở Báo cáo doanh thu; ẩn Cài đặt hệ thống",
      navLabels: {
        dashboard: "Tổng quan KPI",
        tasks: "Lịch nhắc việc",
        trials: "Học thử & Test"
      },
      kpi: {
        revenueTitle: "Doanh số toàn đội (Tháng)",
        revenueValue: "642.000.000 đ",
        revenueProgress: 92,
        revenueMeta: "91.7% KPI (642 / 700 triệu)",
        leadsTitle: "Lead toàn team hôm nay",
        leadsCount: 34,
        leadsUnit: "Học viên",
        uncalledCount: 9,
        uncalledSuffix: "Lead chưa phân bổ Sales",
        trialsTitle: "Lịch học thử / Test toàn đội",
        trialsCount: 24,
        trialsUnit: "Buổi hẹn",
        trialsMeta: "18 đã xác nhận • 6 chờ nhắc",
        conversionTitle: "Tỷ lệ chốt trung bình đội",
        conversionWon: 45,
        conversionTotal: 168,
        conversionUnit: "Lead tháng 12"
      },
      funnelTitle: "Biểu đồ Phễu Tuyển sinh Toàn đội",
      funnelSubtitle: "Tổng hợp hiệu suất chuyển đổi của 6 tư vấn viên",
      funnelStages: [
        { label: "1. Mới tiếp nhận", count: 74, unit: "Leads", barClass: "bar-blue-1", isWon: false },
        { label: "2. Đã tư vấn lộ trình Webapp", count: 56, unit: "Leads", barClass: "bar-blue-2", isWon: false },
        { label: "3. Đăng ký học thử Demo / Test logic", count: 38, unit: "Leads", barClass: "bar-blue-3", isWon: false },
        { label: "4. Đã báo giá & xét học bổng", count: 29, unit: "Leads", barClass: "bar-blue-4", isWon: false },
        { label: "5. Chốt nhập học", count: 45, unit: "Học viên", barClass: "bar-won", isWon: true }
      ],
      donutTitle: "Nhu cầu Học viên theo Mảng Webapp",
      donutSubtitle: "Cơ cấu đăng ký toàn phòng Tuyển sinh",
      donutScope: "Toàn đội",
      tracks: {
        "Fullstack Webapp": 76,
        "Frontend ReactJS": 58,
        "Backend Laravel/Node": 34
      },
      tableTitle: "Việc cần duyệt & Follow-up Escalation Hôm nay",
      tableSubtitle: "Ưu tiên xử lý Lead giá trị cao & phân bổ team",
      tasks: [
        {
          id: "mgr-1",
          time: "14:45",
          urgent: true,
          isFirstCall: true,
          studentName: "Nguyễn Hữu Phước",
          phone: "0908.771.225",
          background: "Đã biết cơ bản",
          trackInterest: "Fullstack Webapp",
          taskText: "Duyệt suất học bổng 15% & bàn giao Sales Minh Tuấn",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "mgr-2",
          time: "16:30",
          urgent: false,
          isFirstCall: false,
          studentName: "Trịnh Bảo Châu",
          phone: "0918.334.910",
          background: "Trái ngành",
          trackInterest: "Frontend ReactJS",
          taskText: "Kiểm tra lại ghi âm cuộc gọi tư vấn lộ trình React",
          actionLabel: "Cập nhật",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "mgr-3",
          time: "18:00",
          urgent: false,
          isFirstCall: false,
          studentName: "Phan Văn Đạt",
          phone: "0972.812.404",
          background: "Sinh viên IT",
          trackInterest: "Backend Laravel/Node",
          taskText: "Xác nhận lịch khai giảng lớp K34 cùng bộ phận Học vụ",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        }
      ]
    },
    admin: {
      roleKey: "admin",
      roleLabel: "Admin",
      userName: "Quốc Bảo",
      initials: "QB",
      headerTitle: "Tổng quan Vận hành Hệ thống EduCRM",
      period: "Tháng 12/2026",
      rbacNotice: "Phân quyền RBAC (Admin): Toàn quyền Báo cáo tổng & Quản trị hệ thống",
      navLabels: {
        dashboard: "Tổng quan KPI",
        tasks: "Lịch nhắc việc",
        trials: "Học thử & Test"
      },
      kpi: {
        revenueTitle: "Doanh thu toàn hệ thống (Tháng)",
        revenueValue: "1.280.000.000 đ",
        revenueProgress: 95,
        revenueMeta: "94.8% KPI (1.28 / 1.35 tỷ)",
        leadsTitle: "Tổng Lead đồng bộ hôm nay",
        leadsCount: 48,
        leadsUnit: "Học viên",
        uncalledCount: 4,
        uncalledSuffix: "Lead chờ gán chi nhánh",
        trialsTitle: "Phiên học thử & Test đang mở",
        trialsCount: 31,
        trialsUnit: "Buổi hẹn",
        trialsMeta: "3 cơ sở • 100% có Mentor trực",
        conversionTitle: "Tỷ lệ chuyển đổi toàn hệ thống",
        conversionWon: 88,
        conversionTotal: 310,
        conversionUnit: "Lead hoạt động"
      },
      funnelTitle: "Biểu đồ Phễu Tuyển sinh Toàn hệ thống",
      funnelSubtitle: "Dữ liệu hợp nhất 3 cơ sở & kênh tuyển sinh online",
      funnelStages: [
        { label: "1. Mới tiếp nhận", count: 142, unit: "Leads", barClass: "bar-blue-1", isWon: false },
        { label: "2. Đã tư vấn lộ trình Webapp", count: 108, unit: "Leads", barClass: "bar-blue-2", isWon: false },
        { label: "3. Đăng ký học thử Demo / Test logic", count: 76, unit: "Leads", barClass: "bar-blue-3", isWon: false },
        { label: "4. Đã báo giá & xét học bổng", count: 61, unit: "Leads", barClass: "bar-blue-4", isWon: false },
        { label: "5. Chốt nhập học", count: 88, unit: "Học viên", barClass: "bar-won", isWon: true }
      ],
      donutTitle: "Nhu cầu Học viên theo Mảng Webapp",
      donutSubtitle: "Tổng hợp toàn bộ cơ sở đào tạo",
      donutScope: "Hệ thống",
      tracks: {
        "Fullstack Webapp": 146,
        "Frontend ReactJS": 102,
        "Backend Laravel/Node": 62
      },
      tableTitle: "Tác vụ Giám sát & Đồng bộ Hệ thống Hôm nay",
      tableSubtitle: "Theo dõi SLA phản hồi Lead và cấu hình phân quyền",
      tasks: [
        {
          id: "adm-1",
          time: "15:00",
          urgent: true,
          isFirstCall: true,
          studentName: "Lưu Quang Vinh",
          phone: "0901.556.882",
          background: "Trái ngành",
          trackInterest: "Fullstack Webapp",
          taskText: "Kiểm tra Lead từ Landing Page vượt ngưỡng SLA 15 phút",
          actionLabel: "Cập nhật",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "adm-2",
          time: "17:00",
          urgent: false,
          isFirstCall: false,
          studentName: "Đặng Minh Thư",
          phone: "0938.902.117",
          background: "Sinh viên IT",
          trackInterest: "Frontend ReactJS",
          taskText: "Xác thực quyền truy cập lớp học thử tối 19:00 trên LMS",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        }
      ]
    },
    mentor: {
      roleKey: "mentor",
      roleLabel: "Mentor / Học vụ",
      userName: "Hoàng Anh",
      initials: "HA",
      headerTitle: "Tổng quan Lớp học thử & Chấm Test",
      period: "Tháng 12/2026",
      rbacNotice: "Phân quyền RBAC (Mentor / Học vụ): Chế độ Học thử, Chấm bài Test & Lớp học",
      navLabels: {
        dashboard: "Tổng quan Đào tạo",
        tasks: "Lịch chấm Test & Demo",
        trials: "Học thử & Test"
      },
      kpi: {
        revenueTitle: "Bài Test logic chờ chấm",
        revenueValue: "14 Bài",
        revenueProgress: 78,
        revenueMeta: "78% bài tuần này đã phản hồi đúng hạn",
        leadsTitle: "Lớp học thử Demo tối nay",
        leadsCount: 3,
        leadsUnit: "Lớp học",
        uncalledCount: 2,
        uncalledSuffix: "Lớp cần chốt link & tài liệu",
        trialsTitle: "Đánh giá năng lực tuần này",
        trialsCount: 19,
        trialsUnit: "Học viên",
        trialsMeta: "15 đạt đầu vào • 4 cần lớp bổ trợ",
        conversionTitle: "Tỷ lệ chuyển lớp chính thức",
        conversionWon: 13,
        conversionTotal: 19,
        conversionUnit: "Học viên học thử"
      },
      funnelTitle: "Tiến độ Học viên Học thử & Kiểm tra đầu vào",
      funnelSubtitle: "Theo dõi từ buổi Demo đến quyết định xếp lớp chính thức",
      funnelStages: [
        { label: "1. Đăng ký học thử Demo", count: 24, unit: "Học viên", barClass: "bar-blue-1", isWon: false },
        { label: "2. Đã tham gia buổi học Demo", count: 21, unit: "Học viên", barClass: "bar-blue-2", isWon: false },
        { label: "3. Đã nộp bài Test tư duy lập trình", count: 19, unit: "Bài Test", barClass: "bar-blue-3", isWon: false },
        { label: "4. Đã phỏng vấn 1-1 với Mentor", count: 15, unit: "Học viên", barClass: "bar-blue-4", isWon: false },
        { label: "5. Đủ điều kiện nhập học chính thức", count: 13, unit: "Học viên", barClass: "bar-won", isWon: true }
      ],
      donutTitle: "Phân bổ Lộ trình Đề xuất sau Test",
      donutSubtitle: "Kết quả đánh giá đầu vào học viên Webapp",
      donutScope: "Học thử",
      tracks: {
        "Fullstack Webapp": 24,
        "Frontend ReactJS": 18,
        "Backend Laravel/Node": 10
      },
      tableTitle: "Lịch chấm bài Test & Đứng lớp Demo Hôm nay",
      tableSubtitle: "Đồng bộ từ Lịch chấm Test & Demo",
      tasks: [
        {
          id: "mtr-1",
          time: "15:30",
          urgent: true,
          isFirstCall: true,
          studentName: "Võ Minh Khang",
          phone: "0977.654.321",
          background: "Sinh viên IT",
          trackInterest: "Fullstack Webapp",
          taskText: "Chấm bài Test thuật toán & ghi nhận nhận xét xếp lớp",
          actionLabel: "Cập nhật",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "mtr-2",
          time: "19:00",
          urgent: false,
          isFirstCall: false,
          studentName: "Phạm Thị Mai",
          phone: "0912.456.789",
          background: "Sinh viên IT",
          trackInterest: "Frontend ReactJS",
          taskText: "Đứng lớp học thử Demo ReactJS & điểm danh đầu giờ",
          actionLabel: "Xác nhận",
          status: "pending",
          note: "",
          isNew: false
        },
        {
          id: "mtr-3",
          time: "20:30",
          urgent: false,
          isFirstCall: false,
          studentName: "Nguyễn Trọng Tín",
          phone: "0944.119.208",
          background: "Đã biết cơ bản",
          trackInterest: "Backend Laravel/Node",
          taskText: "Phỏng vấn đánh giá kiến thức SQL/API cho lớp nâng cao",
          actionLabel: "Cập nhật",
          status: "pending",
          note: "",
          isNew: false
        }
      ]
    }
  };

  function cloneRoleState(roleKey) {
    const cfg = ROLE_CONFIGS[roleKey];
    return JSON.parse(JSON.stringify(cfg));
  }

  /**
   * Application State — keeps independent modified state per role
   * while defaulting cleanly to "sales" on initial load.
   */
  const appState = {
    currentRole: "sales",
    activeNavId: "dashboard",
    filterStatus: "all",
    searchQuery: "",
    activeTaskId: null,
    roleStates: {
      sales: cloneRoleState("sales"),
      manager: cloneRoleState("manager"),
      admin: cloneRoleState("admin"),
      mentor: cloneRoleState("mentor")
    }
  };

  // DOM References
  const el = {
    sidebar: document.getElementById("app-sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    closeSidebarBtn: document.getElementById("close-sidebar-btn"),
    navList: document.getElementById("sidebar-nav-list"),
    tasksBadge: document.getElementById("sidebar-tasks-badge"),
    rbacStatusText: document.getElementById("rbac-status-text"),
    headerTitle: document.getElementById("header-page-title"),
    headerPeriod: document.getElementById("header-period"),
    searchInput: document.getElementById("header-search-input"),
    roleSelect: document.getElementById("rbac-role-select"),
    userAvatar: document.getElementById("user-avatar-initials"),
    userIdentityText: document.getElementById("user-identity-text"),
    kpiGrid: document.getElementById("kpi-grid"),
    funnelTitle: document.getElementById("funnel-chart-title"),
    funnelSubtitle: document.getElementById("funnel-chart-subtitle"),
    funnelList: document.getElementById("funnel-chart-list"),
    donutTitle: document.getElementById("donut-chart-title"),
    donutSubtitle: document.getElementById("donut-chart-subtitle"),
    donutGraphic: document.getElementById("donut-chart-graphic"),
    donutTotal: document.getElementById("donut-total-count"),
    donutScope: document.getElementById("donut-scope-label"),
    donutLegend: document.getElementById("donut-legend-list"),
    tableTitle: document.getElementById("table-section-title"),
    tableSubtitle: document.getElementById("table-section-subtitle"),
    filterTabs: document.getElementById("task-filter-tabs"),
    tbody: document.getElementById("followup-tbody"),
    emptyState: document.getElementById("table-empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    openAddLeadBtn: document.getElementById("open-add-lead-btn"),
    addLeadModal: document.getElementById("add-lead-modal"),
    closeAddLeadBtn: document.getElementById("close-add-lead-btn"),
    cancelAddLeadBtn: document.getElementById("cancel-add-lead-btn"),
    addLeadForm: document.getElementById("add-lead-form"),
    leadNameInput: document.getElementById("lead-name"),
    leadPhoneInput: document.getElementById("lead-phone"),
    leadBackgroundInput: document.getElementById("lead-background"),
    leadTrackInput: document.getElementById("lead-track"),
    leadTimeInput: document.getElementById("lead-time"),
    leadPriorityInput: document.getElementById("lead-priority"),
    leadTaskNoteInput: document.getElementById("lead-task-note"),
    errorLeadName: document.getElementById("error-lead-name"),
    errorLeadPhone: document.getElementById("error-lead-phone"),
    errorLeadTime: document.getElementById("error-lead-time"),
    rowActionModal: document.getElementById("row-action-modal"),
    closeActionModalBtn: document.getElementById("close-action-modal-btn"),
    cancelActionModalBtn: document.getElementById("cancel-action-modal-btn"),
    rowActionForm: document.getElementById("row-action-form"),
    rowActionTitle: document.getElementById("row-action-title"),
    rowActionStudent: document.getElementById("row-action-student"),
    rowActionPreview: document.getElementById("row-action-task-preview"),
    actionNoteInput: document.getElementById("action-result-note"),
    toastContainer: document.getElementById("toast-container")
  };

  function getActiveRoleData() {
    return appState.roleStates[appState.currentRole];
  }

  function formatTwoDigits(value) {
    return String(value).padStart(2, "0");
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }

  function normalizeText(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  /* =========================================================
     Toast Notification System
     ========================================================= */
  function showToast(title, message, variant = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${variant}`;

    const iconSvg =
      variant === "success"
        ? '<svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
        : '<svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';

    toast.innerHTML = `
      ${iconSvg}
      <div class="toast-body">
        <div class="toast-title">${escapeHtml(title)}</div>
        ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ""}
      </div>
    `;

    el.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 160ms ease-out, transform 160ms ease-out";
      window.setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 180);
    }, 3600);
  }

  /* =========================================================
     Render Functions
     ========================================================= */
  function renderSidebarAndHeader() {
    const data = getActiveRoleData();
    const pendingCount = data.tasks.filter((item) => item.status !== "done").length;

    const navItems = el.navList.querySelectorAll(".nav-item");
    let activeItemStillVisible = false;

    navItems.forEach((item) => {
      const allowedRoles = (item.dataset.roles || "").split(",");
      const isAllowed = allowedRoles.includes(data.roleKey);
      item.hidden = !isAllowed;

      const navId = item.dataset.navId;
      const link = item.querySelector(".nav-link");
      const labelEl = item.querySelector(".nav-label");

      if (labelEl && data.navLabels[navId]) {
        labelEl.textContent = data.navLabels[navId];
      }

      if (isAllowed && navId === appState.activeNavId) {
        activeItemStillVisible = true;
      }

      if (link) {
        const isCurrent = isAllowed && navId === appState.activeNavId;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    if (!activeItemStillVisible) {
      appState.activeNavId = "dashboard";
      const dashLink = el.navList.querySelector('[data-nav-id="dashboard"] .nav-link');
      if (dashLink) {
        dashLink.classList.add("is-active");
        dashLink.setAttribute("aria-current", "page");
      }
    }

    el.tasksBadge.textContent = String(pendingCount);
    el.tasksBadge.classList.toggle("is-zero", pendingCount === 0);
    el.rbacStatusText.textContent = data.rbacNotice;

    el.headerTitle.textContent = data.headerTitle;
    el.headerPeriod.textContent = data.period;
    el.userAvatar.textContent = data.initials;
    el.userIdentityText.textContent = `${data.userName} [${data.roleLabel}]`;
  }

  function renderKpis() {
    const { kpi } = getActiveRoleData();
    const conversionPct =
      kpi.conversionTotal > 0
        ? ((kpi.conversionWon / kpi.conversionTotal) * 100).toFixed(1)
        : "0.0";

    const uncalledTagHtml =
      kpi.uncalledCount > 0
        ? `<span class="status-tag tag-orange tabular-nums">${kpi.uncalledCount} ${escapeHtml(kpi.uncalledSuffix)}</span>`
        : `<span class="status-tag tag-green tabular-nums">Đã xử lý 100% đầu việc ưu tiên</span>`;

    el.kpiGrid.innerHTML = `
      <article class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-label">${escapeHtml(kpi.revenueTitle)}</span>
          <span class="kpi-icon-wrap kpi-icon-emerald" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </span>
        </div>
        <div class="kpi-value tabular-nums">${escapeHtml(kpi.revenueValue)}</div>
        <div class="kpi-progress-wrap">
          <div class="kpi-progress-track" role="progressbar" aria-valuenow="${kpi.revenueProgress}" aria-valuemin="0" aria-valuemax="100">
            <div class="kpi-progress-fill" style="width: ${kpi.revenueProgress}%;"></div>
          </div>
          <span class="kpi-meta tabular-nums">${escapeHtml(kpi.revenueMeta)}</span>
        </div>
      </article>

      <article class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-label">${escapeHtml(kpi.leadsTitle)}</span>
          <span class="kpi-icon-wrap kpi-icon-amber" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <line x1="19" y1="8" x2="19" y2="14"></line>
              <line x1="22" y1="11" x2="16" y2="11"></line>
            </svg>
          </span>
        </div>
        <div class="kpi-value tabular-nums">${formatTwoDigits(kpi.leadsCount)} ${escapeHtml(kpi.leadsUnit)}</div>
        <div class="kpi-footer">${uncalledTagHtml}</div>
      </article>

      <article class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-label">${escapeHtml(kpi.trialsTitle)}</span>
          <span class="kpi-icon-wrap kpi-icon-blue" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </span>
        </div>
        <div class="kpi-value tabular-nums">${formatTwoDigits(kpi.trialsCount)} ${escapeHtml(kpi.trialsUnit)}</div>
        <div class="kpi-footer">
          <span class="status-tag tag-blue tabular-nums">${escapeHtml(kpi.trialsMeta)}</span>
        </div>
      </article>

      <article class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-label">${escapeHtml(kpi.conversionTitle)}</span>
          <span class="kpi-icon-wrap kpi-icon-slate" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
          </span>
        </div>
        <div class="kpi-value tabular-nums">${conversionPct}%</div>
        <div class="kpi-footer">
          <span class="kpi-subtitle tabular-nums">${kpi.conversionWon} nhập học / ${kpi.conversionTotal} ${escapeHtml(kpi.conversionUnit)}</span>
        </div>
      </article>
    `;
  }

  function renderFunnel() {
    const data = getActiveRoleData();
    el.funnelTitle.textContent = data.funnelTitle;
    el.funnelSubtitle.textContent = data.funnelSubtitle;

    const maxCount = Math.max(...data.funnelStages.map((s) => s.count), 1);

    el.funnelList.innerHTML = data.funnelStages
      .map((stage) => {
        const widthPct = Math.max(8, Math.round((stage.count / maxCount) * 100));
        const countClass = stage.isWon
          ? "funnel-count funnel-count-won tabular-nums"
          : "funnel-count tabular-nums";

        return `
          <div class="funnel-row">
            <div class="funnel-meta">
              <span class="funnel-stage">${escapeHtml(stage.label)}</span>
              <span class="${countClass}">${formatTwoDigits(stage.count)} ${escapeHtml(stage.unit)}</span>
            </div>
            <div class="funnel-track">
              <div class="funnel-bar ${stage.barClass}" style="width: ${widthPct}%;"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderDonut() {
    const data = getActiveRoleData();
    el.donutTitle.textContent = data.donutTitle;
    el.donutSubtitle.textContent = data.donutSubtitle;

    const fullstack = data.tracks["Fullstack Webapp"] || 0;
    const frontend = data.tracks["Frontend ReactJS"] || 0;
    const backend = data.tracks["Backend Laravel/Node"] || 0;
    const total = fullstack + frontend + backend;

    const pctFullstack = total ? Math.round((fullstack / total) * 100) : 0;
    const pctFrontend = total ? Math.round((frontend / total) * 100) : 0;
    const pctBackend = total ? Math.max(0, 100 - pctFullstack - pctFrontend) : 0;

    const deg1 = total ? (fullstack / total) * 360 : 120;
    const deg2 = total ? ((fullstack + frontend) / total) * 360 : 240;

    el.donutGraphic.style.setProperty("--deg-1", `${deg1.toFixed(1)}deg`);
    el.donutGraphic.style.setProperty("--deg-2", `${deg2.toFixed(1)}deg`);

    const unitLabel = data.roleKey === "mentor" ? "Học viên" : "Leads";
    el.donutTotal.textContent = `${total} ${unitLabel}`;
    el.donutScope.textContent = data.donutScope;

    const legendEntries = [
      { label: "Fullstack Webapp", dotClass: "dot-fullstack", pct: pctFullstack, count: fullstack },
      { label: "Frontend ReactJS", dotClass: "dot-frontend", pct: pctFrontend, count: frontend },
      { label: "Backend Laravel/Node", dotClass: "dot-backend", pct: pctBackend, count: backend }
    ];

    el.donutLegend.innerHTML = legendEntries
      .map(
        (entry) => `
          <li class="legend-item">
            <span class="legend-dot ${entry.dotClass}" aria-hidden="true"></span>
            <span class="legend-label">${escapeHtml(entry.label)}</span>
            <span class="legend-value tabular-nums">${entry.pct}% (${entry.count})</span>
          </li>
        `
      )
      .join("");
  }

  function updateFilterCounts() {
    const tasks = getActiveRoleData().tasks;
    const counts = {
      all: tasks.length,
      urgent: tasks.filter((t) => t.urgent && t.status !== "done").length,
      pending: tasks.filter((t) => t.status !== "done").length,
      done: tasks.filter((t) => t.status === "done").length
    };

    Object.entries(counts).forEach(([key, count]) => {
      const badge = el.filterTabs.querySelector(`[data-count="${key}"]`);
      if (badge) {
        badge.textContent = String(count);
      }
    });
  }

  function getFilteredTasks() {
    const tasks = getActiveRoleData().tasks;
    const query = normalizeText(appState.searchQuery.trim());

    return tasks.filter((task) => {
      const matchesTab =
        appState.filterStatus === "all" ||
        (appState.filterStatus === "urgent" && task.urgent && task.status !== "done") ||
        (appState.filterStatus === "pending" && task.status !== "done") ||
        (appState.filterStatus === "done" && task.status === "done");

      if (!matchesTab) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeText(
        `${task.studentName} ${task.phone} ${task.background} ${task.trackInterest} ${task.taskText}`
      );
      const rawPhoneDigits = task.phone.replace(/\D/g, "");
      const queryDigits = appState.searchQuery.replace(/\D/g, "");

      return haystack.includes(query) || (queryDigits.length > 0 && rawPhoneDigits.includes(queryDigits));
    });
  }

  function renderTasksTable() {
    const data = getActiveRoleData();
    el.tableTitle.textContent = data.tableTitle;
    el.tableSubtitle.textContent = data.tableSubtitle;

    updateFilterCounts();

    const filtered = getFilteredTasks();
    if (filtered.length === 0) {
      el.tbody.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;

    el.tbody.innerHTML = filtered
      .map((task) => {
        const isDone = task.status === "done";
        const urgentTag =
          task.urgent && !isDone ? '<span class="badge-urgent">Gấp</span>' : "";
        const newTag =
          task.isNew && !isDone ? '<span class="badge-new">Mới</span>' : "";

        const actionCell = isDone
          ? `<span class="badge-done">
               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <polyline points="20 6 9 17 4 12"></polyline>
               </svg>
               Đã hoàn thành
             </span>`
          : `<button type="button" class="btn btn-row-action ${task.urgent ? "is-urgent" : ""}" data-action-id="${escapeHtml(task.id)}">
               ${escapeHtml(task.actionLabel)}
             </button>`;

        const noteHtml = task.note
          ? `<div class="task-note-saved">Ghi chú: ${escapeHtml(task.note)}</div>`
          : "";

        return `
          <tr class="${isDone ? "is-done" : ""}">
            <td data-label="Giờ hẹn">
              <div class="time-cell">
                <span class="time-value tabular-nums">${escapeHtml(task.time)}</span>
                ${urgentTag}
                ${newTag}
              </div>
            </td>
            <td data-label="Học viên">
              <div class="student-info">
                <span class="student-name">${escapeHtml(task.studentName)}</span>
                <span class="student-phone tabular-nums">${escapeHtml(task.phone)}</span>
              </div>
            </td>
            <td data-label="Lộ trình">
              <span class="track-pill">${escapeHtml(task.background)} &bull; ${escapeHtml(task.trackInterest)}</span>
            </td>
            <td data-label="Công việc">
              <div class="task-text">${escapeHtml(task.taskText)}</div>
              ${noteHtml}
            </td>
            <td data-label="Thao tác" class="cell-actions">${actionCell}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderSidebarAndHeader();
    renderKpis();
    renderFunnel();
    renderDonut();
    renderTasksTable();
  }

  /* =========================================================
     Modal Helpers
     ========================================================= */
  let lastFocusedElement = null;

  function openModal(modalEl, focusTarget) {
    lastFocusedElement = document.activeElement;
    modalEl.hidden = false;
    if (focusTarget) {
      window.requestAnimationFrame(() => focusTarget.focus());
    }
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  function clearLeadFormErrors() {
    el.errorLeadName.textContent = "";
    el.errorLeadPhone.textContent = "";
    el.errorLeadTime.textContent = "";
    el.leadNameInput.classList.remove("is-invalid");
    el.leadPhoneInput.classList.remove("is-invalid");
    el.leadTimeInput.classList.remove("is-invalid");
  }

  function formatPhoneDisplay(rawPhone) {
    const digits = rawPhone.replace(/\D/g, "");
    if (digits.length === 10) {
      return `${digits.slice(0, 4)}.${digits.slice(4, 7)}.${digits.slice(7)}`;
    }
    return rawPhone.trim();
  }

  /* =========================================================
     Mobile Sidebar Drawer Helpers
     ========================================================= */
  function openSidebarDrawer() {
    el.sidebar.classList.add("is-open");
    el.sidebarBackdrop.hidden = false;
    el.mobileMenuBtn.setAttribute("aria-expanded", "true");
    el.closeSidebarBtn.focus();
  }

  function closeSidebarDrawer() {
    if (!el.sidebar.classList.contains("is-open")) {
      return;
    }
    el.sidebar.classList.remove("is-open");
    el.sidebarBackdrop.hidden = true;
    el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    el.mobileMenuBtn.focus();
  }

  el.mobileMenuBtn.addEventListener("click", openSidebarDrawer);
  el.closeSidebarBtn.addEventListener("click", closeSidebarDrawer);
  el.sidebarBackdrop.addEventListener("click", closeSidebarDrawer);

  /* =========================================================
     Event Handlers
     ========================================================= */
  // 1. RBAC Role Switcher
  el.roleSelect.addEventListener("change", (event) => {
    const nextRole = event.target.value;
    if (!ROLE_CONFIGS[nextRole]) {
      return;
    }
    appState.currentRole = nextRole;
    appState.filterStatus = "all";
    syncFilterTabUi("all");
    renderAll();

    const roleData = getActiveRoleData();
    showToast(
      `Đã chuyển sang vai trò ${roleData.roleLabel}`,
      roleData.rbacNotice,
      "info"
    );
  });

  // 2. Sidebar Navigation Click
  el.navList.addEventListener("click", (event) => {
    const link = event.target.closest(".nav-link");
    if (!link) {
      return;
    }
    event.preventDefault();
    const item = link.closest(".nav-item");
    if (!item || item.hidden) {
      return;
    }

    const navId = item.dataset.navId;
    appState.activeNavId = navId;
    renderSidebarAndHeader();
    closeSidebarDrawer();

    if (navId === "tasks") {
      document.querySelector(".table-card").scrollIntoView({ behavior: "smooth", block: "start" });
      showToast("Đã đồng bộ Lịch nhắc việc", "Hiển thị danh sách đầu việc ưu tiên hôm nay.", "info");
    } else if (navId !== "dashboard") {
      const label = item.querySelector(".nav-label").textContent;
      showToast(
        `Đang xem mẫu trang /dashboard`,
        `Mục "${label}" đã được kích hoạt phân quyền trên giao diện.`,
        "info"
      );
    }
  });

  // 3. Real-time Header Search
  el.searchInput.addEventListener("input", (event) => {
    appState.searchQuery = event.target.value;
    renderTasksTable();
  });

  // 4. Filter Tabs
  function syncFilterTabUi(selectedFilter) {
    const tabs = el.filterTabs.querySelectorAll(".filter-tab");
    tabs.forEach((tab) => {
      const isSelected = tab.dataset.filter === selectedFilter;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
  }

  el.filterTabs.addEventListener("click", (event) => {
    const tab = event.target.closest(".filter-tab");
    if (!tab) {
      return;
    }
    const nextFilter = tab.dataset.filter;
    appState.filterStatus = nextFilter;
    syncFilterTabUi(nextFilter);
    renderTasksTable();
  });

  el.resetFiltersBtn.addEventListener("click", () => {
    appState.searchQuery = "";
    appState.filterStatus = "all";
    el.searchInput.value = "";
    syncFilterTabUi("all");
    renderTasksTable();
  });

  // 5. Modal: + Thêm Lead mới
  el.openAddLeadBtn.addEventListener("click", () => {
    clearLeadFormErrors();
    el.addLeadForm.reset();
    el.leadTimeInput.value = "15:00";
    el.leadTaskNoteInput.value = "Gọi tư vấn lần 1 & gửi lộ trình học Webapp";
    openModal(el.addLeadModal, el.leadNameInput);
  });

  [el.closeAddLeadBtn, el.cancelAddLeadBtn].forEach((btn) => {
    btn.addEventListener("click", () => closeModal(el.addLeadModal));
  });

  el.addLeadModal.addEventListener("click", (event) => {
    if (event.target === el.addLeadModal) {
      closeModal(el.addLeadModal);
    }
  });

  el.addLeadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearLeadFormErrors();

    const fullName = el.leadNameInput.value.trim();
    const rawPhone = el.leadPhoneInput.value.trim();
    const phoneDigits = rawPhone.replace(/\D/g, "");
    const background = el.leadBackgroundInput.value;
    const track = el.leadTrackInput.value;
    const appointmentTime = el.leadTimeInput.value;
    const isUrgent = el.leadPriorityInput.value === "urgent";
    const taskNote =
      el.leadTaskNoteInput.value.trim() || "Gọi tư vấn lần 1 & gửi lộ trình học";

    let hasError = false;
    if (fullName.length < 2) {
      el.errorLeadName.textContent = "Vui lòng nhập họ tên học viên.";
      el.leadNameInput.classList.add("is-invalid");
      hasError = true;
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      el.errorLeadPhone.textContent = "Số điện thoại cần từ 9 đến 11 chữ số.";
      el.leadPhoneInput.classList.add("is-invalid");
      hasError = true;
    }
    if (!appointmentTime) {
      el.errorLeadTime.textContent = "Vui lòng chọn giờ hẹn.";
      el.leadTimeInput.classList.add("is-invalid");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    const formattedPhone = formatPhoneDisplay(rawPhone);
    const data = getActiveRoleData();

    const newTask = {
      id: `lead-${Date.now()}`,
      time: appointmentTime,
      urgent: isUrgent,
      isFirstCall: true,
      studentName: fullName,
      phone: formattedPhone,
      background,
      trackInterest: track,
      taskText: taskNote,
      actionLabel: "Gọi ngay",
      status: "pending",
      note: "",
      isNew: true
    };

    // Prepend to top of Follow-up table & sync KPI + Charts + Sidebar badge
    data.tasks.unshift(newTask);
    data.kpi.leadsCount += 1;
    data.kpi.uncalledCount += 1;
    data.kpi.conversionTotal += 1;
    if (data.funnelStages.length > 0) {
      data.funnelStages[0].count += 1;
    }
    if (Object.prototype.hasOwnProperty.call(data.tracks, track)) {
      data.tracks[track] += 1;
    }

    // Ensure the new item is visible immediately even if filter was on "done"
    if (appState.filterStatus === "done") {
      appState.filterStatus = "all";
      syncFilterTabUi("all");
    }

    closeModal(el.addLeadModal);
    renderAll();

    showToast(
      "Đã thêm Lead mới thành công",
      `${fullName} (${formattedPhone}) đã được đưa lên đầu lịch Follow-up lúc ${appointmentTime}.`,
      "success"
    );
  });

  // 6. Row Action Handling (Gọi ngay / Xác nhận / Cập nhật)
  el.tbody.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action-id]");
    if (!actionBtn) {
      return;
    }
    const taskId = actionBtn.dataset.actionId;
    const data = getActiveRoleData();
    const task = data.tasks.find((item) => item.id === taskId);
    if (!task || task.status === "done") {
      return;
    }

    appState.activeTaskId = taskId;
    el.rowActionTitle.textContent = `${task.actionLabel} — Hoàn thành công việc`;
    el.rowActionStudent.textContent = `${task.studentName} (${task.phone}) • Hẹn lúc ${task.time}`;
    el.rowActionPreview.textContent = task.taskText;
    el.actionNoteInput.value = "";
    openModal(el.rowActionModal, el.actionNoteInput);
  });

  [el.closeActionModalBtn, el.cancelActionModalBtn].forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.activeTaskId = null;
      closeModal(el.rowActionModal);
    });
  });

  el.rowActionModal.addEventListener("click", (event) => {
    if (event.target === el.rowActionModal) {
      appState.activeTaskId = null;
      closeModal(el.rowActionModal);
    }
  });

  el.rowActionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = getActiveRoleData();
    const task = data.tasks.find((item) => item.id === appState.activeTaskId);
    if (!task) {
      closeModal(el.rowActionModal);
      return;
    }

    task.status = "done";
    task.note = el.actionNoteInput.value.trim();

    if (task.isFirstCall && data.kpi.uncalledCount > 0) {
      data.kpi.uncalledCount -= 1;
    }

    appState.activeTaskId = null;
    closeModal(el.rowActionModal);
    renderAll();

    showToast(
      "Đã cập nhật trạng thái công việc",
      `Lịch hẹn với ${task.studentName} đã chuyển sang Đã hoàn thành.`,
      "success"
    );
  });

  // 7. Global Escape Key to Close Active Modal
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    if (!el.addLeadModal.hidden) {
      closeModal(el.addLeadModal);
    } else if (!el.rowActionModal.hidden) {
      appState.activeTaskId = null;
      closeModal(el.rowActionModal);
    } else if (el.sidebar.classList.contains("is-open")) {
      closeSidebarDrawer();
    }
  });

  // Initial Boot (Defaults to Sales)
  el.roleSelect.value = "sales";
  renderAll();
})();
