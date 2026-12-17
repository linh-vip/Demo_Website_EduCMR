import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import {
  SALES_TEAM_MEMBERS,
  TASK_TYPE_OPTIONS,
  TODAY_DATE,
} from "../../data/mockTasksData";

const INITIAL_TASK_FORM = {
  studentName: "",
  phone: "",
  background: "Trái ngành",
  trackInterest: "Fullstack Webapp",
  taskType: "Gọi tư vấn lần 1",
  dueDate: TODAY_DATE,
  time: "15:30",
  priority: "normal",
  taskText: "Gọi tư vấn lộ trình & gửi thông tin học bổng",
  assigneeId: "sales-tuan",
};

export function AddTaskModal({ isOpen, showAssigneeSelect, onClose, onConfirm }) {
  const [form, setForm] = useState(INITIAL_TASK_FORM);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    setForm(INITIAL_TASK_FORM);
    setErrors({});

    const frame = window.requestAnimationFrame(() => {
      nameRef.current?.focus();
    });
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const phoneDigits = form.phone.replace(/\D/g, "");

    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = "Vui lòng nhập họ tên học viên.";
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      nextErrors.phone = "Số điện thoại cần từ 9 đến 11 chữ số.";
    }
    if (!form.dueDate) {
      nextErrors.dueDate = "Vui lòng chọn ngày hẹn.";
    }
    if (!form.time) {
      nextErrors.time = "Vui lòng chọn giờ hẹn.";
    }
    if (form.taskText.trim().length < 3) {
      nextErrors.taskText = "Vui lòng nhập nội dung công việc.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onConfirm(form);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-task-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="add-task-title" className="text-base font-semibold text-slate-800">
              Tạo mới Lịch nhắc Follow-up
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Lịch nhắc mới sẽ được thêm trực tiếp vào danh sách công việc cần xử lý.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-student-name" className="text-xs font-medium text-slate-700">
                Họ tên học viên <span className="text-red-600">*</span>
              </label>
              <input
                ref={nameRef}
                id="task-student-name"
                type="text"
                value={form.studentName}
                onChange={handleChange("studentName")}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.studentName
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              <span className="min-h-4 text-xs font-medium text-red-600" aria-live="polite">
                {errors.studentName || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-student-phone" className="text-xs font-medium text-slate-700">
                Số điện thoại <span className="text-red-600">*</span>
              </label>
              <input
                id="task-student-phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="Ví dụ: 0905.112.334"
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              <span className="min-h-4 text-xs font-medium text-red-600" aria-live="polite">
                {errors.phone || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-background" className="text-xs font-medium text-slate-700">
                Nền tảng đầu vào
              </label>
              <select
                id="task-background"
                value={form.background}
                onChange={handleChange("background")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                <option value="Trái ngành">Trái ngành</option>
                <option value="Sinh viên IT">Sinh viên IT</option>
                <option value="Đã biết cơ bản">Đã biết cơ bản</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-track" className="text-xs font-medium text-slate-700">
                Mảng công nghệ quan tâm
              </label>
              <select
                id="task-track"
                value={form.trackInterest}
                onChange={handleChange("trackInterest")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                <option value="Fullstack Webapp">Fullstack Webapp</option>
                <option value="Frontend ReactJS">Frontend ReactJS</option>
                <option value="Backend Laravel/Node">Backend Laravel/Node</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-type" className="text-xs font-medium text-slate-700">
                Loại nghiệp vụ
              </label>
              <select
                id="task-type"
                value={form.taskType}
                onChange={handleChange("taskType")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                {TASK_TYPE_OPTIONS.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-priority" className="text-xs font-medium text-slate-700">
                Mức độ ưu tiên
              </label>
              <select
                id="task-priority"
                value={form.priority}
                onChange={handleChange("priority")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                <option value="normal">Bình thường</option>
                <option value="urgent">Gấp (Ưu tiên cao)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-due-date" className="text-xs font-medium text-slate-700">
                Ngày hẹn <span className="text-red-600">*</span>
              </label>
              <input
                id="task-due-date"
                type="date"
                value={form.dueDate}
                onChange={handleChange("dueDate")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
              <span className="min-h-4 text-xs font-medium text-red-600" aria-live="polite">
                {errors.dueDate || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-due-time" className="text-xs font-medium text-slate-700">
                Giờ hẹn <span className="text-red-600">*</span>
              </label>
              <input
                id="task-due-time"
                type="time"
                value={form.time}
                onChange={handleChange("time")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
              <span className="min-h-4 text-xs font-medium text-red-600" aria-live="polite">
                {errors.time || ""}
              </span>
            </div>
          </div>

          {showAssigneeSelect && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-assignee" className="text-xs font-medium text-slate-700">
                Nhân viên phụ trách
              </label>
              <select
                id="task-assignee"
                value={form.assigneeId}
                onChange={handleChange("assigneeId")}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                {SALES_TEAM_MEMBERS.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="task-text" className="text-xs font-medium text-slate-700">
              Nội dung công việc <span className="text-red-600">*</span>
            </label>
            <input
              id="task-text"
              type="text"
              value={form.taskText}
              onChange={handleChange("taskText")}
              className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.taskText
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            <span className="min-h-4 text-xs font-medium text-red-600" aria-live="polite">
              {errors.taskText || ""}
            </span>
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto"
            >
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Tạo lịch nhắc</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
