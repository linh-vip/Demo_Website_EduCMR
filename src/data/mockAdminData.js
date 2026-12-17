export const ADMIN_ROLE_META = {
  admin: {
    key: "admin",
    label: "Quản trị viên",
    shortLabel: "Admin",
    badgeClass: "border-pink-200 bg-pink-50 text-[#EC4899]",
  },
  manager: {
    key: "manager",
    label: "Trưởng phòng Tuyển sinh",
    shortLabel: "Trưởng phòng",
    badgeClass: "border-blue-200 bg-blue-50 text-[#2563EB]",
  },
  sales: {
    key: "sales",
    label: "Tư vấn viên",
    shortLabel: "Tư vấn viên",
    badgeClass: "border-cyan-200 bg-cyan-50 text-[#0891B2]",
  },
  mentor: {
    key: "mentor",
    label: "Giảng viên",
    shortLabel: "Giảng viên",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
};

export const ADMIN_ROLE_OPTIONS = [
  { value: "admin", label: "Quản trị viên" },
  { value: "manager", label: "Trưởng phòng Tuyển sinh" },
  { value: "sales", label: "Tư vấn viên" },
  { value: "mentor", label: "Giảng viên" },
];

export const MATRIX_ROLE_COLUMNS = [
  { key: "sales", label: "Tư vấn viên" },
  { key: "manager", label: "Trưởng phòng" },
  { key: "mentor", label: "Giảng viên" },
  { key: "admin", label: "Quản trị viên" },
];

export const CAMPUS_OPTIONS = [
  "Điều hành toàn hệ thống",
  "Cơ sở Quận 1 - TP.HCM",
  "Cơ sở Quận 3 - TP.HCM",
  "Cơ sở Cầu Giấy - Hà Nội",
  "Cơ sở Hải Châu - Đà Nẵng",
];

export const AUDIT_MODULE_OPTIONS = [
  "Tài khoản",
  "Phân quyền",
  "Chính sách",
  "Học viên tiềm năng",
  "Phễu tuyển sinh",
  "Học phí",
  "Khóa học",
];

export const AUDIT_SEVERITY_META = {
  info: {
    key: "info",
    label: "Thông tin",
    badgeClass: "border-blue-200 bg-blue-50 text-[#2563EB]",
  },
  important: {
    key: "important",
    label: "Quan trọng",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-700",
  },
  warning: {
    key: "warning",
    label: "Cảnh báo",
    badgeClass: "border-pink-200 bg-pink-50 text-[#EC4899]",
  },
};

export const NOTIFICATION_OPTIONS_BY_ROLE = {
  sales: [
    {
      key: "overdueFollowUp",
      title: "Nhắc lịch gọi quá hạn",
      description: "Cảnh báo ngay khi có lịch hẹn tư vấn hoặc chăm sóc học viên vượt quá giờ hẹn.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "newLeadAssigned",
      title: "Học viên mới được phân bổ",
      description: "Thông báo tức thì khi Trưởng phòng hoặc hệ thống giao hồ sơ học viên tiềm năng mới.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "scholarshipResponse",
      title: "Phản hồi duyệt học bổng",
      description: "Cập nhật kết quả phê duyệt các đề xuất học bổng vượt trần từ cấp quản lý.",
      defaultInApp: true,
      defaultEmail: false,
    },
  ],
  manager: [
    {
      key: "scholarshipApprovalRequest",
      title: "Yêu cầu duyệt học bổng vượt khung",
      description: "Thông báo khi Tư vấn viên gửi đề xuất mức ưu đãi vượt trần cho phép.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "slaStaffWarning",
      title: "Cảnh báo nhân viên trễ lịch chăm sóc",
      description: "Cảnh báo các hồ sơ quá ngưỡng SLA mà tư vấn viên chưa cập nhật tương tác.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "weeklyPerformanceReport",
      title: "Báo cáo tổng hợp hiệu suất tuần",
      description: "Nhận bản tóm tắt doanh thu, tỷ lệ chuyển đổi và bảng xếp hạng đội ngũ định kỳ.",
      defaultInApp: true,
      defaultEmail: true,
    },
  ],
  mentor: [
    {
      key: "newAssessmentScheduled",
      title: "Học viên mới đặt lịch kiểm tra đầu vào",
      description: "Thông báo khi có lịch học thử trải nghiệm hoặc bài kiểm tra tư duy cần chấm điểm.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "classOpeningReminder",
      title: "Lịch khai giảng lớp phụ trách",
      description: "Nhắc lịch trước ngày khai giảng và cập nhật sĩ số các lớp được phân công giảng dạy.",
      defaultInApp: true,
      defaultEmail: false,
    },
  ],
  admin: [
    {
      key: "leadDeletionAlert",
      title: "Cảnh báo xóa hồ sơ",
      description: "Ghi nhận tức thì khi có thao tác xóa vĩnh viễn hồ sơ học viên tiềm năng.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "permissionMatrixChange",
      title: "Thay đổi ma trận phân quyền",
      description: "Thông báo bảo mật mỗi khi cấu hình phân quyền các vai trò được cập nhật hoặc khôi phục.",
      defaultInApp: true,
      defaultEmail: true,
    },
    {
      key: "installment2PaidAlert",
      title: "Xác nhận thu học phí đợt 2",
      description: "Theo dõi các giao dịch hoàn tất học phí 100% và biến động doanh thu thực thu.",
      defaultInApp: true,
      defaultEmail: false,
    },
  ],
};

export function createDefaultNotificationPrefs(roleKey) {
  const items = NOTIFICATION_OPTIONS_BY_ROLE[roleKey] || [];
  return Object.fromEntries(
    items.map((item) => [
      item.key,
      { inApp: item.defaultInApp, email: item.defaultEmail },
    ])
  );
}

export const INITIAL_ADMIN_USERS = [
  {
    id: "usr-admin-1",
    staffCode: "NV-ADM-001",
    fullName: "Quốc Bảo",
    email: "bao.nguyen@educrm.vn",
    phone: "0901.100.200",
    roleKey: "admin",
    campus: "Điều hành toàn hệ thống",
    team: "Ban Giám đốc & Vận hành",
    monthlyKpiTarget: 0,
    kpiType: "system",
    status: "active",
    lastLoginAt: "16/12/2026 08:15",
    isCurrentAdmin: true,
    avatarUrl: "",
    bio: "Điều hành vận hành hệ thống EduCRM, kiểm soát phân quyền dữ liệu và chính sách tuyển sinh toàn chuỗi cơ sở.",
    zaloSignature: "",
    twoFactorEnabled: true,
    activeSessions: [
      {
        id: "ses-adm-1",
        deviceName: "Chrome 131 trên Windows 11",
        location: "TP. Hồ Chí Minh • IP 113.161.72.18",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
      {
        id: "ses-adm-2",
        deviceName: "Safari trên macOS Sequoia",
        location: "TP. Hồ Chí Minh • IP 115.79.44.102",
        lastActive: "15/12/2026 21:10",
        isCurrent: false,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("admin"),
  },
  {
    id: "usr-manager-1",
    crmAssigneeId: "manager-ha",
    staffCode: "NV-MGR-002",
    fullName: "Thu Hà",
    email: "ha.tran@educrm.vn",
    phone: "0908.221.305",
    roleKey: "manager",
    campus: "Cơ sở Quận 1 - TP.HCM",
    team: "Phòng Tuyển sinh Miền Nam",
    monthlyKpiTarget: 700000000,
    kpiType: "revenue",
    status: "active",
    lastLoginAt: "16/12/2026 08:30",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Phụ trách điều phối đội ngũ tư vấn tuyển sinh các lộ trình Webapp, phê duyệt học bổng và tối ưu tỷ lệ chuyển đổi.",
    zaloSignature: "Thu Hà — Trưởng phòng Tuyển sinh EduCRM | Hỗ trợ xét duyệt học bổng & lộ trình học Webapp.",
    twoFactorEnabled: true,
    activeSessions: [
      {
        id: "ses-mgr-1",
        deviceName: "Chrome 131 trên Windows 11",
        location: "TP. Hồ Chí Minh • IP 113.161.72.45",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
      {
        id: "ses-mgr-2",
        deviceName: "Edge trên Windows 11",
        location: "Quận 3, TP.HCM • IP 171.244.19.88",
        lastActive: "15/12/2026 19:40",
        isCurrent: false,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("manager"),
  },
  {
    id: "usr-sales-1",
    crmAssigneeId: "sales-tuan",
    staffCode: "NV-SLS-003",
    fullName: "Minh Tuấn",
    email: "tuan.le@educrm.vn",
    phone: "0909.312.401",
    roleKey: "sales",
    campus: "Cơ sở Quận 1 - TP.HCM",
    team: "Nhóm Tư vấn Webapp A",
    monthlyKpiTarget: 150000000,
    kpiType: "revenue",
    status: "active",
    lastLoginAt: "16/12/2026 08:42",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Tư vấn viên chuyên sâu lộ trình Fullstack Webapp và Frontend ReactJS cho sinh viên CNTT & người chuyển ngành.",
    zaloSignature: "Minh Tuấn — Chuyên viên Tư vấn Lộ trình Lập trình Webapp | EduCRM (Hotline: 1900 6868).",
    twoFactorEnabled: false,
    activeSessions: [
      {
        id: "ses-sls-1",
        deviceName: "Chrome 131 trên Windows 11",
        location: "TP. Hồ Chí Minh • IP 113.161.72.60",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
      {
        id: "ses-sls-2",
        deviceName: "Chrome Mobile trên Android",
        location: "TP. Hồ Chí Minh • IP 42.118.90.14",
        lastActive: "15/12/2026 20:25",
        isCurrent: false,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("sales"),
  },
  {
    id: "usr-sales-2",
    crmAssigneeId: "sales-lan-anh",
    staffCode: "NV-SLS-004",
    fullName: "Lan Anh",
    email: "anh.pham@educrm.vn",
    phone: "0912.504.889",
    roleKey: "sales",
    campus: "Cơ sở Quận 3 - TP.HCM",
    team: "Nhóm Tư vấn Webapp A",
    monthlyKpiTarget: 140000000,
    kpiType: "revenue",
    status: "active",
    lastLoginAt: "16/12/2026 09:05",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Tư vấn viên tuyến đầu mảng Frontend ReactJS & chính sách trả góp học phí linh hoạt.",
    zaloSignature: "Lan Anh — Tư vấn viên Tuyển sinh EduCRM | Cơ sở Quận 3.",
    twoFactorEnabled: false,
    activeSessions: [
      {
        id: "ses-sls2-1",
        deviceName: "Chrome 131 trên Windows 11",
        location: "TP. Hồ Chí Minh • IP 113.161.72.61",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("sales"),
  },
  {
    id: "usr-sales-3",
    crmAssigneeId: "sales-hoang-dung",
    staffCode: "NV-SLS-005",
    fullName: "Hoàng Dũng",
    email: "dung.vo@educrm.vn",
    phone: "0977.660.118",
    roleKey: "sales",
    campus: "Cơ sở Cầu Giấy - Hà Nội",
    team: "Nhóm Tư vấn Webapp B",
    monthlyKpiTarget: 135000000,
    kpiType: "revenue",
    status: "active",
    lastLoginAt: "16/12/2026 08:50",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Phụ trách tư vấn lộ trình Backend Laravel/NodeJS & Fullstack khu vực miền Bắc.",
    zaloSignature: "Hoàng Dũng — Tư vấn viên Tuyển sinh EduCRM | Cơ sở Hà Nội.",
    twoFactorEnabled: false,
    activeSessions: [
      {
        id: "ses-sls3-1",
        deviceName: "Chrome 131 trên Windows 11",
        location: "Hà Nội • IP 14.232.118.40",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("sales"),
  },
  {
    id: "usr-mentor-1",
    crmAssigneeId: "mentor-hoang-anh",
    staffCode: "NV-MNT-006",
    fullName: "Hoàng Anh",
    email: "hoanganh.mentor@educrm.vn",
    phone: "0934.772.901",
    roleKey: "mentor",
    campus: "Cơ sở Quận 1 - TP.HCM",
    team: "Hội đồng Chuyên môn Fullstack",
    monthlyKpiTarget: 24,
    kpiType: "sessions",
    status: "active",
    lastLoginAt: "16/12/2026 09:12",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Giảng viên chính lộ trình Fullstack & ReactJS, phụ trách đứng lớp học thử trải nghiệm và đánh giá năng lực đầu vào.",
    zaloSignature: "",
    twoFactorEnabled: false,
    activeSessions: [
      {
        id: "ses-mnt-1",
        deviceName: "Chrome 131 trên macOS",
        location: "TP. Hồ Chí Minh • IP 113.161.72.90",
        lastActive: "Đang hoạt động",
        isCurrent: true,
      },
      {
        id: "ses-mnt-2",
        deviceName: "Firefox trên Ubuntu Desktop",
        location: "TP. Hồ Chí Minh • IP 115.79.44.55",
        lastActive: "14/12/2026 22:05",
        isCurrent: false,
      },
    ],
    notificationPrefs: createDefaultNotificationPrefs("mentor"),
  },
  {
    id: "usr-mentor-2",
    staffCode: "NV-MNT-007",
    fullName: "Tuấn Kiệt",
    email: "kiet.dang@educrm.vn",
    phone: "0945.881.330",
    roleKey: "mentor",
    campus: "Cơ sở Hải Châu - Đà Nẵng",
    team: "Hội đồng Chuyên môn Frontend",
    monthlyKpiTarget: 16,
    kpiType: "sessions",
    status: "locked",
    lastLoginAt: "08/12/2026 17:45",
    isCurrentAdmin: false,
    avatarUrl: "",
    bio: "Giảng viên chuyên đề Frontend & UI Engineering tại cơ sở Đà Nẵng.",
    zaloSignature: "",
    twoFactorEnabled: false,
    activeSessions: [],
    notificationPrefs: createDefaultNotificationPrefs("mentor"),
  },
];

export const PERMISSION_MODULES = [
  {
    id: "tasks",
    label: "Lịch nhắc việc",
    permissions: [
      {
        key: "tasks.view_own",
        label: "Xem lịch nhắc việc cá nhân",
        description: "Theo dõi danh sách cuộc gọi, xác nhận học thử được phân công.",
      },
      {
        key: "tasks.view_team",
        label: "Xem toàn bộ lịch nhắc đội ngũ",
        description: "Giám sát tiến độ Follow-up và các tác vụ quá hạn của tất cả nhân sự.",
      },
      {
        key: "tasks.manage",
        label: "Tạo mới & điều phối lịch hẹn",
        description: "Thêm lịch gọi, dời lịch hẹn và xác nhận hoàn thành tác vụ.",
      },
    ],
  },
  {
    id: "leads",
    label: "Học viên tiềm năng",
    permissions: [
      {
        key: "leads.view",
        label: "Xem hồ sơ Học viên tiềm năng",
        description: "Tra cứu thông tin liên hệ, nguồn kênh và lịch sử tư vấn.",
      },
      {
        key: "leads.create_edit",
        label: "Thêm mới & cập nhật hồ sơ",
        description: "Tạo mới hồ sơ học viên tiềm năng và ghi nhật ký cuộc gọi.",
      },
      {
        key: "leads.assign",
        label: "Phân bổ & điều chuyển phụ trách",
        description: "Gán hoặc luân chuyển hồ sơ giữa các tư vấn viên.",
      },
      {
        key: "leads.hard_delete",
        label: "Xóa vĩnh viễn dữ liệu hồ sơ",
        description: "Gỡ bỏ hoàn toàn hồ sơ khỏi cơ sở dữ liệu hệ thống.",
        adminLocked: true,
      },
    ],
  },
  {
    id: "pipeline",
    label: "Phễu tuyển sinh",
    permissions: [
      {
        key: "pipeline.view_move",
        label: "Xem & kéo thả giai đoạn phễu",
        description: "Cập nhật trạng thái chuyển đổi từ tiếp nhận đến chốt nhập học.",
      },
      {
        key: "pipeline.quote_within_limit",
        label: "Lập báo giá & xét học bổng trong trần quy định",
        description: "Áp dụng ưu đãi học phí tối đa theo ngưỡng cấu hình hệ thống.",
      },
      {
        key: "pipeline.approve_over_limit",
        label: "Phê duyệt học bổng vượt trần",
        description: "Xác nhận các đề xuất học bổng cao hơn hạn mức tự duyệt của tư vấn viên.",
      },
    ],
  },
  {
    id: "trials",
    label: "Học thử & Test",
    permissions: [
      {
        key: "trials.schedule",
        label: "Xếp lịch lớp học thử & bài Test",
        description: "Đăng ký ca học thử, gửi liên kết phòng họp trực tuyến cho học viên.",
      },
      {
        key: "trials.assess",
        label: "Điểm danh & chấm bài đánh giá đầu vào",
        description: "Nhập điểm tư duy lập trình, nhận xét năng lực và đề xuất lộ trình.",
      },
    ],
  },
  {
    id: "students",
    label: "Học viên chính thức",
    permissions: [
      {
        key: "students.view_progress",
        label: "Xem hồ sơ & tiến độ học phần",
        description: "Theo dõi chuyên cần, điểm đồ án và lộ trình học tập.",
      },
      {
        key: "students.manage_tuition",
        label: "Theo dõi công nợ & xác nhận học phí 2 đợt",
        description: "Gửi nhắc đóng đợt 2 và ghi nhận thanh toán học phí.",
      },
      {
        key: "students.upsell",
        label: "Tạo cơ hội học lên khóa nâng cao",
        description: "Chuyển tiếp học viên đủ điều kiện sang quy trình tư vấn khóa nối tiếp.",
      },
    ],
  },
  {
    id: "courses",
    label: "Khóa học & Lớp học",
    permissions: [
      {
        key: "courses.view",
        label: "Tra cứu đề cương & lịch khai giảng",
        description: "Xem học phí chuẩn, sĩ số lớp và giảng viên phụ trách.",
      },
      {
        key: "courses.manage",
        label: "Tạo & chỉnh sửa khóa học, mở lớp mới",
        description: "Cập nhật chương trình đào tạo, học phí niêm yết và lịch khai giảng.",
      },
    ],
  },
  {
    id: "reports",
    label: "Báo cáo doanh thu",
    permissions: [
      {
        key: "reports.view",
        label: "Xem báo cáo doanh thu & hiệu suất kênh",
        description: "Theo dõi doanh thu thực thu, chi phí kênh và bảng xếp hạng tư vấn viên.",
      },
      {
        key: "reports.export",
        label: "Xuất tệp báo cáo tài chính",
        description: "Tải xuống bảng tổng hợp doanh thu và công nợ định dạng CSV.",
      },
    ],
  },
  {
    id: "settings",
    label: "Cài đặt hệ thống",
    permissions: [
      {
        key: "settings.access",
        label: "Truy cập Cài đặt hệ thống",
        description: "Mở phân hệ quản trị hệ thống, nhân sự và nhật ký kiểm soát.",
        adminLocked: true,
      },
      {
        key: "settings.manage_rbac",
        label: "Quản lý tài khoản & Ma trận phân quyền",
        description: "Tạo tài khoản, khóa truy cập và điều chỉnh quyền các vai trò.",
        adminLocked: true,
      },
      {
        key: "settings.manage_policies",
        label: "Cấu hình chính sách tuyển sinh & học bổng",
        description: "Thiết lập trần học bổng tự duyệt, cảnh báo SLA và chính sách trả góp.",
      },
    ],
  },
];

export const INITIAL_ROLE_PERMISSIONS = {
  "tasks.view_own": { sales: true, manager: true, mentor: true, admin: true },
  "tasks.view_team": { sales: false, manager: true, mentor: false, admin: true },
  "tasks.manage": { sales: true, manager: true, mentor: true, admin: true },

  "leads.view": { sales: true, manager: true, mentor: false, admin: true },
  "leads.create_edit": { sales: true, manager: true, mentor: false, admin: true },
  "leads.assign": { sales: false, manager: true, mentor: false, admin: true },
  "leads.hard_delete": { sales: false, manager: false, mentor: false, admin: true },

  "pipeline.view_move": { sales: true, manager: true, mentor: false, admin: true },
  "pipeline.quote_within_limit": { sales: true, manager: true, mentor: false, admin: true },
  "pipeline.approve_over_limit": { sales: false, manager: true, mentor: false, admin: true },

  "trials.schedule": { sales: true, manager: true, mentor: true, admin: true },
  "trials.assess": { sales: false, manager: false, mentor: true, admin: true },

  "students.view_progress": { sales: true, manager: true, mentor: true, admin: true },
  "students.manage_tuition": { sales: true, manager: true, mentor: false, admin: true },
  "students.upsell": { sales: true, manager: true, mentor: false, admin: true },

  "courses.view": { sales: true, manager: true, mentor: true, admin: true },
  "courses.manage": { sales: false, manager: false, mentor: true, admin: true },

  "reports.view": { sales: false, manager: true, mentor: false, admin: true },
  "reports.export": { sales: false, manager: true, mentor: false, admin: true },

  "settings.access": { sales: false, manager: false, mentor: false, admin: true },
  "settings.manage_rbac": { sales: false, manager: false, mentor: false, admin: true },
  "settings.manage_policies": { sales: false, manager: false, mentor: false, admin: true },
};

export const INITIAL_SYSTEM_CONFIG = {
  maxSalesScholarship: 15,
  leadSlaHours: 48,
  maxInstallments: 2,
  brandName: "EduCRM",
  hotline: "1900 6868",
  supportEmail: "tuyensinh@educrm.vn",
  headquartersAddress: "Tầng 6, Tòa nhà Innovation, 128 Nguyễn Đình Chiểu, Quận 3, TP.HCM",
  defaultTrialMeetingLink: "https://meet.google.com/educrm-webapp-trial",
  requireDeleteReason: true,
  auditRetentionDays: 180,
  alertOverLimitScholarship: true,
};

export const INITIAL_AUDIT_LOGS = [
  {
    id: "aud-101",
    timestamp: "16/12/2026 11:20",
    actorName: "Quốc Bảo",
    actorRole: "Quản trị viên",
    module: "Chính sách",
    action: "Cập nhật ngưỡng cảnh báo SLA",
    target: "Quy trình chăm sóc học viên tiềm năng",
    detail: "Thiết lập ngưỡng cảnh báo hồ sơ chưa tương tác là 48 giờ và bật nhắc việc ưu tiên.",
    severity: "important",
  },
  {
    id: "aud-102",
    timestamp: "16/12/2026 10:45",
    actorName: "Thu Hà",
    actorRole: "Trưởng phòng Tuyển sinh",
    module: "Phễu tuyển sinh",
    action: "Phê duyệt học bổng vượt trần",
    target: "Hồ sơ Phạm Quốc Việt",
    detail: "Duyệt mức học bổng 20% (vượt trần 15% của Tư vấn viên) cho lộ trình Fullstack Webapp.",
    severity: "warning",
  },
  {
    id: "aud-103",
    timestamp: "16/12/2026 09:50",
    actorName: "Minh Tuấn",
    actorRole: "Tư vấn viên",
    module: "Học phí",
    action: "Xác nhận thanh toán học phí đợt 1",
    target: "Học viên Đặng Minh Quân",
    detail: "Ghi nhận thu 11.100.000 đ (60% học phí) theo chính sách trả góp 2 đợt 0% lãi suất.",
    severity: "info",
  },
  {
    id: "aud-104",
    timestamp: "16/12/2026 09:15",
    actorName: "Hoàng Anh",
    actorRole: "Giảng viên",
    module: "Khóa học",
    action: "Cập nhật lịch khai giảng lớp K35",
    target: "Lớp FS-K35-HCM",
    detail: "Điều chỉnh sĩ số tối đa từ 18 lên 20 chỗ và bổ sung lịch học thử tối thứ 5.",
    severity: "info",
  },
  {
    id: "aud-105",
    timestamp: "16/12/2026 08:35",
    actorName: "Quốc Bảo",
    actorRole: "Quản trị viên",
    module: "Phân quyền",
    action: "Đồng bộ ma trận quyền học vụ",
    target: "Vai trò Giảng viên",
    detail: "Cho phép Giảng viên cập nhật đề cương khóa học và giữ khóa quyền xem báo cáo tài chính.",
    severity: "important",
  },
  {
    id: "aud-106",
    timestamp: "15/12/2026 17:40",
    actorName: "Quốc Bảo",
    actorRole: "Quản trị viên",
    module: "Tài khoản",
    action: "Khóa tạm thời tài khoản nhân sự",
    target: "Tuấn Kiệt (kiet.dang@educrm.vn)",
    detail: "Tạm khóa quyền đăng nhập trong thời gian bàn giao lịch dạy tại cơ sở Đà Nẵng.",
    severity: "warning",
  },
  {
    id: "aud-107",
    timestamp: "15/12/2026 16:12",
    actorName: "Thu Hà",
    actorRole: "Trưởng phòng Tuyển sinh",
    module: "Học viên tiềm năng",
    action: "Phân bổ lại 6 hồ sơ quá hạn",
    target: "Nhóm Tư vấn Webapp A",
    detail: "Điều chuyển 6 hồ sơ chưa phản hồi từ nguồn Facebook Ads sang Minh Tuấn và Lan Anh.",
    severity: "important",
  },
  {
    id: "aud-108",
    timestamp: "15/12/2026 14:05",
    actorName: "Lan Anh",
    actorRole: "Tư vấn viên",
    module: "Phễu tuyển sinh",
    action: "Lập báo giá & xét học bổng 10%",
    target: "Hồ sơ Bùi Thanh Thảo",
    detail: "Áp dụng học bổng 10% (trong hạn mức tự duyệt) cho lộ trình Fullstack Webapp.",
    severity: "info",
  },
  {
    id: "aud-109",
    timestamp: "14/12/2026 15:28",
    actorName: "Quốc Bảo",
    actorRole: "Quản trị viên",
    module: "Chính sách",
    action: "Thiết lập trần học bổng Tư vấn viên",
    target: "Chính sách ưu đãi học phí",
    detail: "Cố định trần tự duyệt của Tư vấn viên ở mức 15%; mọi mức cao hơn tự động chuyển chờ duyệt.",
    severity: "important",
  },
  {
    id: "aud-110",
    timestamp: "14/12/2026 10:15",
    actorName: "Quốc Bảo",
    actorRole: "Quản trị viên",
    module: "Tài khoản",
    action: "Cấp tài khoản Tư vấn viên mới",
    target: "Hoàng Dũng (dung.vo@educrm.vn)",
    detail: "Khởi tạo tài khoản cơ sở Cầu Giấy - Hà Nội với chỉ tiêu KPI tháng 135.000.000 đ.",
    severity: "info",
  },
];

export function getInitialAdminUsers() {
  return structuredClone(INITIAL_ADMIN_USERS);
}

export function getInitialRolePermissions() {
  return structuredClone(INITIAL_ROLE_PERMISSIONS);
}

export function getInitialSystemConfig() {
  return structuredClone(INITIAL_SYSTEM_CONFIG);
}

export function getInitialAuditLogs() {
  return structuredClone(INITIAL_AUDIT_LOGS);
}

export function getAdminUserInitials(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) {
    return "NV";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function exportAuditLogsCsv(logs) {
  const headers = [
    "Thời gian",
    "Người thực hiện",
    "Vai trò",
    "Phân hệ",
    "Hành động",
    "Đối tượng",
    "Chi tiết thay đổi",
    "Mức độ",
  ];

  const escapeCell = (value) => {
    const str = String(value ?? "");
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = logs.map((log) => [
    log.timestamp,
    log.actorName,
    log.actorRole,
    log.module,
    log.action,
    log.target,
    log.detail,
    AUDIT_SEVERITY_META[log.severity]?.label || log.severity,
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `EduCRM-NhatKyHeThong-16122026.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
