export const TODAY_DATE = "2026-12-16";

export const SALES_TEAM_MEMBERS = [
  { id: "sales-tuan", name: "Minh Tuấn" },
  { id: "sales-lan-anh", name: "Lan Anh" },
  { id: "sales-hoang-dung", name: "Hoàng Dũng" },
];

export const TASK_TYPE_OPTIONS = [
  "Gọi tư vấn lần 1",
  "Nhắc lịch học thử",
  "Gửi báo giá & học bổng",
  "Chăm sóc sau học thử",
  "Chấm Test & Phỏng vấn",
];

export const CALL_OUTCOME_OPTIONS = [
  "Đã tư vấn lộ trình - Hẹn học thử",
  "Đang cân nhắc học phí / trả góp",
  "Đã gửi báo giá & ưu đãi học bổng",
  "Không nghe máy - Cần gọi lại",
  "Chốt đăng ký nhập học",
];

/**
 * 10 công việc Follow-up của đội ngũ Sales:
 * - Minh Tuấn (6 việc: 1 Quá hạn, 3 Hôm nay, 1 Sắp tới, 1 Đã xong)
 * - Lan Anh (2 việc: 1 Quá hạn, 1 Hôm nay)
 * - Hoàng Dũng (2 việc: 1 Sắp tới, 1 Đã xong)
 */
export const MOCK_SALES_TASKS = [
  {
    id: "tsk-1",
    dueDate: "2026-12-15",
    time: "17:00",
    urgent: true,
    isFirstCall: true,
    isNew: false,
    studentName: "Nguyễn Văn Bình",
    phone: "0903.418.920",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    taskType: "Gọi tư vấn lần 1",
    taskText: "Gọi tư vấn lần 1 cho Lead đăng ký từ Facebook Ads (quá hạn hôm qua)",
    actionLabel: "Gọi ngay",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-2",
    dueDate: "2026-12-16",
    time: "14:30",
    urgent: true,
    isFirstCall: true,
    isNew: false,
    studentName: "Lê Hoàng Nam",
    phone: "0909.123.456",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    taskType: "Gọi tư vấn lần 1",
    taskText: "Gọi tư vấn lần 1 & gửi lộ trình học Fullstack React/Laravel",
    actionLabel: "Gọi ngay",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-3",
    dueDate: "2026-12-16",
    time: "16:00",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Phạm Thị Mai",
    phone: "0912.456.789",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    taskType: "Nhắc lịch học thử",
    taskText: "Nhắc lịch tham gia lớp học thử ReactJS 19:00 tối nay",
    actionLabel: "Xác nhận",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-4",
    dueDate: "2026-12-16",
    time: "17:15",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Đỗ Gia Huy",
    phone: "0988.789.012",
    background: "Đã biết cơ bản",
    trackInterest: "Backend Laravel/Node",
    taskType: "Gửi báo giá & học bổng",
    taskText: "Gửi báo giá học phí & chính sách trả góp 0% qua Zalo",
    actionLabel: "Cập nhật",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-5",
    dueDate: "2026-12-17",
    time: "09:30",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Võ Minh Khang",
    phone: "0977.654.321",
    background: "Sinh viên IT",
    trackInterest: "Fullstack Webapp",
    taskType: "Chấm Test & Phỏng vấn",
    taskText: "Gửi kết quả bài test logic & xếp lịch phỏng vấn cùng Mentor",
    actionLabel: "Xác nhận",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-6",
    dueDate: "2026-12-16",
    time: "09:00",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Trần Ngọc Lan",
    phone: "0933.221.889",
    background: "Trái ngành",
    trackInterest: "Frontend ReactJS",
    taskType: "Chăm sóc sau học thử",
    taskText: "Tư vấn chuyển đổi lộ trình từ cơ bản lên Frontend ReactJS",
    actionLabel: "Gọi ngay",
    assigneeId: "sales-tuan",
    assigneeName: "Minh Tuấn",
    status: "done",
    callOutcome: "Đã tư vấn lộ trình - Hẹn học thử",
    note: "Học viên đồng ý tham gia buổi học thử tối thứ 5 lúc 19:00",
    completedAt: "16/12 09:20",
  },
  {
    id: "tsk-7",
    dueDate: "2026-12-15",
    time: "15:30",
    urgent: true,
    isFirstCall: false,
    isNew: false,
    studentName: "Phan Quốc Việt",
    phone: "0908.771.225",
    background: "Đã biết cơ bản",
    trackInterest: "Frontend ReactJS",
    taskType: "Nhắc lịch học thử",
    taskText: "Gọi lại xác nhận tham gia lớp học thử sau lần gọi đầu không nghe máy",
    actionLabel: "Gọi ngay",
    assigneeId: "sales-lan-anh",
    assigneeName: "Lan Anh",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-8",
    dueDate: "2026-12-16",
    time: "15:00",
    urgent: false,
    isFirstCall: true,
    isNew: false,
    studentName: "Bùi Thanh Thảo",
    phone: "0918.334.910",
    background: "Trái ngành",
    trackInterest: "Fullstack Webapp",
    taskType: "Gửi báo giá & học bổng",
    taskText: "Tư vấn lộ trình Fullstack & xét duyệt suất học bổng 10%",
    actionLabel: "Cập nhật",
    assigneeId: "sales-lan-anh",
    assigneeName: "Lan Anh",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-9",
    dueDate: "2026-12-18",
    time: "10:00",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Đặng Minh Quân",
    phone: "0972.812.404",
    background: "Sinh viên IT",
    trackInterest: "Backend Laravel/Node",
    taskType: "Gửi báo giá & học bổng",
    taskText: "Chốt hồ sơ nhập học khóa K35 & hướng dẫn đóng học phí đợt 1",
    actionLabel: "Xác nhận",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "tsk-10",
    dueDate: "2026-12-16",
    time: "10:30",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Trương Mỹ Linh",
    phone: "0944.119.208",
    background: "Đã biết cơ bản",
    trackInterest: "Fullstack Webapp",
    taskType: "Chấm Test & Phỏng vấn",
    taskText: "Xác nhận lịch làm bài test tư duy lập trình đầu vào",
    actionLabel: "Xác nhận",
    assigneeId: "sales-hoang-dung",
    assigneeName: "Hoàng Dũng",
    status: "done",
    callOutcome: "Đã gửi báo giá & ưu đãi học bổng",
    note: "Đã gửi link bài test online, học viên làm tối 16/12",
    completedAt: "16/12 10:42",
  },
];

