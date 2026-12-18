import { useEffect, useRef, useState } from "react";
import { ChevronDown, KeyRound, Menu, Plus, Search, Settings, User, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useRole } from "../../context/RoleContext";
import { NAV_ITEMS } from "../../data/mockDashboardData";

export function TopHeader({ isSidebarOpen, onOpenSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    currentRole,
    activeRoleData,
    currentUserProfile,
    searchQuery,
    setSearchQuery,
    openAddLeadModal,
    canAccess,
  } = useRole();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);
  const canCreateLead = canAccess(["sales", "manager", "admin"]);
  const isAdmin = currentRole === "admin";

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }
    const handleClickOutside = (event) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const currentNav = NAV_ITEMS.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  const pageTitle =
    pathname === "/profile"
      ? "Hồ sơ cá nhân & Bảo mật"
      : pathname === "/dashboard" || !currentNav
        ? activeRoleData.headerTitle
        : activeRoleData.navLabels?.[currentNav.id] || currentNav.defaultLabel;

  const handleMenuNavigate = (target) => {
    setIsMenuOpen(false);
    navigate(target);
  };

  return (
    <header
      className={`sticky top-0 flex flex-col gap-2.5 border-b border-slate-200 bg-white px-4 py-3 lg:min-h-16 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-4 lg:gap-y-2.5 lg:px-6 lg:py-2.5 xl:flex-nowrap ${
        isMenuOpen ? "z-[45]" : "z-20"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Mở menu điều hướng"
          aria-controls="app-sidebar"
          aria-expanded={isSidebarOpen}
          className="-ml-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-slate-900">
            {pageTitle}
          </h1>
          <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {activeRoleData.period}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:gap-2.5">
        <div className="relative w-full sm:flex-1 sm:basis-[220px] lg:w-[190px] lg:flex-none xl:w-[230px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="header-search-input" className="sr-only">
            Tìm tên hoặc số điện thoại học viên
          </label>
          <input
            id="header-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên, SĐT học viên..."
            autoComplete="off"
            className="h-9 w-full rounded-lg border border-slate-300 bg-white pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute top-1/2 right-1.5 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          )}
        </div>

        {canCreateLead && (
          <button
            type="button"
            onClick={openAddLeadModal}
            className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Thêm Lead mới</span>
          </button>
        )}

        <div ref={menuContainerRef} className="relative ml-auto sm:ml-0">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            aria-label="Mở menu tài khoản cá nhân"
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white pr-2.5 pl-1.5 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.98]"
          >
            {activeRoleData.avatarUrl ? (
              <img
                src={activeRoleData.avatarUrl}
                alt={`Ảnh đại diện của ${activeRoleData.userName}`}
                className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
              />
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-xs font-semibold text-white shadow-xs"
              >
                {activeRoleData.initials}
              </span>
            )}
            <span className="whitespace-nowrap text-xs font-medium text-slate-800">
              {activeRoleData.userName} [{activeRoleData.roleLabel}]
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                isMenuOpen ? "rotate-180 text-[#2563EB]" : "text-slate-400"
              }`}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>

          {isMenuOpen && (
            <div
              role="menu"
              aria-label="Tùy chọn tài khoản"
              className="absolute right-0 z-40 mt-2 w-64 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
            >
              <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <div className="truncate text-sm font-semibold text-slate-900">
                  {activeRoleData.userName}
                </div>
                <div className="truncate text-xs font-medium text-slate-500">
                  {currentUserProfile?.email || ""}
                </div>
                <div className="mt-1 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-[#2563EB]">
                  {activeRoleData.roleLabel}
                </div>
              </div>

              <div className="flex flex-col p-1.5">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuNavigate("/profile")}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <User className="h-4 w-4 text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Hồ sơ cá nhân</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuNavigate("/profile?tab=security")}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <KeyRound className="h-4 w-4 text-[#0891B2]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Bảo mật &amp; Đổi mật khẩu</span>
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleMenuNavigate("/settings")}
                    className="mt-1 flex w-full cursor-pointer items-center gap-2.5 rounded-lg border-t border-slate-100 px-3 pt-2.5 pb-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#EC4899] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                  >
                    <Settings className="h-4 w-4 text-[#EC4899]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Quản trị hệ thống</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
