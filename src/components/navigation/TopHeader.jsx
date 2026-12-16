import { Menu, Plus, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useRole } from "../../context/RoleContext";
import { NAV_ITEMS, ROLE_OPTIONS } from "../../data/mockDashboardData";

export function TopHeader({ isSidebarOpen, onOpenSidebar }) {
  const { pathname } = useLocation();
  const {
    currentRole,
    activeRoleData,
    searchQuery,
    setSearchQuery,
    switchRole,
    openAddLeadModal,
  } = useRole();

  const currentNav = NAV_ITEMS.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  const pageTitle =
    pathname === "/dashboard" || !currentNav
      ? activeRoleData.headerTitle
      : activeRoleData.navLabels?.[currentNav.id] || currentNav.defaultLabel;

  return (
    <header className="sticky top-0 z-20 flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:min-h-16 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-4 lg:px-6 lg:py-2.5 xl:h-16 xl:flex-nowrap xl:py-0">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Mở menu điều hướng"
          aria-controls="app-sidebar"
          aria-expanded={isSidebarOpen}
          className="-ml-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.97] lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h1 className="text-base font-bold leading-tight tracking-tight text-slate-900 lg:text-lg">
            {pageTitle}
          </h1>
          <span className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-600 lg:text-xs">
            {activeRoleData.period}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:gap-2.5">
        <div className="relative w-full sm:flex-1 sm:basis-[220px] lg:w-[200px] lg:flex-none xl:w-[220px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500 lg:left-2.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="header-search-input" className="sr-only">
            Tìm tên hoặc số điện thoại học viên
          </label>
          <input
            id="header-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên, SĐT học viên..."
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 transition-colors duration-150 hover:border-slate-300 focus:border-[#06B6D4] focus:ring-[#06B6D4]/20 focus-visible:border-[#06B6D4] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#06B6D4]/20 lg:h-9 lg:pl-8 lg:text-[13px]"
          />
        </div>

        <button
          type="button"
          onClick={openAddLeadModal}
          className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] px-4 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-500/20 transition-all duration-150 hover:from-[#1D4ED8] hover:to-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto lg:h-9 lg:min-h-9 lg:text-[13px]"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Thêm Lead mới</span>
        </button>

        <div className="flex h-11 flex-1 basis-[160px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 pr-2 pl-2.5 sm:flex-none lg:h-9">
          <label
            htmlFor="account-role-select"
            className="whitespace-nowrap text-[11.5px] font-semibold text-slate-500"
          >
            Vai trò:
          </label>
          <select
            id="account-role-select"
            value={currentRole}
            onChange={(e) => switchRole(e.target.value)}
            aria-label="Chuyển đổi vai trò tài khoản"
            className="w-full cursor-pointer border-none bg-transparent pr-1 text-[13px] font-semibold text-slate-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto lg:text-[12.5px]"
          >
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div
          title="Tài khoản đang làm việc"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white pr-3 pl-2 lg:h-9"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-[10.5px] font-bold text-white shadow-xs lg:h-6 lg:w-6"
          >
            {activeRoleData.initials}
          </span>
          <span className="whitespace-nowrap text-[12.5px] font-semibold text-slate-900">
            {activeRoleData.userName} [{activeRoleData.roleLabel}]
          </span>
        </div>
      </div>
    </header>
  );
}
