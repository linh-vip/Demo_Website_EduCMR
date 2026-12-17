export const LEAD_BACKGROUNDS = [
  "Trái ngành",
  "Sinh viên IT",
  "Đã biết cơ bản",
];

export const LEAD_TRACKS = [
  "Fullstack Webapp",
  "Frontend ReactJS",
  "Backend Laravel/Node",
];

export const LEAD_STATUSES = [
  "Mới - Chưa gọi",
  "Đang tư vấn lộ trình",
  "Đã hẹn học thử / Test",
  "Đã báo giá / Học bổng",
  "Chốt nhập học",
  "Tạm dừng",
];

export const LEAD_SOURCES = [
  "Facebook Ads",
  "Google Search",
  "TikTok / Reels",
  "Landing Page",
  "Giới thiệu bạn bè",
];

export const TRIAL_SESSION_TYPES = [
  "Học thử Fullstack Webapp",
  "Học thử Frontend ReactJS",
  "Test tư duy lập trình & Phỏng vấn 1-1",
];

export const TRIAL_FORMATS = [
  "Online Zoom",
  "Offline tại Cơ sở 1 (Q.1)",
  "Offline tại Cơ sở 2 (Q.3)",
];

export const LEAD_STATUS_BADGE_CLASSES = {
  "Mới - Chưa gọi": "border-amber-200 bg-amber-50 text-amber-700",
  "Đang tư vấn lộ trình": "border-blue-200 bg-blue-50 text-[#2563EB]",
  "Đã hẹn học thử / Test": "border-cyan-200 bg-cyan-50 text-[#0891B2]",
  "Đã báo giá / Học bổng": "border-amber-200 bg-amber-50 text-amber-700",
  "Chốt nhập học": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Tạm dừng": "border-slate-200 bg-slate-100 text-slate-600",
};

export function getTrackBadgeClass(trackInterest = "") {
  const normalized = trackInterest.toLowerCase();
  if (normalized.includes("frontend")) {
    return "border-cyan-200 bg-cyan-50 text-[#0891B2]";
  }
  if (normalized.includes("backend")) {
    return "border-pink-200 bg-pink-50 text-[#EC4899]";
  }
  return "border-blue-200 bg-blue-50 text-[#2563EB]";
}

export const COURSE_TUITION_MAP = {
  "Fullstack Webapp": 18500000,
  "Frontend ReactJS": 13500000,
  "Backend Laravel/Node": 14500000,
};

export const STAGE_TO_STATUS = {
  new: "Mới - Chưa gọi",
  consulting: "Đang tư vấn lộ trình",
  trial: "Đã hẹn học thử / Test",
  quote: "Đã báo giá / Học bổng",
  enrolled: "Chốt nhập học",
  lost: "Tạm dừng",
};

export const STATUS_TO_STAGE = {
  "Mới - Chưa gọi": "new",
  "Đang tư vấn lộ trình": "consulting",
  "Đã hẹn học thử / Test": "trial",
  "Đã báo giá / Học bổng": "quote",
  "Chốt nhập học": "enrolled",
  "Tạm dừng": "lost",
};

export const STAGE_ORDER = ["new", "consulting", "trial", "quote", "enrolled"];

