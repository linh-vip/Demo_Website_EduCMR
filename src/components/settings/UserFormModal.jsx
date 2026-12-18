import { useEffect, useRef, useState } from "react";
import { UserPlus, UserCog, X } from "lucide-react";
import { ADMIN_ROLE_OPTIONS, CAMPUS_OPTIONS } from "../../data/mockAdminData";

const DEFAULT_FORM = {
  fullName: "",
  email: "",
  phone: "",
  roleKey: "sales",
  monthlyKpiTarget: 140000000,
  campus: CAMPUS_OPTIONS[1],
  team: "Nhóm Tư vấn Webapp A",
  status: "active",
};

export function UserFormModal({ isOpen, editingUser, onClose, onSave }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    if (editingUser) {
      setForm({
        id: editingUser.id,
        fullName: editingUser.fullName || "",
        email: editingUser.email || "",
        phone: editingUser.phone || "",
        roleKey: editingUser.roleKey || "sales",
        monthlyKpiTarget: editingUser.monthlyKpiTarget ?? 0,
        campus: editingUser.campus || CAMPUS_OPTIONS[1],
        team: editingUser.team || "",
        status: editingUser.status || "active",
        lastLoginAt: editingUser.lastLoginAt,
        isCurrentAdmin: Boolean(editingUser.isCurrentAdmin),
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});

    const frame = window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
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
  }, [isOpen, editingUser, onClose]);

  if (!isOpen) {
    return null;
  }

  const isEdit = Boolean(editingUser);
  const isRevenueKpi = form.roleKey === "sales" || form.roleKey === "manager";
  const isMentorKpi = form.roleKey === "mentor";

  const handleRoleChange = (nextRole) => {
    setForm((prev) => {
      let nextKpi = prev.monthlyKpiTarget;
      let nextCampus = prev.campus;
      let nextTeam = prev.team;

      if (!isEdit) {
        if (nextRole === "sales") {
          nextKpi = 140000000;
          nextTeam = "Nhóm Tư vấn Webapp A";
        } else if (nextRole === "manager") {
          nextKpi = 700000000;
          nextTeam = "Phòng Tuyển sinh";
        } else if (nextRole === "mentor") {
          nextKpi = 20;
          nextTeam = "Hội đồng Chuyên môn Webapp";
        } else {
          nextKpi = 0;
          nextCampus = CAMPUS_OPTIONS[0];
          nextTeam = "Ban Giám đốc & Vận hành";
        }
      } else if (nextRole === "admin") {
        nextKpi = 0;
      }

      return {
        ...prev,
        roleKey: nextRole,
        monthlyKpiTarget: nextKpi,
        campus: nextCampus,
        team: nextTeam,
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Vui lòng nhập họ và tên nhân sự.";
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = "Vui lòng nhập địa chỉ email hợp lệ.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      nextErrors.phone = "Số điện thoại cần gồm 9–11 chữ số.";
    }
    if (form.roleKey !== "admin" && Number(form.monthlyKpiTarget) < 0) {
      nextErrors.monthlyKpiTarget = "Chỉ tiêu KPI không thể nhỏ hơn 0.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    const saved = onSave(form);
    if (saved !== false) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-form-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]"
            >
              {isEdit ? (
                <UserCog className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <UserPlus className="h-5 w-5" strokeWidth={1.75} />
              )}
            </span>
            <div>
              <h2 id="user-form-modal-title" className="text-base font-semibold text-slate-900">
                {isEdit ? "Chỉnh sửa tài khoản nhân sự" : "Thêm tài khoản nhân sự mới"}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {isEdit
                  ? "Cập nhật thông tin liên hệ, vai trò và chỉ tiêu KPI tháng"
                  : "Cấp tài khoản làm việc và phân công cơ sở trực thuộc"}
              </p>
            </div>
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

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="user-full-name" className="text-xs font-medium text-slate-700">
              Họ và tên <span className="text-red-600">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="user-full-name"
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
              placeholder="Ví dụ: Nguyễn Minh Khôi"
              aria-invalid={Boolean(errors.fullName)}
              className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.fullName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs font-medium text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-email" className="text-xs font-medium text-slate-700">
                Email công việc <span className="text-red-600">*</span>
              </label>
              <input
                id="user-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="ten.ho@educrm.vn"
                aria-invalid={Boolean(errors.email)}
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              {errors.email && (
                <p className="text-xs font-medium text-red-600">{errors.email}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-phone" className="text-xs font-medium text-slate-700">
                Số điện thoại <span className="text-red-600">*</span>
              </label>
              <input
                id="user-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="0909 123 456"
                aria-invalid={Boolean(errors.phone)}
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              {errors.phone && (
                <p className="text-xs font-medium text-red-600">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-role" className="text-xs font-medium text-slate-700">
                Vai trò hệ thống
              </label>
              <select
                id="user-role"
                value={form.roleKey}
                disabled={Boolean(form.isCurrentAdmin)}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="h-10 w-full enabled:cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
              >
                {ADMIN_ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {form.isCurrentAdmin && (
                <p className="text-xs font-medium text-slate-500">
                  Không thể hạ vai trò của tài khoản Quản trị viên đang đăng nhập.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-kpi-target" className="text-xs font-medium text-slate-700">
                {isRevenueKpi
                  ? "Chỉ tiêu KPI tháng (VNĐ)"
                  : isMentorKpi
                    ? "Chỉ tiêu buổi học thử / Test (Tháng)"
                    : "Chỉ tiêu KPI tháng"}
              </label>
              <input
                id="user-kpi-target"
                type="number"
                min={0}
                step={isRevenueKpi ? 1000000 : 1}
                disabled={form.roleKey === "admin"}
                value={form.monthlyKpiTarget}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    monthlyKpiTarget: Number(e.target.value),
                  }))
                }
                aria-invalid={Boolean(errors.monthlyKpiTarget)}
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${
                  errors.monthlyKpiTarget
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              {errors.monthlyKpiTarget && (
                <p className="text-xs font-medium text-red-600">{errors.monthlyKpiTarget}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-campus" className="text-xs font-medium text-slate-700">
                Cơ sở làm việc
              </label>
              <select
                id="user-campus"
                value={form.campus}
                onChange={(e) => setForm((prev) => ({ ...prev, campus: e.target.value }))}
                className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              >
                {CAMPUS_OPTIONS.map((campus) => (
                  <option key={campus} value={campus}>
                    {campus}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-team" className="text-xs font-medium text-slate-700">
                Nhóm / Bộ phận
              </label>
              <input
                id="user-team"
                type="text"
                value={form.team}
                onChange={(e) => setForm((prev) => ({ ...prev, team: e.target.value }))}
                placeholder="Ví dụ: Nhóm Tư vấn Webapp A"
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto"
            >
              <span>{isEdit ? "Lưu thay đổi" : "Tạo tài khoản"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
