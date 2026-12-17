import { useMemo, useState } from "react";
import {
  Activity,
  Award,
  FileClock,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Users,
} from "lucide-react";
import { AuditLogTab } from "../components/settings/AuditLogTab";
import { PermissionsMatrixTab } from "../components/settings/PermissionsMatrixTab";
import { SystemPoliciesTab } from "../components/settings/SystemPoliciesTab";
import { UserManagementTab } from "../components/settings/UserManagementTab";
import { useRole } from "../context/RoleContext";

const SETTINGS_TABS = [
  { id: "users", label: "Tài khoản nhân sự", icon: Users },
  { id: "permissions", label: "Ma trận phân quyền", icon: ShieldCheck },
  { id: "policies", label: "Chính sách & Cấu hình", icon: SlidersHorizontal },
  { id: "audit", label: "Nhật ký hệ thống", icon: FileClock },
];

export function SettingsPage() {
  const { users, systemConfig, auditLogs } = useRole();
  const [activeTab, setActiveTab] = useState("users");

  const activeUsersCount = useMemo(
    () => users.filter((u) => u.status === "active").length,
    [users]
  );
  const lockedUsersCount = users.length - activeUsersCount;

  const todayAuditCount = useMemo(
    () => auditLogs.filter((log) => String(log.timestamp || "").startsWith("16/12/2026")).length,
    [auditLogs]
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header */}
      <section className="flex flex-col gap-1">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Quản trị hệ thống
        </h2>
        <p className="text-sm text-slate-600">
          Quản lý tài khoản nhân sự, phân quyền truy cập, chính sách tuyển sinh và nhật ký thao tác
        </p>
      </section>

      {/* 3 Quick Summary Cards */}
      <section
        aria-label="Thống kê nhanh quản trị hệ thống"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Nhân sự đang hoạt động
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]"
            >
              <UserCheck className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold leading-tight tracking-tight text-slate-900 tabular-nums">
              {activeUsersCount} / {users.length} tài khoản
            </span>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {lockedUsersCount > 0 ? `${lockedUsersCount} đã khóa` : "Đầy đủ quyền"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Ngưỡng duyệt học bổng Sales
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-[#0891B2]"
            >
              <Award className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold leading-tight tracking-tight text-[#0891B2] tabular-nums">
              {systemConfig.maxSalesScholarship}%
            </span>
            <span className="text-xs font-medium text-slate-500">
              Vượt trần cần phê duyệt
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Sự kiện hệ thống hôm nay
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-[#EC4899]"
            >
              <Activity className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold leading-tight tracking-tight text-[#EC4899] tabular-nums">
              {todayAuditCount} sự kiện
            </span>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Tổng {auditLogs.length} bản ghi lưu vết
            </span>
          </div>
        </div>
      </section>

      {/* 4 Admin Tabs */}
      <div
        role="tablist"
        aria-label="Phân hệ quản trị hệ thống"
        className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm"
      >
        {SETTINGS_TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isSelected = activeTab === tab.id;
          const badgeValue =
            tab.id === "users"
              ? users.length
              : tab.id === "audit"
                ? auditLogs.length
                : null;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.98] sm:flex-initial ${
                isSelected
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] font-semibold text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <TabIcon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{tab.label}</span>
              {badgeValue !== null && (
                <span
                  className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {badgeValue}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div role="tabpanel" aria-label={SETTINGS_TABS.find((t) => t.id === activeTab)?.label}>
        {activeTab === "users" && <UserManagementTab />}
        {activeTab === "permissions" && <PermissionsMatrixTab />}
        {activeTab === "policies" && <SystemPoliciesTab />}
        {activeTab === "audit" && <AuditLogTab />}
      </div>
    </div>
  );
}
