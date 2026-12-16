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
import { NAV_ITEMS } from "../../data/mockDashboardData";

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
  const { activeRoleData, pendingTasksCount, canAccess } = useRole();

  const visibleItems = NAV_ITEMS.filter((item) => canAccess(item.allowedRoles));

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/55 backdrop-blur-[2px] lg:hidden"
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
                      `group flex min-h-11 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-[13.5px] font-medium leading-snug transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] lg:min-h-[38px] lg:px-2.5 lg:py-2 lg:text-[13px] ${
                        isActive
                          ? "border-[#06B6D4]/40 bg-gradient-to-r from-[#2563EB]/25 to-[#06B6D4]/15 font-semibold text-white"
                          : "border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white"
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
                            className={`inline-flex h-5 min-w-[22px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold text-white tabular-nums ${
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

        <div className="border-t border-slate-800/80 p-3">
          <div className="rounded-lg border border-slate-700/70 bg-slate-800/80 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-200">
                <TrendingUp className="h-3.5 w-3.5 text-[#38BDF8]" strokeWidth={2} aria-hidden="true" />
                KPI Tháng 12
              </span>
              <span className="text-[11.5px] font-bold text-[#38BDF8] tabular-nums">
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
            <p className="mt-2 text-[10.5px] font-medium text-slate-400">
              EduCRM • Hệ thống Quản lý Đào tạo
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