export const MOCK_MENTOR_TASKS = [
  {
    id: "mtr-1",
    dueDate: "2026-12-16",
    time: "15:30",
    urgent: true,
    isFirstCall: true,
    isNew: false,
    studentName: "Võ Minh Khang",
    phone: "0977.654.321",
    background: "Sinh viên IT",
    trackInterest: "Fullstack Webapp",
    taskType: "Chấm Test & Phỏng vấn",
    taskText: "Chấm bài Test thuật toán & ghi nhận nhận xét xếp lớp",
    actionLabel: "Cập nhật",
    assigneeId: "mentor-hoang-anh",
    assigneeName: "Hoàng Anh",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "mtr-2",
    dueDate: "2026-12-16",
    time: "19:00",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Phạm Thị Mai",
    phone: "0912.456.789",
    background: "Sinh viên IT",
    trackInterest: "Frontend ReactJS",
    taskType: "Nhắc lịch học thử",
    taskText: "Đứng lớp học thử ReactJS & điểm danh đầu giờ",
    actionLabel: "Xác nhận",
    assigneeId: "mentor-hoang-anh",
    assigneeName: "Hoàng Anh",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
  {
    id: "mtr-3",
    dueDate: "2026-12-17",
    time: "20:30",
    urgent: false,
    isFirstCall: false,
    isNew: false,
    studentName: "Nguyễn Trọng Tín",
    phone: "0944.119.208",
    background: "Đã biết cơ bản",
    trackInterest: "Backend Laravel/Node",
    taskType: "Chấm Test & Phỏng vấn",
    taskText: "Phỏng vấn đánh giá kiến thức SQL/API cho lớp nâng cao",
    actionLabel: "Cập nhật",
    assigneeId: "mentor-hoang-anh",
    assigneeName: "Hoàng Anh",
    status: "pending",
    callOutcome: "",
    note: "",
    completedAt: "",
  },
];

export function getTaskBucket(task) {
  if (task.status === "done") {
    return "done";
  }
  if (task.dueDate < TODAY_DATE) {
    return "overdue";
  }
  if (task.dueDate === TODAY_DATE) {
    return "today";
  }
  return "upcoming";
}

export function formatDueDateLabel(dueDate) {
  if (!dueDate) {
    return "";
  }
  if (dueDate === TODAY_DATE) {
    return "Hôm nay (16/12)";
  }
  const [year, month, day] = dueDate.split("-");
  if (!year || !month || !day) {
    return dueDate;
  }
  return `${day}/${month}/${year}`;
}

export function getInitialTasksForRole(roleKey) {
  if (roleKey === "sales") {
    return structuredClone(
      MOCK_SALES_TASKS.filter((task) => task.assigneeId === "sales-tuan")
    );
  }
  if (roleKey === "manager" || roleKey === "admin") {
    return structuredClone(MOCK_SALES_TASKS);
  }
  if (roleKey === "mentor") {
    return structuredClone(MOCK_MENTOR_TASKS);
  }
  return [];
}
