import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useRole } from "../../context/RoleContext";

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  background: "Trái ngành",
  track: "Fullstack Webapp",
  appointmentTime: "15:00",
  priority: "urgent",
  taskNote: "Gọi tư vấn lần 1 & gửi lộ trình học Webapp",
};

export function AddLeadModal() {
  const { isAddLeadModalOpen, closeAddLeadModal, addLead } = useRole();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isAddLeadModalOpen) {
      setForm(INITIAL_FORM);
      setErrors({});
      const frame = window.requestAnimationFrame(() => {
        nameInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isAddLeadModalOpen]);

  useEffect(() => {
    if (!isAddLeadModalOpen) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAddLeadModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isAddLeadModalOpen, closeAddLeadModal]);

  if (!isAddLeadModalOpen) {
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

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Vui lòng nhập họ tên học viên.";
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      nextErrors.phone = "Số điện thoại cần từ 9 đến 11 chữ số.";
    }
    if (!form.appointmentTime) {
      nextErrors.appointmentTime = "Vui lòng chọn giờ hẹn.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    addLead(form);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-lead-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeAddLeadModal();
        }
      }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-[18px] py-4">
          <div>
            <h2 id="add-lead-title" className="text-[15.5px] font-bold text-slate-900">
              Thêm Lead mới &amp; Đặt lịch Follow-up
            </h2>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              Lead mới sẽ tự động thêm vào danh sách ưu tiên hôm nay.
            </p>
          </div>
          <button
            type="button"
            onClick={closeAddLeadModal}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:h-8 lg:w-8"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 p-[18px]" noValidate>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-name" className="text-[12.5px] font-semibold text-slate-900">
                Họ tên học viên <span className="text-red-600">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="lead-name"
                type="text"
                value={form.fullName}
                onChange={handleChange("fullName")}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
                  errors.fullName
                    ? "border-red-600 focus-visible:ring-red-600/15"
                    : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/15"
                }`}
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.fullName || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-phone" className="text-[12.5px] font-semibold text-slate-900">
                Số điện thoại <span className="text-red-600">*</span>
              </label>
              <input
                id="lead-phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="Ví dụ: 0905.112.334"
                className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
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
              <label htmlFor="lead-background" className="text-[12.5px] font-semibold text-slate-900">
                Nền tảng đầu vào
              </label>
              <select
                id="lead-background"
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
              <label htmlFor="lead-track" className="text-[12.5px] font-semibold text-slate-900">
                Mảng công nghệ quan tâm
              </label>
              <select
                id="lead-track"
                value={form.track}
                onChange={handleChange("track")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="Fullstack Webapp">Fullstack Webapp</option>
                <option value="Frontend ReactJS">Frontend ReactJS</option>
                <option value="Backend Laravel/Node">Backend Laravel/Node</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-time" className="text-[12.5px] font-semibold text-slate-900">
                Giờ hẹn hôm nay <span className="text-red-600">*</span>
              </label>
              <input
                id="lead-time"
                type="time"
                value={form.appointmentTime}
                onChange={handleChange("appointmentTime")}
                className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-[3px] lg:min-h-[38px] lg:text-[13px] ${
                  errors.appointmentTime
                    ? "border-red-600 focus-visible:ring-red-600/15"
                    : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/15"
                }`}
              />
              <span className="min-h-4 text-[11.5px] font-medium text-red-600" aria-live="polite">
                {errors.appointmentTime || ""}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-priority" className="text-[12.5px] font-semibold text-slate-900">
                Mức độ ưu tiên
              </label>
              <select
                id="lead-priority"
                value={form.priority}
                onChange={handleChange("priority")}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
              >
                <option value="urgent">Gấp (Chưa gọi lần 1)</option>
                <option value="normal">Bình thường</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-task-note" className="text-[12.5px] font-semibold text-slate-900">
              Nội dung cần xử lý
            </label>
            <input
              id="lead-task-note"
              type="text"
              value={form.taskNote}
              onChange={handleChange("taskNote")}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/15 lg:min-h-[38px] lg:text-[13px]"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1.5 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={closeAddLeadModal}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto lg:min-h-9 lg:text-[13px]"
            >
              Lưu Lead &amp; Tạo lịch nhắc
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
