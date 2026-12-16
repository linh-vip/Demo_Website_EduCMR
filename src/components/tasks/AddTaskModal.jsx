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
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="add-task-title" className="text-[15.5px] font-bold text-slate-900">
              Tạo mới Lịch nhắc Follow-up
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              Lịch nhắc mới sẽ được thêm trực tiếp vào danh sách công việc cần xử lý.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]" noValidate>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-student-name" className="text-[12.5px] font-semibold text-slate-900">
                Họ tên học viên <span className="text-red-600">*</span>
              </label>
              <input
                ref={nameRef}
                id="task-student-name"
                type="text"
                value={form.studentName}
                onChange={handleChange("studentName")}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
                  errors.studentName
                    ? "border-red-600 focus-visible:ring-red-600/15"
                    : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/15"
                }`}
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.studentName || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-student-phone" className="text-[12.5px] font-semibold text-slate-900">
                Số điện thoại <span className="text-red-600">*</span>
              </label>
              <input
                id="task-student-phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="Ví dụ: 0905.112.334"
                className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
                  errors.phone
                    ? "border-red-600 focus-visible:ring-red-600/15"
                    : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/15"
                }`}
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.phone || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-background" className="text-[12.5px] font-semibold text-slate-900">
                Nền tảng đầu vào
              </label>
              <select
                id="task-background"
                value={form.background}
                onChange={handleChange("background")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="Trái ngành">Trái ngành</option>
                <option value="Sinh viên IT">Sinh viên IT</option>
                <option value="Đã biết cơ bản">Đã biết cơ bản</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-track" className="text-[12.5px] font-semibold text-slate-900">
                Mảng công nghệ quan tâm
              </label>
              <select
                id="task-track"
                value={form.trackInterest}
                onChange={handleChange("trackInterest")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="Fullstack Webapp">Fullstack Webapp</option>
                <option value="Frontend ReactJS">Frontend ReactJS</option>
                <option value="Backend Laravel/Node">Backend Laravel/Node</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-type" className="text-[12.5px] font-semibold text-slate-900">
                Loại nghiệp vụ
              </label>
              <select
                id="task-type"
                value={form.taskType}
                onChange={handleChange("taskType")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                {TASK_TYPE_OPTIONS.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-priority" className="text-[12.5px] font-semibold text-slate-900">
                Mức độ ưu tiên
              </label>
              <select
                id="task-priority"
                value={form.priority}
                onChange={handleChange("priority")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="normal">Bình thường</option>
                <option value="urgent">Gấp (Ưu tiên cao)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-due-date" className="text-[12.5px] font-semibold text-slate-900">
                Ngày hẹn <span className="text-red-600">*</span>
              </label>
              <input
                id="task-due-date"
                type="date"
                value={form.dueDate}
                onChange={handleChange("dueDate")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.dueDate || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-due-time" className="text-[12.5px] font-semibold text-slate-900">
                Giờ hẹn <span className="text-red-600">*</span>
              </label>
              <input
                id="task-due-time"
                type="time"
                value={form.time}
                onChange={handleChange("time")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.time || ""}
              </span>
            </div>
          </div>

          {showAssigneeSelect && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-assignee" className="text-[12.5px] font-semibold text-slate-900">
                Nhân viên phụ trách
              </label>
              <select
                id="task-assignee"
                value={form.assigneeId}
                onChange={handleChange("assigneeId")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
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
            <label htmlFor="task-text" className="text-[12.5px] font-semibold text-slate-900">
              Nội dung công việc <span className="text-red-600">*</span>
            </label>
            <input
              id="task-text"
              type="text"
              value={form.taskText}
              onChange={handleChange("taskText")}
              className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
                errors.taskText
                  ? "border-red-600 focus-visible:ring-red-600/15"
                  : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/15"
              }`}
            />
            <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
              {errors.taskText || ""}
            </span>
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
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
