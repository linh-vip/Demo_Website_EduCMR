import { useMemo, useRef } from "react";
import { Camera, MapPin, ShieldCheck, Trash2 } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { ADMIN_ROLE_META, getAdminUserInitials } from "../../data/mockAdminData";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

export function ProfileHeaderCard() {
  const {
    currentRole,
    activeRoleData,
    currentUserProfile,
    users,
    auditLogs,
    updateCurrentProfile,
    showToast,
  } = useRole();

  const fileInputRef = useRef(null);

  const roleMeta = ADMIN_ROLE_META[currentRole] || ADMIN_ROLE_META.sales;
  const displayName = currentUserProfile?.fullName || activeRoleData.userName;
  const initials = getAdminUserInitials(displayName);
  const avatarUrl = currentUserProfile?.avatarUrl || "";
  const isActive = (currentUserProfile?.status || "active") === "active";

  const quickMetrics = useMemo(() => {
    if (currentRole === "sales") {
      return [
        {
          label: "Doanh số tháng hiện tại",
          value: activeRoleData.kpi?.revenueValue || "0 đ",
          toneClass: "text-[#2563EB]",
        },
        {
          label: "Tỷ lệ hoàn thành KPI",
          value: `${activeRoleData.kpi?.revenueProgress ?? 0}%`,
          toneClass: "text-[#0891B2]",
        },
      ];
    }

    if (currentRole === "manager") {
      const teamCount = users.filter((u) => u.roleKey === "sales").length;
      const pendingApprovals = (activeRoleData.leads || []).filter(
        (lead) => lead.scholarshipStatus === "pending"
      ).length;
      return [
        {
          label: "Quy mô đội ngũ",
          value: `${teamCount} tư vấn viên`,
          toneClass: "text-[#2563EB]",
        },
        {
          label: "Hồ sơ chờ duyệt học bổng",
          value: `${pendingApprovals} hồ sơ`,
          toneClass: pendingApprovals > 0 ? "text-[#EC4899]" : "text-[#0891B2]",
        },
      ];
    }

    if (currentRole === "mentor") {
      const pendingTests = (activeRoleData.trials || []).filter(
        (trial) => !trial.assessment?.graded
      ).length;
      const assignedClasses = (activeRoleData.classes || []).filter(
        (cls) => cls.mentorName === displayName
      ).length;
      return [
        {
          label: "Bài kiểm tra chờ chấm",
          value: `${pendingTests} bài`,
          toneClass: pendingTests > 0 ? "text-[#EC4899]" : "text-[#0891B2]",
        },
        {
          label: "Số lớp phụ trách",
          value: `${assignedClasses} lớp`,
          toneClass: "text-[#2563EB]",
        },
      ];
    }

    const activeUsersCount = users.filter((u) => u.status === "active").length;
    const todayEventsCount = auditLogs.filter((log) =>
      String(log.timestamp || "").startsWith("16/12/2026")
    ).length;
    return [
      {
        label: "Tài khoản đang hoạt động",
        value: `${activeUsersCount} / ${users.length}`,
        toneClass: "text-[#2563EB]",
      },
      {
        label: "Sự kiện hệ thống hôm nay",
        value: `${todayEventsCount} sự kiện`,
        toneClass: "text-[#EC4899]",
      },
    ];
  }, [
    activeRoleData.classes,
    activeRoleData.kpi?.revenueProgress,
    activeRoleData.kpi?.revenueValue,
    activeRoleData.leads,
    activeRoleData.trials,
    auditLogs,
    currentRole,
    displayName,
    users,
  ]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      showToast(
        "Định dạng ảnh chưa hợp lệ",
        "Vui lòng chọn tệp ảnh định dạng JPG, PNG hoặc WebP.",
        "info"
      );
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      showToast(
        "Dung lượng ảnh vượt quá 2MB",
        "Vui lòng chọn ảnh đại diện có kích thước nhỏ hơn hoặc bằng 2MB.",
        "info"
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateCurrentProfile({
          avatarUrl: reader.result,
          auditAction: "Cập nhật ảnh đại diện",
          auditDetail: "Tải lên ảnh đại diện cá nhân mới.",
          toastTitle: "Đã cập nhật ảnh đại diện",
          toastMessage: "Ảnh đại diện mới đã được đồng bộ lên thanh tài khoản.",
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    if (!avatarUrl) {
      return;
    }
    updateCurrentProfile({
      avatarUrl: "",
      auditAction: "Gỡ ảnh đại diện",
      auditDetail: "Khôi phục hiển thị chữ cái đầu trên ảnh đại diện.",
      toastTitle: "Đã gỡ ảnh đại diện",
      toastMessage: "Ảnh đại diện đã chuyển về chữ cái viết tắt.",
    });
  };

  return (
    <section
      aria-label="Tổng quan hồ sơ cá nhân"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Brand Banner */}
      <div className="relative h-24 bg-gradient-to-r from-[#2563EB] via-[#0284C7] to-[#06B6D4]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#EC4899]"
        />
      </div>

      {/* Main Profile Summary */}
      <div className="px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Avatar + Upload Camera Button */}
            <div className="relative z-10 -mt-12 inline-flex w-fit shrink-0 sm:-mt-14">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={`Ảnh đại diện của ${displayName}`}
                  className="h-22 w-22 rounded-full border-4 border-white bg-white object-cover shadow-md"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-22 w-22 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-2xl font-bold text-white shadow-md"
                >
                  {initials}
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Chọn ảnh đại diện định dạng JPG, PNG hoặc WebP tối đa 2MB"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Tải ảnh đại diện (JPG, PNG, WebP ≤ 2MB)"
                aria-label="Tải ảnh đại diện mới"
                className="absolute right-0 bottom-0 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#0F172A] text-white shadow-sm transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.95]"
              >
                <Camera className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>

            {/* Name, Role, Campus, Status */}
            <div className="min-w-0 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {displayName}
                </h2>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${roleMeta.badgeClass}`}
                >
                  {roleMeta.label}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    isActive
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-300 bg-slate-100 text-slate-600"
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  <span>{isActive ? "Đang hoạt động" : "Đã khóa"}</span>
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <span>{currentUserProfile?.campus || "Cơ sở Quận 1 - TP.HCM"}</span>
                </span>
                <span className="tabular-nums">
                  Mã nhân sự: <strong className="text-slate-700">{currentUserProfile?.staffCode || "NV-001"}</strong>
                </span>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#EC4899] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <Trash2 className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    <span>Gỡ ảnh</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 2 Role-Specific Quick Metrics */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:min-w-[340px]">
            {quickMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
              >
                <div className="text-xs font-medium text-slate-500">{metric.label}</div>
                <div
                  className={`mt-0.5 text-lg font-bold tracking-tight tabular-nums ${metric.toneClass}`}
                >
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