export const PIPELINE_COLUMNS = [
  {
    stage: "new",
    status: "Mới - Chưa gọi",
    stageIndex: 0,
    shortTitle: "1. Mới tiếp nhận",
    accentBorder: "border-t-amber-500",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    stage: "consulting",
    status: "Đang tư vấn lộ trình",
    stageIndex: 1,
    shortTitle: "2. Đã tư vấn lộ trình",
    accentBorder: "border-t-[#2563EB]",
    badgeClass: "bg-blue-50 text-[#2563EB] border-blue-200",
  },
  {
    stage: "trial",
    status: "Đã hẹn học thử / Test",
    stageIndex: 2,
    shortTitle: "3. Học thử & Test đầu vào",
    accentBorder: "border-t-[#06B6D4]",
    badgeClass: "bg-cyan-50 text-[#0891B2] border-cyan-200",
  },
  {
    stage: "quote",
    status: "Đã báo giá / Học bổng",
    stageIndex: 3,
    shortTitle: "4. Báo giá & Xét học bổng",
    accentBorder: "border-t-amber-500",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    stage: "enrolled",
    status: "Chốt nhập học",
    stageIndex: 4,
    shortTitle: "5. Chốt nhập học",
    accentBorder: "border-t-emerald-600",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export const UPCOMING_CLASSES = [
  { code: "FE-K18", label: "FE-K18 • Frontend ReactJS & TypeScript (Tối T3-5-7)" },
  { code: "BE-K12", label: "BE-K12 • Backend Laravel & NodeJS (Tối T3-5-7)" },
  { code: "FS-K09", label: "FS-K09 • Fullstack Webapp Thực chiến (Tối T2-4-6)" },
  { code: "FS-K35", label: "FS-K35 • Fullstack Webapp Thực chiến (KG 22/12)" },
  { code: "FE-K34", label: "FE-K34 • Frontend ReactJS & TypeScript (KG 20/12)" },
  { code: "BE-K35", label: "BE-K35 • Backend Laravel & NodeJS (KG 23/12)" },
];

export const PAYMENT_METHODS = [
  "Đóng trọn gói 1 lần",
  "Trả góp 0% chia 2 đợt",
];

export const LOST_REASONS = [
  "Học phí vượt ngân sách hiện tại",
  "Chưa sắp xếp được lịch học phù hợp",
  "Bảo lưu kế hoạch học sang tháng sau",
  "Chọn phương án tự học / trung tâm khác",
  "Không liên hệ được sau nhiều lần gọi",
];

export function formatVnd(amount) {
  const safeValue = Number(amount) || 0;
  return `${safeValue.toLocaleString("vi-VN")} đ`;
}

/**
 * 12 học viên tiềm năng (Leads):
 * - Minh Tuấn (8 Leads)
 * - Lan Anh (2 Leads)
 * - Hoàng Dũng (2 Leads)
 */
export const MOCK_LEADS_DATA = [
  {
    id: "lead-101",
    fullName: "Nguyễn Văn Bình",
    phone: "0903.418.920",
    email: "vanbinh.nguyen@gmail.com",
    source: "Facebook Ads",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    status: "Mới - Chưa gọi",
    urgent: true,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 52,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Chuyển ngành từ Kế toán sang Lập trình Webapp trong 6 tháng",
    currentJobOrSchool: "Nhân viên kế toán nội bộ",
    preferredSchedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
    createdAt: "14/12/2026 09:40",
    lastContactAt: "Chưa gọi lần 1",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: null,
    callLogs: [
      {
        id: "log-101-1",
        timestamp: "14/12/2026 09:40",
        author: "Hệ thống CRM",
        type: "system",
        outcome: "Tiếp nhận Lead từ chiến dịch Facebook Ads",
        note: "Để lại thông tin tìm hiểu khóa Fullstack Webapp cho người trái ngành.",
      },
    ],
  },
  {
    id: "lead-102",
    fullName: "Lê Hoàng Nam",
    phone: "0909.123.456",
    email: "hoangnam.le@gmail.com",
    source: "Landing Page",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    status: "Mới - Chưa gọi",
    urgent: true,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 4,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Xây dựng được sản phẩm Webapp hoàn chỉnh để ứng tuyển Junior",
    currentJobOrSchool: "Nhân viên kinh doanh (2 năm)",
    preferredSchedule: "Tối T3 - T5 - T7 (19:00 - 21:00)",
    createdAt: "16/12/2026 09:15",
    lastContactAt: "Chưa gọi lần 1",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: null,
    callLogs: [
      {
        id: "log-102-1",
        timestamp: "16/12/2026 09:15",
        author: "Hệ thống CRM",
        type: "system",
        outcome: "Tiếp nhận Lead từ Landing Page Lộ trình Fullstack",
        note: "Cần gọi tư vấn lần 1 trong khung SLA buổi chiều.",
      },
    ],
  },
  {
    id: "lead-103",
    fullName: "Phạm Thị Mai",
    phone: "0912.456.789",
    email: "maipham.it@gmail.com",
    source: "Google Search",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    status: "Đã hẹn học thử / Test",
    urgent: false,
    expectedTuition: 13500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 23,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Nâng cao kỹ năng ReactJS & Tailwind CSS để đi thực tập",
    currentJobOrSchool: "Sinh viên năm 3 - ĐH Công nghiệp",
    preferredSchedule: "Tối T2 - T4 - T6 (19:00 - 21:00)",
    createdAt: "14/12/2026 11:20",
    lastContactAt: "15/12/2026 14:10",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: {
      sessionType: "Học thử Frontend ReactJS",
      date: "2026-12-16",
      time: "19:00",
      format: "Online Zoom",
      note: "Đã gửi link Zoom và tài liệu chuẩn bị trước buổi học.",
    },
    callLogs: [
      {
        id: "log-103-2",
        timestamp: "15/12/2026 14:10",
        author: "Minh Tuấn",
        type: "trial",
        outcome: "Đã chốt lịch học thử ReactJS 19:00 ngày 16/12",
        note: "Học viên đã biết HTML/CSS cơ bản, muốn học thử để xem phương pháp giảng dạy.",
      },
      {
        id: "log-103-1",
        timestamp: "14/12/2026 11:20",
        author: "Hệ thống CRM",
        type: "system",
        outcome: "Tiếp nhận Lead từ Google Search",
        note: "Tìm kiếm từ khóa khóa học ReactJS thực chiến.",
      },
    ],
  },
  {
    id: "lead-104",
    fullName: "Đỗ Gia Huy",
    phone: "0988.789.012",
    email: "giahuy.do@outlook.com",
    source: "TikTok / Reels",
    background: "Đã biết cơ bản",
    trackInterest: "Backend Laravel/Node",
    status: "Đã báo giá / Học bổng",
    urgent: false,
    expectedTuition: 13050000,
    scholarshipPercent: 10,
    scholarshipStatus: "approved",
    hoursSinceLastContact: 20,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Làm chủ RESTful API, Authentication & tối ưu Database SQL",
    currentJobOrSchool: "Freelancer thiết kế giao diện",
    preferredSchedule: "Cuối tuần T7 - CN (08:30 - 11:30)",
    createdAt: "12/12/2026 15:05",
    lastContactAt: "15/12/2026 17:30",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: {
      sessionType: "Test tư duy lập trình & Phỏng vấn 1-1",
      date: "2026-12-14",
      time: "19:30",
      format: "Online Zoom",
      note: "Đạt 8.5/10 bài test tư duy, đủ điều kiện học bổng 10%.",
    },
    callLogs: [
      {
        id: "log-104-3",
        timestamp: "15/12/2026 17:30",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Đã tư vấn gói học phí trả góp 0% qua thẻ tín dụng",
        note: "Hẹn 17:15 ngày 16/12 gửi bảng chi tiết học bổng 10% qua Zalo.",
      },
      {
        id: "log-104-2",
        timestamp: "14/12/2026 20:15",
        author: "Mentor Hoàng Anh",
        type: "trial",
        outcome: "Hoàn thành phỏng vấn đầu vào - Đề xuất lớp Backend K35",
        note: "Nền tảng HTML/JS tốt, tư duy logic nhanh.",
      },
      {
        id: "log-104-1",
        timestamp: "12/12/2026 15:05",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Gọi tư vấn lần 1 - Học viên quan tâm Backend",
        note: "Đã gửi đề cương chi tiết lộ trình Laravel & NodeJS.",
      },
    ],
  },
  {
    id: "lead-105",
    fullName: "Võ Minh Khang",
    phone: "0977.654.321",
    email: "minhkhang.vo@gmail.com",
    source: "Giới thiệu bạn bè",
    background: "Sinh viên IT",
    trackInterest: "Fullstack Webapp",
    status: "Đã hẹn học thử / Test",
    urgent: false,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 18,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Hoàn thiện đồ án tốt nghiệp bằng dự án Webapp Fullstack",
    currentJobOrSchool: "Sinh viên năm 4 - ĐH Sư phạm Kỹ thuật",
    preferredSchedule: "Tối T3 - T5 - T7 (19:30 - 21:30)",
    createdAt: "13/12/2026 10:00",
    lastContactAt: "15/12/2026 19:20",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: {
      sessionType: "Test tư duy lập trình & Phỏng vấn 1-1",
      date: "2026-12-17",
      time: "09:30",
      format: "Offline tại Cơ sở 1 (Q.1)",
      note: "Chờ Mentor chấm bài test thuật toán và phỏng vấn xếp lớp.",
    },
    callLogs: [
      {
        id: "log-105-2",
        timestamp: "15/12/2026 19:20",
        author: "Minh Tuấn",
        type: "trial",
        outcome: "Xác nhận lịch phỏng vấn 1-1 sáng 17/12",
        note: "Bạn cũ học khóa K31 giới thiệu, rất thiện chí nhập học.",
      },
      {
        id: "log-105-1",
        timestamp: "13/12/2026 10:30",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Gọi tư vấn lần 1 & gửi bài test online",
        note: "Học viên hẹn tối 15/12 hoàn thành bài test.",
      },
    ],
  },
  {
    id: "lead-106",
    fullName: "Trần Ngọc Lan",
    phone: "0933.221.889",
    email: "ngoclan.tran@gmail.com",
    source: "Facebook Ads",
    background: "Trái ngành",
    trackInterest: "Frontend ReactJS",
    status: "Đang tư vấn lộ trình",
    urgent: false,
    expectedTuition: 13500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 4,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Học từ cơ bản lên ReactJS để làm việc tại công ty Product",
    currentJobOrSchool: "Nhân viên Marketing Digital",
    preferredSchedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
    createdAt: "14/12/2026 09:40",
    lastContactAt: "16/12/2026 09:20",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: null,
    callLogs: [
      {
        id: "log-106-2",
        timestamp: "16/12/2026 09:20",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Đã tư vấn lộ trình chuyển đổi từ cơ bản lên React",
        note: "Học viên đồng ý tham gia buổi học thử tối thứ 5 lúc 19:00.",
      },
      {
        id: "log-106-1",
        timestamp: "14/12/2026 10:15",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Gọi lần 1 - Đã gửi brochure lộ trình 4 tháng",
        note: "Chưa từng code trước đây, lo ngại theo kịp tiến độ.",
      },
    ],
  },
  {
    id: "lead-107",
    fullName: "Huỳnh Tấn Phát",
    phone: "0907.882.419",
    email: "tanphat.huynh@gmail.com",
    source: "Google Search",
    background: "Đã biết cơ bản",
    trackInterest: "Fullstack Webapp",
    status: "Đang tư vấn lộ trình",
    urgent: false,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 54,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Học hệ thống hóa kiến thức React + NodeJS bài bản",
    currentJobOrSchool: "IT Support (1 năm kinh nghiệm)",
    preferredSchedule: "Tối T3 - T5 - T7 (19:30 - 21:30)",
    createdAt: "12/12/2026 14:20",
    lastContactAt: "14/12/2026 08:00",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: null,
    callLogs: [
      {
        id: "log-107-1",
        timestamp: "14/12/2026 08:00",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Đã trao đổi lộ trình rút gọn 4.5 tháng",
        note: "Đang sắp xếp lịch làm việc ca tối để tham gia lớp tháng 12.",
      },
    ],
  },
  {
    id: "lead-108",
    fullName: "Ngô Bảo Trâm",
    phone: "0919.605.774",
    email: "baotram.ngo@gmail.com",
    source: "Landing Page",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    status: "Chốt nhập học",
    urgent: false,
    expectedTuition: 12150000,
    scholarshipPercent: 10,
    scholarshipStatus: "approved",
    hoursSinceLastContact: 48,
    lostReason: "",
    enrollmentInfo: {
      classCode: "FE-K34",
      paymentMethod: "Đóng trọn khóa (Chuyển khoản)",
      tuitionPaid: 12150000,
      enrolledAt: "14/12/2026 16:00",
      note: "Ưu đãi sinh viên 10%, đã nhận tài khoản LMS.",
    },
    goal: "Thành thạo ReactJS, TypeScript và Next.js trước khi ra trường",
    currentJobOrSchool: "Sinh viên năm 4 - ĐH Khoa học Tự nhiên",
    preferredSchedule: "Tối T2 - T4 - T6 (19:00 - 21:00)",
    createdAt: "08/12/2026 09:00",
    lastContactAt: "14/12/2026 16:00",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    trialBooking: {
      sessionType: "Học thử Frontend ReactJS",
      date: "2026-12-11",
      time: "19:00",
      format: "Offline tại Cơ sở 1 (Q.1)",
      note: "Đã hoàn tất học phí lớp Frontend K34.",
    },
    callLogs: [
      {
        id: "log-108-2",
        timestamp: "14/12/2026 16:00",
        author: "Minh Tuấn",
        type: "call",
        outcome: "Chốt nhập học chính thức - Lớp Frontend K34",
        note: "Đã chuyển khoản học phí trọn khóa, nhận ưu đãi sinh viên.",
      },
      {
        id: "log-108-1",
        timestamp: "10/12/2026 15:20",
        author: "Minh Tuấn",
        type: "trial",
        outcome: "Đặt lịch học thử ReactJS tại Cơ sở 1",
        note: "Rất thích phần hướng dẫn code trực tiếp cùng Mentor.",
      },
    ],
  },
  {
    id: "lead-109",
    fullName: "Phan Quốc Việt",
    phone: "0908.771.225",
    email: "quocviet.phan@gmail.com",
    source: "TikTok / Reels",
    background: "Đã biết cơ bản",
    trackInterest: "Frontend ReactJS",
    status: "Mới - Chưa gọi",
    urgent: true,
    expectedTuition: 13500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 50,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Cập nhật kiến thức React Hooks & State Management",
    currentJobOrSchool: "Web Designer (HTML/CSS)",
    preferredSchedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
    createdAt: "14/12/2026 11:50",
    lastContactAt: "14/12/2026 11:50 (Không nghe máy)",
    assigneeId: "sales-lan-anh",
    assigneeName: "Lan Anh",
    trialBooking: null,
    callLogs: [
      {
        id: "log-109-1",
        timestamp: "14/12/2026 11:50",
        author: "Lan Anh",
        type: "call",
        outcome: "Không nghe máy lần 1 - Đã gửi tin nhắn Zalo",
        note: "Hẹn gọi lại xác nhận lịch học thử.",
      },
    ],
  },
  {
    id: "lead-110",
    fullName: "Bùi Thanh Thảo",
    phone: "0918.334.910",
    email: "thanhthao.bui@gmail.com",
    source: "Facebook Ads",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    status: "Đang tư vấn lộ trình",
    urgent: false,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 21,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Chuyển sang nghề lập trình Webapp từ ngành Tài chính",
    currentJobOrSchool: "Chuyên viên tín dụng ngân hàng",
    preferredSchedule: "Cuối tuần T7 - CN (08:30 - 11:30)",
    createdAt: "14/12/2026 17:10",
    lastContactAt: "15/12/2026 16:40",
    assigneeId: "sales-lan-anh",
    assigneeName: "Lan Anh",
    trialBooking: null,
    callLogs: [
      {
        id: "log-110-1",
        timestamp: "15/12/2026 16:40",
        author: "Lan Anh",
        type: "call",
        outcome: "Đã tư vấn lộ trình Fullstack cuối tuần",
        note: "Quan tâm suất học bổng 10% dành cho học viên đăng ký sớm.",
      },
    ],
  },
  {
    id: "lead-111",
    fullName: "Đặng Minh Quân",
    phone: "0972.812.404",
    email: "minhquan.dang@gmail.com",
    source: "Google Search",
    background: "Sinh viên IT",
    trackInterest: "Backend Laravel/Node",
    status: "Đã báo giá / Học bổng",
    stage: "quote",
    urgent: false,
    expectedTuition: 11600000,
    scholarshipPercent: 20,
    scholarshipStatus: "pending",
    hoursSinceLastContact: 19,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Chuyên sâu kiến trúc Microservices & Laravel/NodeJS",
    currentJobOrSchool: "Sinh viên năm cuối - ĐH Bách Khoa",
    preferredSchedule: "Tối T3 - T5 - T7 (19:30 - 21:30)",
    createdAt: "11/12/2026 10:25",
    lastContactAt: "15/12/2026 18:00",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    trialBooking: {
      sessionType: "Test tư duy lập trình & Phỏng vấn 1-1",
      date: "2026-12-13",
      time: "14:00",
      format: "Online Zoom",
      note: "Đạt 9/10 bài test thuật toán, đề xuất xét học bổng 15%.",
    },
    callLogs: [
      {
        id: "log-111-1",
        timestamp: "15/12/2026 18:00",
        author: "Hoàng Dũng",
        type: "call",
        outcome: "Đã gửi đề xuất học bổng 15% chờ Manager duyệt",
        note: "Hẹn 18/12 hoàn tất hồ sơ nhập học khóa K35.",
      },
    ],
  },
  {
    id: "lead-112",
    fullName: "Trương Mỹ Linh",
    phone: "0944.119.208",
    email: "mylinh.truong@gmail.com",
    source: "Giới thiệu bạn bè",
    background: "Đã biết cơ bản",
    trackInterest: "Fullstack Webapp",
    status: "Đã hẹn học thử / Test",
    urgent: false,
    expectedTuition: 18500000,
    scholarshipPercent: 0,
    scholarshipStatus: "none",
    hoursSinceLastContact: 3,
    lostReason: "",
    enrollmentInfo: null,
    goal: "Tự build Webapp quản lý bán hàng cho startup gia đình",
    currentJobOrSchool: "Vận hành thương mại điện tử",
    preferredSchedule: "Tối T2 - T4 - T6 (19:30 - 21:30)",
    createdAt: "13/12/2026 13:15",
    lastContactAt: "16/12/2026 10:42",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    trialBooking: {
      sessionType: "Test tư duy lập trình & Phỏng vấn 1-1",
      date: "2026-12-16",
      time: "20:00",
      format: "Online Zoom",
      note: "Đã gửi link bài test online.",
    },
    callLogs: [
      {
        id: "log-112-1",
        timestamp: "16/12/2026 10:42",
        author: "Hoàng Dũng",
        type: "trial",
        outcome: "Xác nhận lịch làm bài test đầu vào tối 16/12",
        note: "Đã gửi hướng dẫn chi tiết qua email và Zalo.",
      },
    ],
  },
];

export function getInitialLeadsForRole(roleKey) {
  const withNormalizedStage = MOCK_LEADS_DATA.map((lead) => ({
    ...lead,
    stage: lead.stage || STATUS_TO_STAGE[lead.status] || "new",
  }));

  if (roleKey === "sales") {
    return structuredClone(
      withNormalizedStage.filter((lead) => lead.assigneeId === "sales-tuan")
    );
  }
  if (roleKey === "manager" || roleKey === "admin") {
    return structuredClone(withNormalizedStage);
  }
  return [];
}

export function getInitialStudentsForRole(roleKey) {
  const sourceLeads =
    roleKey === "sales"
      ? MOCK_LEADS_DATA.filter((l) => l.assigneeId === "sales-tuan")
      : MOCK_LEADS_DATA;

  return sourceLeads
    .filter((lead) => lead.status === "Chốt nhập học")
    .map((lead) => ({
      id: `stu-${lead.id}`,
      leadId: lead.id,
      fullName: lead.fullName,
      phone: lead.phone,
      email: lead.email,
      trackInterest: lead.trackInterest,
      background: lead.background,
      classCode: lead.enrollmentInfo?.classCode || "FE-K34",
      paymentMethod: lead.enrollmentInfo?.paymentMethod || "Đóng trọn khóa (Chuyển khoản)",
      tuitionPaid: lead.enrollmentInfo?.tuitionPaid || lead.expectedTuition,
      scholarshipPercent: lead.scholarshipPercent || 0,
      enrolledAt: lead.enrollmentInfo?.enrolledAt || lead.lastContactAt,
      assigneeId: lead.assigneeId,
      assigneeName: lead.assigneeName,
      note: lead.enrollmentInfo?.note || "",
    }));
}
