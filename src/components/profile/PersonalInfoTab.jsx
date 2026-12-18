import { useEffect, useMemo, useState } from "react";
import { Lock, RotateCcw, Save } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { ADMIN_ROLE_META, CAMPUS_OPTIONS } from "../../data/mockAdminData";
import { formatVnd } from "../../data/mockLeadsData";

function formatReadOnlyKpi(user) {
  if (!user) {
    return "—";
  }
  if (user.roleKey === "admin" || user.kpiType === "system") {
    return "Điều hành toàn hệ thống";
  }
  if (user.roleKey === "mentor" || user.kpiType === "sessions") {
    return `${Number(user.monthlyKpiTarget || 0)} buổi / tháng`;
  }
  return formatVnd(user.monthlyKpiTarget || 0);
}

export function PersonalInfoTab() {
  const { currentRole, currentUserProfile, updateCurrentProfile } = useRole();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [campus, setCampus] = useState(CAMPUS_OPTIONS[1]);
  const [bio, setBio] = useState("");
  const [zaloSignature, setZaloSignature] = useState("");
  const [errors, setErrors] = useState({});

  const showZaloSignature = currentRole === "sales" || currentRole === "manager";
  const roleLabel = ADMIN_ROLE_META[currentRole]?.label || currentRole;

  useEffect(() => {
    if (!currentUserProfile) {
      return;
    }
    setFullName(currentUserProfile.fullName || "");
    setPhone(currentUserProfile.phone || "");
    setCampus(currentUserProfile.campus || CAMPUS_OPTIONS[1]);
    setBio(currentUserProfile.bio || "");
    setZaloSignature(currentUserProfile.zaloSignature || "");
    setErrors({});
  }, [currentUserProfile]);

  const isDirty = useMemo(() => {
    if (!currentUserProfile) {
      return false;
    }
    return (
      fullName.trim() !== (currentUserProfile.fullName || "").trim() ||
      phone.replace(/\D/g, "") !== (currentUserProfile.phone || "").replace(/\D/g, "") ||
      campus !== (currentUserProfile.campus || CAMPUS_OPTIONS[1]) ||
      bio.trim() !== (currentUserProfile.bio || "").trim() ||
      (showZaloSignature &&
        zaloSignature.trim() !== (currentUserProfile.zaloSignature || "").trim())
    );
  }, [bio, campus, currentUserProfile, fullName, phone, showZaloSignature, zaloSignature]);

  const handleRevert = () => {
    if (!currentUserProfile) {
      return;
    }
    setFullName(currentUserProfile.fullName || "");
    setPhone(currentUserProfile.phone || "");
    setCampus(currentUserProfile.campus || CAMPUS_OPTIONS[1]);
    setBio(currentUserProfile.bio || "");
    setZaloSignature(currentUserProfile.zaloSignature || "");
    setErrors({});
  };

  const validate = () => {
    const nextErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Vui lòng nhập họ và tên tối thiểu 2 ký tự.";
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (!/^0\d{9}$/.test(phoneDigits)) {
      nextErrors.phone = "Số điện thoại Việt Nam cần gồm đúng 10 chữ số và bắt đầu bằng số 0.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    updateCurrentProfile({
      fullName,
      phone,
      campus,
      bio,
      zaloSignature: showZaloSignature ? zaloSignature : currentUserProfile?.zaloSignature || "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-base font-semibold text-slate-900">
          Thông tin cá nhân &amp; Hồ sơ công việc
        </h3>
        <p className="mt-0.5 text-xs font-medium text-slate-500">
          Cập nhật thông tin liên hệ hiển thị trên hệ thống. Các trường phân quyền và chỉ tiêu được khóa bảo vệ.
        </p>
      </div>

      {/* Editable Personal Fields */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-full-name" className="text-xs font-medium text-slate-700">
            Họ và tên <span className="text-red-600">*</span>
          </label>
          <input
            id="profile-full-name"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((prev) => ({ ...prev, fullName: "" }));
            }}
            aria-invalid={Boolean(errors.fullName)}
            className={`h-10 w-full rounded-lg border bg-white px-3 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
              errors.fullName
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
            }`}
          />
          {errors.fullName && (
            <p className="text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-phone" className="text-xs font-medium text-slate-700">
            Số điện thoại <span className="text-red-600">*</span>
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setErrors((prev) => ({ ...prev, phone: "" }));
            }}
            placeholder="0909.123.456"
            aria-invalid={Boolean(errors.phone)}
            className={`h-10 w-full rounded-lg border bg-white px-3 text-sm font-medium text-slate-900 tabular-nums focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
            }`}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-campus" className="text-xs font-medium text-slate-700">
            Cơ sở làm việc
          </label>
          <select
            id="profile-campus"
            value={campus}
            onChange={(e) => setCampus(e.target.value)}
            className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
          >
            {CAMPUS_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-team" className="text-xs font-medium text-slate-700">
            Nhóm / Bộ phận trực thuộc
          </label>
          <input
            id="profile-team"
            type="text"
            readOnly
            disabled
            value={currentUserProfile?.team || "EduCRM"}
            className="h-10 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm font-medium text-slate-600"
          />
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="profile-bio" className="text-xs font-medium text-slate-700">
            Giới thiệu ngắn
          </label>
          <textarea
            id="profile-bio"
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Mô tả ngắn chuyên môn phụ trách và kinh nghiệm đào tạo / tư vấn..."
            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
          />
        </div>

        {showZaloSignature && (
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="profile-zalo-signature" className="text-xs font-medium text-slate-700">
              Chữ ký tin nhắn Zalo
            </label>
            <textarea
              id="profile-zalo-signature"
              rows={2}
              value={zaloSignature}
              onChange={(e) => setZaloSignature(e.target.value)}
              placeholder="Ví dụ: Minh Tuấn — Chuyên viên Tư vấn Lộ trình Webapp | EduCRM..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
            <p className="text-xs text-slate-500">
              Chữ ký tự động gắn vào cuối mẫu tin nhắn gửi lộ trình học và báo giá học phí.
            </p>
          </div>
        )}
      </div>

      {/* Privilege Escalation Guard: Locked Read-Only Sensitive Fields */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Lock className="h-3.5 w-3.5 text-slate-500" strokeWidth={2} aria-hidden="true" />
            <span>Thông tin định danh &amp; phân quyền (Chỉ đọc)</span>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Liên hệ Quản trị viên để thay đổi
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-email-locked" className="text-xs font-medium text-slate-600">
              Email công vụ
            </label>
            <div className="relative">
              <input
                id="profile-email-locked"
                type="email"
                readOnly
                disabled
                value={currentUserProfile?.email || ""}
                className="h-10 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-white/80 pr-9 pl-3 text-sm font-medium text-slate-600"
              />
              <Lock
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-role-locked" className="text-xs font-medium text-slate-600">
              Vai trò hệ thống
            </label>
            <div className="relative">
              <input
                id="profile-role-locked"
                type="text"
                readOnly
                disabled
                value={roleLabel}
                className="h-10 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-white/80 pr-9 pl-3 text-sm font-medium text-slate-600"
              />
              <Lock
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-code-locked" className="text-xs font-medium text-slate-600">
              Mã nhân sự
            </label>
            <div className="relative">
              <input
                id="profile-code-locked"
                type="text"
                readOnly
                disabled
                value={currentUserProfile?.staffCode || "NV-001"}
                className="h-10 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-white/80 pr-9 pl-3 text-sm font-medium text-slate-600 tabular-nums"
              />
              <Lock
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-kpi-locked" className="text-xs font-medium text-slate-600">
              Chỉ tiêu KPI tháng
            </label>
            <div className="relative">
              <input
                id="profile-kpi-locked"
                type="text"
                readOnly
                disabled
                value={formatReadOnlyKpi(currentUserProfile)}
                className="h-10 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-white/80 pr-9 pl-3 text-sm font-medium text-slate-600 tabular-nums"
              />
              <Lock
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-medium text-slate-500">
          {isDirty
            ? "Bạn có thay đổi chưa lưu."
            : "Thông tin hồ sơ đang đồng bộ trên toàn hệ thống."}
        </span>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:gap-2.5">
          <button
            type="button"
            disabled={!isDirty}
            onClick={handleRevert}
            className="inline-flex h-10 enabled:cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Hoàn tác thay đổi</span>
          </button>

          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
          >
            <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Lưu thông tin</span>
          </button>
        </div>
      </div>
    </form>
  );
}
