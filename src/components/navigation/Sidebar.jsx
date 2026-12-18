import {
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckSquare,
  Filter,
  GraduationCap,
  LayoutDashboard,
  Settings,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { BrandLogo } from "../common/BrandLogo";
import { useRole } from "../../context/RoleContext";
import { NAV_ITEMS, ROLE_OPTIONS } from "../../data/mockDashboardData";

const ICON_MAP = {
  LayoutDashboard,
  CheckSquare,
  Users,
  Filter,
  CalendarCheck2,
  GraduationCap,
  BookOpen,
  BarChart3,
  Settings,
};

export function Sidebar({ isOpen, onClose }) {
  const { currentRole, activeRoleData, pendingTasksCount, switchRole, canAccess } = useRole();

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (item.id === "settings") {
      return currentRole === "admin";
    }
    if (item.id === "reports") {
      return currentRole === "manager" || currentRole === "admin";
    }
    return canAccess(item.allowedRoles);
  });

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="app-sidebar"
        aria-label="Điều hướng chính"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(280px,84vw)] flex-col border-r border-white/10 bg-[#0F172A] text-slate-300 transition-transform duration-200 ease-out lg:z-30 lg:w-[240px] lg:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full invisible lg:visible"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 px-4">
          <BrandLogo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu điều hướng"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] lg:hidden"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 lg:px-3 lg:py-4" aria-label="Menu chức năng">
          <ul className="flex flex-col gap-1">
            {visibleItems.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || LayoutDashboard;
              const label = activeRoleData.navLabels?.[item.id] || item.defaultLabel;

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group flex min-h-10 items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                        isActive
                          ? "border-[#06B6D4]/40 bg-gradient-to-r from-[#2563EB]/25 to-[#06B6D4]/15 font-semibold text-white"
                          : "border-transparent font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <IconComponent
                          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                            isActive ? "text-[#38BDF8]" : "text-slate-400 group-hover:text-slate-200"
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 truncate">{label}</span>
                        {item.showTaskBadge && (
                          <span
                            aria-label="Số việc chưa xong"
                            className={`inline-flex h-5 min-w-[22px] items-center justify-center rounded-full px-1.5 text-xs font-medium text-white tabular-nums ${
                              pendingTasksCount === 0 ? "bg-emerald-600" : "bg-[#EC4899]"
                            }`}
                          >
                            {pendingTasksCount}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-2.5 border-t border-slate-800/80 p-3">
          <div className="rounded-xl border border-slate-700/70 bg-slate-800/80 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                <TrendingUp className="h-3.5 w-3.5 text-[#38BDF8]" strokeWidth={2} aria-hidden="true" />
                KPI Tháng 12
              </span>
              <span className="text-xs font-semibold text-[#38BDF8] tabular-nums">
                {activeRoleData.kpi?.revenueProgress ?? 84}%
              </span>
            </div>
            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-700/80"
              role="progressbar"
              aria-valuenow={activeRoleData.kpi?.revenueProgress ?? 84}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ KPI tháng 12"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#EC4899] transition-all duration-300"
                style={{ width: `${Math.min(100, activeRoleData.kpi?.revenueProgress ?? 84)}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1 pt-1">
            <label
              htmlFor="account-role-select"
              className="text-[11px] font-medium text-slate-400"
            >
              Vai trò
            </label>
            <select
              id="account-role-select"
              value={currentRole}
              onChange={(e) => switchRole(e.target.value)}
              aria-label="Chuyển đổi vai trò tài khoản"
              className="h-9 w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-800/90 px-3 text-xs font-medium text-slate-100 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
            >
              {ROLE_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-slate-900 text-slate-100"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <p className="px-0.5 text-[11px] font-medium text-slate-400">
            EduCRM &bull; Hệ thống Quản lý Đào tạo
          </p>
        </div>
      </aside>
    </>
  );
}
