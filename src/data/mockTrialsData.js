export const TRIAL_CATEGORIES = [
  { key: "demo", label: "Lớp học thử trải nghiệm" },
  { key: "test", label: "Test tư duy lập trình" },
];

export const TRIAL_FORMAT_OPTIONS = [
  "Online Meet",
  "Offline tại Cơ sở 1 (Q.1)",
  "Offline tại Cơ sở 2 (Q.3)",
];

export const ATTENDANCE_STATUS_OPTIONS = [
  "Chờ xác nhận",
  "Đã xác nhận",
  "Đã tham gia",
  "Vắng mặt",
];

export const ATTENDANCE_BADGE_CLASSES = {
  "Chờ xác nhận": "border-amber-200 bg-amber-50 text-amber-700",
  "Đã xác nhận": "border-blue-200 bg-blue-50 text-[#2563EB]",
  "Đã tham gia": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Vắng mặt": "border-red-200 bg-red-50 text-red-700",
};

export const CODING_READINESS_OPTIONS = [
  "Xuất sắc - Vào lớp nâng cao",
  "Đạt đầu vào",
  "Cần lớp bổ trợ",
];

export const MENTOR_LIST = ["Hoàng Anh", "Minh Khôi", "Thanh Tùng"];

/**
 * 8 lịch Học thử trải nghiệm & Test tư duy lập trình:
 * - 4 Lớp học thử trải nghiệm (category: "demo")
 * - 4 Test tư duy lập trình (category: "test")
 */
