import {
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckSquare,
  Code2,
  Filter,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Shield,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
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
        <div className="flex min-h-16 items-center gap-3 border-b border-white/10 px-4 py-3 lg:h-16 lg:py-0">
          <div
            className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white"
            aria-hidden="true"
          >
            <Code2 className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[15px] font-bold leading-tight tracking-tight text-white">
              EduCRM
            </span>
            <span className="truncate text-[11px] font-medium text-slate-400">
              Đào tạo Lập trình Webapp
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu điều hướng"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-[0.97] lg:hidden"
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
                      `group flex min-h-11 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-[13.5px] font-medium leading-snug transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 lg:min-h-[38px] lg:px-2.5 lg:py-2 lg:text-[13px] ${
                        isActive
                          ? "border-blue-400/30 bg-blue-600/20 font-semibold text-white"
                          : "border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <IconComponent
                          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                            isActive ? "text-blue-400" : "text-slate-400 group-hover:text-slate-200"
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 truncate">{label}</span>
                        {item.showTaskBadge && (
                          <span
                            aria-label="Số việc chưa xong"
                            className={`inline-flex h-5 min-w-[22px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold text-white tabular-nums ${
                              pendingTasksCount === 0 ? "bg-green-600" : "bg-blue-600"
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

        <div className="border-t border-white/10 p-3">
          <div className="flex items-start gap-2 rounded-lg border border-slate-400/20 bg-slate-800/85 px-3 py-2.5">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" strokeWidth={1.75} aria-hidden="true" />
            <p className="text-[11.5px] leading-[1.45] text-slate-300">
              {activeRoleData.rbacNotice}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
