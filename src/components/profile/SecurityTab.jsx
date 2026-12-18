import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  KeyRound,
  Laptop,
  LogOut,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useRole } from "../../context/RoleContext";

function evaluatePasswordStrength(password) {
  if (!password) {
    return { level: 0, label: "", barClass: "bg-slate-200", textClass: "text-slate-500" };
  }
  const hasLetter = /[A-Za-z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecialOrUpper = /[A-Z]/.test(password) && /[^A-Za-z0-9]/.test(password);

  if (password.length >= 10 && hasLetter && hasDigit && hasSpecialOrUpper) {
    return {
      level: 3,
      label: "Mạnh",
      barClass: "bg-emerald-500",
      textClass: "text-emerald-700",
    };
  }
  if (password.length >= 8 && hasLetter && hasDigit) {
    return {
      level: 2,
      label: "Trung bình",
      barClass: "bg-amber-500",
      textClass: "text-amber-700",
    };
  }
  return {
    level: 1,
    label: "Yếu",
    barClass: "bg-[#EC4899]",
    textClass: "text-[#EC4899]",
  };
}

function PasswordInputField({
  id,
  label,
  value,
  onChange,
  visible,
  onToggleVisible,
  error,
  placeholder,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-slate-700">
        {label} <span className="text-red-600">*</span>
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          aria-invalid={Boolean(error)}
          className={`h-10 w-full rounded-lg border bg-white pr-10 pl-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
          }`}
        />
        <button
          type="button"
          onClick={onToggleVisible}
          aria-label={visible ? `Ẩn ${label.toLowerCase()}` : `Hiện ${label.toLowerCase()}`}
          className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function SecurityTab() {
  const {
    currentUserProfile,
    changeCurrentPassword,
    toggleCurrentTwoFactor,
    revokeCurrentSession,
  } = useRole();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const strength = useMemo(() => evaluatePasswordStrength(newPassword), [newPassword]);
  const twoFactorEnabled = Boolean(currentUserProfile?.twoFactorEnabled);
  const activeSessions = currentUserProfile?.activeSessions || [];

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!currentPassword.trim()) {
      nextErrors.currentPassword = "Vui lòng nhập mật khẩu hiện tại.";
    }
    if (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
      nextErrors.newPassword = "Mật khẩu mới cần tối thiểu 8 ký tự, bao gồm cả chữ và số.";
    } else if (newPassword === currentPassword) {
      nextErrors.newPassword = "Mật khẩu mới phải khác mật khẩu hiện tại.";
    }
    if (!confirmPassword || confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Xác nhận mật khẩu chưa khớp với mật khẩu mới.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const updated = changeCurrentPassword({ currentPassword, newPassword });
    if (updated) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setErrors({});
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Password Change Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-[#2563EB]"
          >
            <KeyRound className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Đổi mật khẩu</h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Sử dụng tối thiểu 8 ký tự kết hợp chữ cái và chữ số để bảo vệ tài khoản.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} noValidate className="mt-4 flex flex-col gap-4">
          <PasswordInputField
            id="sec-current-pw"
            label="Mật khẩu hiện tại"
            value={currentPassword}
            onChange={(val) => {
              setCurrentPassword(val);
              setErrors((prev) => ({ ...prev, currentPassword: "" }));
            }}
            visible={showCurrent}
            onToggleVisible={() => setShowCurrent((prev) => !prev)}
            error={errors.currentPassword}
            placeholder="Nhập mật khẩu hiện tại"
          />

          <div className="flex flex-col gap-2">
            <PasswordInputField
              id="sec-new-pw"
              label="Mật khẩu mới"
              value={newPassword}
              onChange={(val) => {
                setNewPassword(val);
                setErrors((prev) => ({ ...prev, newPassword: "" }));
              }}
              visible={showNew}
              onToggleVisible={() => setShowNew((prev) => !prev)}
              error={errors.newPassword}
              placeholder="Tối thiểu 8 ký tự gồm chữ và số"
            />

            {/* 3-Level Password Strength Meter */}
            <div className="flex flex-col gap-1">
              <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 rounded-full transition-colors duration-150 ${
                      strength.level >= step ? strength.barClass : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-500">Độ mạnh mật khẩu</span>
                <span className={strength.textClass}>
                  {strength.label || "Chưa nhập"}
                </span>
              </div>
            </div>
          </div>

          <PasswordInputField
            id="sec-confirm-pw"
            label="Xác nhận mật khẩu mới"
            value={confirmPassword}
            onChange={(val) => {
              setConfirmPassword(val);
              setErrors((prev) => ({ ...prev, confirmPassword: "" }));
            }}
            visible={showConfirm}
            onToggleVisible={() => setShowConfirm((prev) => !prev)}
            error={errors.confirmPassword}
            placeholder="Nhập lại mật khẩu mới"
          />

          <div className="flex justify-end border-t border-slate-100 pt-3">
            <button
              type="submit"
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
            >
              <KeyRound className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Cập nhật mật khẩu</span>
            </button>
          </div>
        </form>
      </section>

      {/* Right Column: 2FA + Active Sessions */}
      <div className="flex flex-col gap-5 lg:col-span-6">
        {/* 2FA Toggle Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 text-[#0891B2]"
              >
                <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Xác thực 2 lớp (2FA)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Yêu cầu mã xác thực bổ sung khi đăng nhập từ trình duyệt hoặc thiết bị mới nhằm bảo vệ dữ liệu học viên.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={twoFactorEnabled}
              aria-label="Bật hoặc tắt xác thực 2 lớp (2FA)"
              onClick={() => toggleCurrentTwoFactor(!twoFactorEnabled)}
              className={`relative mt-1 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] ${
                twoFactorEnabled
                  ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                  : "border-slate-300 bg-slate-200 hover:bg-slate-300/80"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
                  twoFactorEnabled ? "translate-x-5.5" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="mt-3.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-600">
            Trạng thái hiện tại:{" "}
            <strong className={twoFactorEnabled ? "text-emerald-700" : "text-slate-800"}>
              {twoFactorEnabled ? "Đang bật lớp bảo vệ 2FA" : "Chưa kích hoạt 2FA"}
            </strong>
          </div>
        </section>

        {/* Active Sessions Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3.5">
            <h3 className="text-base font-semibold text-slate-900">
              Thiết bị đang đăng nhập
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Kiểm soát các phiên trình duyệt đang kết nối với tài khoản của bạn.
            </p>
          </div>

          <ul className="mt-3.5 flex flex-col gap-3">
            {activeSessions.map((session) => {
              const isMobile = session.deviceName.toLowerCase().includes("android") ||
                session.deviceName.toLowerCase().includes("ios");
              const DeviceIcon = isMobile ? Smartphone : Laptop;

              return (
                <li
                  key={session.id}
                  className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
                    >
                      <DeviceIcon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {session.deviceName}
                        </span>
                        {session.isCurrent && (
                          <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[11px] font-semibold text-[#0891B2]">
                            Phiên hiện tại
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {session.location}
                      </p>
                      <p className="text-xs font-medium text-slate-400 tabular-nums">
                        Hoạt động: {session.lastActive}
                      </p>
                    </div>
                  </div>

                  {!session.isCurrent && (
                    <button
                      type="button"
                      onClick={() => revokeCurrentSession(session.id)}
                      className="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-pink-200 bg-pink-50/80 px-3 text-xs font-medium text-[#EC4899] transition-colors hover:bg-[#EC4899] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] active:scale-[0.97]"
                    >
                      <LogOut className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Đăng xuất thiết bị</span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