export const MOCK_TRIALS_DATA = [
  {
    id: "trl-1",
    leadId: "lead-103",
    category: "demo",
    sessionTitle: "Lớp học thử Frontend ReactJS — Xây dựng Todo App với Hooks",
    studentName: "Phạm Thị Mai",
    phone: "0912.456.789",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    date: "2026-12-16",
    time: "19:00",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/kqx-vbnm-tpa",
    mentorName: "Hoàng Anh",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    attendanceStatus: "Đã xác nhận",
    assessment: null,
  },
  {
    id: "trl-2",
    leadId: "lead-106",
    category: "demo",
    sessionTitle: "Lớp học thử Fullstack Webapp — Tư duy HTML/CSS & React cơ bản",
    studentName: "Trần Ngọc Lan",
    phone: "0933.221.889",
    background: "Trái ngành",
    trackInterest: "Frontend ReactJS",
    date: "2026-12-17",
    time: "19:00",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/wmp-rtzy-kqa",
    mentorName: "Minh Khôi",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    attendanceStatus: "Chờ xác nhận",
    assessment: null,
  },
  {
    id: "trl-3",
    leadId: "lead-108",
    category: "demo",
    sessionTitle: "Lớp học thử Frontend ReactJS — Thực hành Component & Props",
    studentName: "Ngô Bảo Trâm",
    phone: "0919.605.774",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    date: "2026-12-11",
    time: "19:00",
    format: "Offline tại Cơ sở 1 (Q.1)",
    meetingLink: "Phòng Lab 302 • 45 Nguyễn Đình Chiểu, Q.1",
    mentorName: "Hoàng Anh",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    attendanceStatus: "Đã tham gia",
    assessment: {
      graded: true,
      logicScore: 9.0,
      codingReadiness: "Xuất sắc - Vào lớp nâng cao",
      recommendedTrack: "Frontend ReactJS",
      recommendedLevel: "FE-K34 (Thực chiến)",
      strengths: "Tư duy component mạch lạc, nắm vững ES6 và flexbox/grid.",
      mentorNote: "Rất chủ động tương tác trong buổi học thử, đủ điều kiện nhập học ngay.",
      gradedBy: "Hoàng Anh",
      gradedAt: "11/12/2026 21:15",
    },
  },
  {
    id: "trl-4",
    leadId: "lead-110",
    category: "demo",
    sessionTitle: "Lớp học thử Fullstack Webapp — Kiến trúc Client & REST API",
    studentName: "Bùi Thanh Thảo",
    phone: "0918.334.910",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    date: "2026-12-15",
    time: "19:30",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/hyx-pbnk-vrs",
    mentorName: "Thanh Tùng",
    assigneeId: "sales-lan-anh",
    assigneeName: "Lan Anh",
    attendanceStatus: "Vắng mặt",
    assessment: null,
  },
  {
    id: "trl-5",
    leadId: "lead-105",
    category: "test",
    sessionTitle: "Test tư duy thuật toán & Phỏng vấn 1-1 Fullstack",
    studentName: "Võ Minh Khang",
    phone: "0977.654.321",
    background: "Sinh viên IT",
    trackInterest: "Fullstack Webapp",
    date: "2026-12-17",
    time: "09:30",
    format: "Offline tại Cơ sở 1 (Q.1)",
    meetingLink: "Phòng Interview 101 • Cơ sở Q.1",
    mentorName: "Hoàng Anh",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    attendanceStatus: "Chờ xác nhận",
    assessment: null,
  },
  {
    id: "trl-6",
    leadId: "lead-104",
    category: "test",
    sessionTitle: "Test tư duy lập trình & SQL/API Backend",
    studentName: "Đỗ Gia Huy",
    phone: "0988.789.012",
    background: "Đã biết cơ bản",
    trackInterest: "Backend Laravel/Node",
    date: "2026-12-14",
    time: "19:30",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/edu-test-be02",
    mentorName: "Hoàng Anh",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    attendanceStatus: "Đã tham gia",
    assessment: {
      graded: true,
      logicScore: 8.5,
      codingReadiness: "Đạt đầu vào",
      recommendedTrack: "Backend Laravel/Node",
      recommendedLevel: "BE-K35 (Chuẩn)",
      strengths: "Đã hiểu HTTP request/response, tư duy logic vòng lặp và cấu trúc mảng tốt.",
      mentorNote: "Đề xuất xét học bổng 10% để chốt nhập học lớp Backend K35.",
      gradedBy: "Hoàng Anh",
      gradedAt: "14/12/2026 20:15",
    },
  },
  {
    id: "trl-7",
    leadId: "lead-111",
    category: "test",
    sessionTitle: "Test thuật toán & Kiến trúc hệ thống Backend",
    studentName: "Đặng Minh Quân",
    phone: "0972.812.404",
    background: "Sinh viên IT",
    trackInterest: "Backend Laravel/Node",
    date: "2026-12-13",
    time: "14:00",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/edu-test-be03",
    mentorName: "Thanh Tùng",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    attendanceStatus: "Đã tham gia",
    assessment: {
      graded: true,
      logicScore: 9.2,
      codingReadiness: "Xuất sắc - Vào lớp nâng cao",
      recommendedTrack: "Backend Laravel/Node",
      recommendedLevel: "BE-K35 (Nâng cao)",
      strengths: "Giải quyết tốt các bài toán đệ quy, tối ưu truy vấn SQL.",
      mentorNote: "Đủ tiêu chuẩn học bổng 15% cho sinh viên IT năm cuối.",
      gradedBy: "Thanh Tùng",
      gradedAt: "13/12/2026 15:20",
    },
  },
  {
    id: "trl-8",
    leadId: "lead-112",
    category: "test",
    sessionTitle: "Test tư duy logic đầu vào Fullstack Webapp",
    studentName: "Trương Mỹ Linh",
    phone: "0944.119.208",
    background: "Đã biết cơ bản",
    trackInterest: "Fullstack Webapp",
    date: "2026-12-16",
    time: "20:00",
    format: "Online Meet",
    meetingLink: "https://meet.google.com/edu-test-fs08",
    mentorName: "Minh Khôi",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    attendanceStatus: "Đã xác nhận",
    assessment: null,
  },
];

export function getInitialTrialsForRole(roleKey) {
  if (roleKey === "sales") {
    return structuredClone(
      MOCK_TRIALS_DATA.filter((trial) => trial.assigneeId === "sales-tuan")
    );
  }
  if (roleKey === "manager" || roleKey === "admin" || roleKey === "mentor") {
    return structuredClone(MOCK_TRIALS_DATA);
  }
  return [];
}
