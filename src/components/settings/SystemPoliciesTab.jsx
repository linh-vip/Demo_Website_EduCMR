import { useEffect, useMemo, useState } from "react";
import {
  Award,
  Building2,
  RotateCcw,
  Save,
  ShieldCheck,
} from "lucide-react";
import { useRole } from "../../context/RoleContext";

function PolicySwitch({ id, checked, onChange, label, description }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
      <div className="min-w-0">
        <label htmlFor={id} className="block cursor-pointer text-sm font-medium text-slate-900">
          {label}
        </label>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] ${
          checked
            ? "border-[#2563EB] bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
            : "border-slate-300 bg-slate-200 hover:bg-slate-300/80"
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
            checked ? "translate-x-5.5" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export function SystemPoliciesTab() {
  const { systemConfig, updateSystemConfig } = useRole();
  const [form, setForm] = useState(() => ({ ...systemConfig }));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({ ...systemConfig });
    setErrors({});
  }, [systemConfig]);

  const isDirty = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(systemConfig),
    [form, systemConfig]
  );

  const validate = () => {
    const nextErrors = {};
    if (
      form.maxSalesScholarship === "" ||
      Number(form.maxSalesScholarship) < 0 ||
      Number(form.maxSalesScholarship) > 50
    ) {
      nextErrors.maxSalesScholarship = "Mức ưu đãi tự duyệt cần nằm trong khoảng 0% – 50%.";
    }
    if (
      form.leadSlaHours === "" ||
      Number(form.leadSlaHours) < 1 ||
      Number(form.leadSlaHours) > 240
    ) {
      nextErrors.leadSlaHours = "Thời gian cảnh báo SLA cần từ 1 đến 240 giờ.";
    }
    if (!form.brandName?.trim()) {
      nextErrors.brandName = "Vui lòng nhập tên hiển thị hệ thống.";
    }
    if (!form.supportEmail?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.supportEmail.trim())) {
      nextErrors.supportEmail = "Email hỗ trợ chưa đúng định dạng.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    updateSystemConfig({
      ...form,
      brandName: form.brandName.trim(),
      hotline: form.hotline.trim(),
      supportEmail: form.supportEmail.trim(),
      headquartersAddress: form.headquartersAddress.trim(),
      defaultTrialMeetingLink: form.defaultTrialMeetingLink.trim(),
    });
  };

  const handleRevert = () => {
    setForm({ ...systemConfig });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Card 1: Chính sách tuyển sinh & Học bổng */}
        <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-[#2563EB]"
            >
              <Award className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Chính sách tuyển sinh &amp; Học bổng
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Quy định ngưỡng duyệt ưu đãi, nhắc SLA và kỳ thanh toán
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-max-scholarship" className="text-xs font-medium text-slate-700">
              Mức ưu đãi tối đa Tư vấn viên được tự duyệt (%)
            </label>
            <input
              id="policy-max-scholarship"
              type="number"
              min={0}
              max={50}
              value={form.maxSalesScholarship}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  maxSalesScholarship: e.target.value === "" ? "" : Number(e.target.value),
                }))
              }
              aria-invalid={Boolean(errors.maxSalesScholarship)}
              className={`h-10 w-full rounded-lg border bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:ring-2 ${
                errors.maxSalesScholarship
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            <p className="text-xs text-slate-500">
              Đề xuất vượt ngưỡng này sẽ tự động chuyển Trưởng phòng / Quản trị viên duyệt.
            </p>
            {errors.maxSalesScholarship && (
              <p className="text-xs font-medium text-red-600">{errors.maxSalesScholarship}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-sla-hours" className="text-xs font-medium text-slate-700">
              Cảnh báo hồ sơ chưa tương tác (giờ)
            </label>
            <input
              id="policy-sla-hours"
              type="number"
              min={1}
              max={240}
              value={form.leadSlaHours}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  leadSlaHours: e.target.value === "" ? "" : Number(e.target.value),
                }))
              }
              aria-invalid={Boolean(errors.leadSlaHours)}
              className={`h-10 w-full rounded-lg border bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:ring-2 ${
                errors.leadSlaHours
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            <p className="text-xs text-slate-500">
              Hồ sơ không có nhật ký chăm sóc quá ngưỡng giờ này sẽ gắn thẻ cảnh báo.
            </p>
            {errors.leadSlaHours && (
              <p className="text-xs font-medium text-red-600">{errors.leadSlaHours}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-installments" className="text-xs font-medium text-slate-700">
              Số đợt trả góp tối đa (0% lãi suất)
            </label>
            <select
              id="policy-installments"
              value={form.maxInstallments}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, maxInstallments: Number(e.target.value) }))
              }
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              <option value={1}>1 đợt (Thanh toán 100%)</option>
              <option value={2}>2 đợt (Chia 60% – 40%)</option>
              <option value={3}>3 đợt (Chia linh hoạt)</option>
            </select>
          </div>
        </section>

        {/* Card 2: Thông tin trung tâm & Kênh tiếp nhận */}
        <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 text-[#0891B2]"
            >
              <Building2 className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Thông tin trung tâm &amp; Kênh tiếp nhận
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Thông tin hiển thị trên phiếu báo giá và lịch học thử trực tuyến
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-brand-name" className="text-xs font-medium text-slate-700">
              Tên hiển thị hệ thống
            </label>
            <input
              id="policy-brand-name"
              type="text"
              value={form.brandName}
              onChange={(e) => setForm((prev) => ({ ...prev, brandName: e.target.value }))}
              aria-invalid={Boolean(errors.brandName)}
              className={`h-10 w-full rounded-lg border bg-white px-3 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                errors.brandName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
              }`}
            />
            {errors.brandName && (
              <p className="text-xs font-medium text-red-600">{errors.brandName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="policy-hotline" className="text-xs font-medium text-slate-700">
                Hotline tuyển sinh
              </label>
              <input
                id="policy-hotline"
                type="text"
                value={form.hotline}
                onChange={(e) => setForm((prev) => ({ ...prev, hotline: e.target.value }))}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="policy-support-email" className="text-xs font-medium text-slate-700">
                Email hỗ trợ
              </label>
              <input
                id="policy-support-email"
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm((prev) => ({ ...prev, supportEmail: e.target.value }))}
                aria-invalid={Boolean(errors.supportEmail)}
                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.supportEmail
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20"
                }`}
              />
              {errors.supportEmail && (
                <p className="text-xs font-medium text-red-600">{errors.supportEmail}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-hq-address" className="text-xs font-medium text-slate-700">
              Địa chỉ cơ sở chính
            </label>
            <input
              id="policy-hq-address"
              type="text"
              value={form.headquartersAddress}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, headquartersAddress: e.target.value }))
              }
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-meeting-link" className="text-xs font-medium text-slate-700">
              Liên kết phòng họp mặc định (Học thử trực tuyến)
            </label>
            <input
              id="policy-meeting-link"
              type="url"
              value={form.defaultTrialMeetingLink}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, defaultTrialMeetingLink: e.target.value }))
              }
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            />
          </div>
        </section>

        {/* Card 3: Cấu hình bảo mật & Lưu vết */}
        <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-pink-200 bg-pink-50 text-[#EC4899]"
            >
              <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Cấu hình bảo mật &amp; Lưu vết
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Kiểm soát thao tác nhạy cảm và chu kỳ lưu trữ nhật ký
              </p>
            </div>
          </div>

          <PolicySwitch
            id="policy-delete-reason"
            checked={Boolean(form.requireDeleteReason)}
            onChange={(val) => setForm((prev) => ({ ...prev, requireDeleteReason: val }))}
            label="Yêu cầu lý do khi xóa hồ sơ"
            description="Bắt buộc nhập lý do xác thực trước khi gỡ hoặc tạm dừng hồ sơ học viên."
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="policy-retention-days" className="text-xs font-medium text-slate-700">
              Thời hạn lưu nhật ký hệ thống
            </label>
            <select
              id="policy-retention-days"
              value={form.auditRetentionDays}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, auditRetentionDays: Number(e.target.value) }))
              }
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 tabular-nums focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              <option value={90}>90 ngày</option>
              <option value={180}>180 ngày</option>
              <option value={365}>365 ngày</option>
            </select>
          </div>

          <PolicySwitch
            id="policy-alert-scholarship"
            checked={Boolean(form.alertOverLimitScholarship)}
            onChange={(val) =>
              setForm((prev) => ({ ...prev, alertOverLimitScholarship: val }))
            }
            label="Cảnh báo duyệt học bổng vượt khung"
            description="Gửi thông báo ngay cho Quản trị viên và Trưởng phòng khi phát sinh đề xuất vượt trần."
          />
        </section>
      </div>

      {/* Save Bar */}
      <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs font-medium text-slate-600">
          {isDirty ? (
            <span className="font-semibold text-amber-700">
              Có thay đổi chưa được lưu — nhấn Lưu cấu hình để áp dụng toàn hệ thống.
            </span>
          ) : (
            <span>Tất cả thiết lập chính sách đang đồng bộ trên toàn hệ thống.</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isDirty && (
            <button
              type="button"
              onClick={handleRevert}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Hoàn tác</span>
            </button>
          )}
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
          >
            <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Lưu cấu hình hệ thống</span>
          </button>
        </div>
      </section>
    </form>
  );
}
