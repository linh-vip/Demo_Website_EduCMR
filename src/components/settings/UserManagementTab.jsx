import { useEffect, useMemo, useState } from "react";
import {
  KeyRound,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Unlock,
  X,
} from "lucide-react";
import { normalizeVietnameseText, useRole } from "../../context/RoleContext";
import {
  ADMIN_ROLE_META,
  ADMIN_ROLE_OPTIONS,
  getAdminUserInitials,
} from "../../data/mockAdminData";
import { formatVnd } from "../../data/mockLeadsData";
import { UserFormModal } from "./UserFormModal";

function formatKpiCell(user) {
  if (user.roleKey === "admin" || user.kpiType === "system") {
    return "Toàn hệ thống";
  }
  if (user.kpiType === "sessions" || user.roleKey === "mentor") {
    return `${Number(user.monthlyKpiTarget || 0)} buổi / tháng`;
  }
  return formatVnd(user.monthlyKpiTarget || 0);
}

function ResetPasswordConfirmModal({ user, onClose, onConfirm }) {
  useEffect(() => {
    if (!user) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [user, onClose]);

  if (!user) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-pw-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-5"
    >
      <div className="animate-modal-in w-full max-w-[440px] rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600"
            >
              <KeyRound className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h3 id="reset-pw-modal-title" className="text-base font-semibold text-slate-900">
                Xác nhận đặt lại mật khẩu
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Hành động này sẽ được lưu vào Nhật ký hệ thống
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Hệ thống sẽ tạo mật khẩu tạm thời và gửi liên kết kích hoạt lại về email{" "}
            <span className="font-semibold text-slate-900">{user.email}</span> của nhân sự{" "}
            <span className="font-semibold text-slate-900">{user.fullName}</span>.
          </p>
          <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
            Nhân sự sẽ được yêu cầu đổi mật khẩu mới ngay trong lần đăng nhập kế tiếp.
          </p>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] sm:w-auto"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm(user.id);
                onClose();
              }}
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97] sm:w-auto"
            >
              <KeyRound className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Xác nhận đặt lại</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UserManagementTab() {
  const { users, saveUser, toggleUserLock, resetUserPassword } = useRole();
  const [searchText, setSearchText] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [resetTargetUser, setResetTargetUser] = useState(null);

  const filteredUsers = useMemo(() => {
    const query = normalizeVietnameseText(searchText.trim());
    const queryDigits = searchText.replace(/\D/g, "");

    return users.filter((user) => {
      if (roleFilter !== "all" && user.roleKey !== roleFilter) {
        return false;
      }
      if (statusFilter !== "all" && user.status !== statusFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = normalizeVietnameseText(
        `${user.fullName} ${user.email} ${user.phone} ${user.campus} ${user.team}`
      );
      const phoneDigits = (user.phone || "").replace(/\D/g, "");
      return (
        haystack.includes(query) ||
        (queryDigits.length > 0 && phoneDigits.includes(queryDigits))
      );
    });
  }, [users, searchText, roleFilter, statusFilter]);

  const hasFilters =
    searchText.trim() !== "" || roleFilter !== "all" || statusFilter !== "all";

  const handleResetFilters = () => {
    setSearchText("");
    setRoleFilter("all");
    setStatusFilter("all");
  };

  const handleOpenCreate = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Filter & Primary Action Bar */}
      <section
        aria-label="Tìm kiếm và lọc tài khoản nhân sự"
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative sm:col-span-2 lg:col-span-5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <label htmlFor="admin-users-search" className="sr-only">
                Tìm kiếm nhân sự theo tên, email hoặc số điện thoại
              </label>
              <input
                id="admin-users-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm theo họ tên, email, SĐT hoặc cơ sở..."
                autoComplete="off"
                className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20"
              />
            </div>

            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 lg:col-span-4">
              <label
                htmlFor="admin-users-role-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Vai trò
              </label>
              <select
                id="admin-users-role-filter"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
              >
                <option value="all">Tất cả vai trò</option>
                {ADMIN_ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition-colors focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20 lg:col-span-3">
              <label
                htmlFor="admin-users-status-filter"
                className="whitespace-nowrap text-xs font-medium text-slate-500"
              >
                Trạng thái
              </label>
              <select
                id="admin-users-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="min-w-0 flex-1 cursor-pointer border-none bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
              >
                <option value="all">Tất cả</option>
                <option value="active">Đang hoạt động</option>
                <option value="locked">Đã khóa</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.97]"
            >
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Thêm nhân sự</span>
            </button>
          </div>
        </div>
      </section>

      {/* Users Table */}
      {filteredUsers.length === 0 ? (
        <section className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
          <Search className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-base font-semibold text-slate-800">
            Không tìm thấy tài khoản nhân sự phù hợp
          </p>
          <p className="mb-1.5 text-sm text-slate-600">
            Thử điều chỉnh từ khóa tìm kiếm hoặc bộ lọc vai trò, trạng thái.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </section>
      ) : (
        <section
          aria-label="Danh sách tài khoản nhân sự"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
            <div>
              <h3 className="text-base font-semibold text-slate-800">
                Danh sách tài khoản nhân sự
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                Đang hiển thị {filteredUsers.length} / {users.length} tài khoản • Mọi thay đổi đều được lưu vết tự động
              </p>
            </div>
          </div>

          <div className="w-full md:overflow-x-auto">
            <table className="block w-full text-left md:table md:border-collapse">
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Nhân sự &amp; Liên hệ
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Vai trò
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Cơ sở / Nhóm
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    KPI tháng
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500"
                  >
                    Trạng thái
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-5 py-3 text-right text-xs font-medium text-slate-500"
                  >
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody className="flex flex-col gap-3 p-4 md:table-row-group md:p-0">
                {filteredUsers.map((user) => {
                  const roleMeta = ADMIN_ROLE_META[user.roleKey] || ADMIN_ROLE_META.sales;
                  const isActive = user.status === "active";
                  const initials = getAdminUserInitials(user.fullName);

                  return (
                    <tr
                      key={user.id}
                      className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-slate-50"
                    >
                      {/* Avatar + Name & Email */}
                      <td className="block md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white shadow-xs ${
                              isActive
                                ? "bg-gradient-to-br from-[#2563EB] to-[#06B6D4]"
                                : "bg-slate-400"
                            }`}
                          >
                            {initials}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-slate-900">
                                {user.fullName}
                              </span>
                              {user.isCurrentAdmin && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                                  <ShieldCheck className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                                  Đang đăng nhập
                                </span>
                              )}
                            </div>
                            <p className="truncate text-xs font-medium text-slate-500">
                              {user.email}
                            </p>
                            <p className="text-xs font-medium text-slate-400 tabular-nums">
                              {user.phone}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Vai trò
                        </span>
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${roleMeta.badgeClass}`}
                        >
                          {roleMeta.label}
                        </span>
                      </td>

                      {/* Campus / Team */}
                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Cơ sở / Nhóm
                        </span>
                        <div className="text-right md:text-left">
                          <div className="text-sm font-medium text-slate-800">{user.campus}</div>
                          <div className="text-xs font-medium text-slate-500">{user.team}</div>
                        </div>
                      </td>

                      {/* KPI Target */}
                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          KPI tháng
                        </span>
                        <span className="text-sm font-semibold text-slate-900 tabular-nums">
                          {formatKpiCell(user)}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="flex items-center justify-between gap-2 md:table-cell md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:align-middle">
                        <span className="text-xs font-medium text-slate-500 md:hidden">
                          Trạng thái
                        </span>
                        <div className="flex flex-col items-end gap-0.5 md:items-start">
                          <span
                            className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                              isActive
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-slate-300 bg-slate-100 text-slate-600"
                            }`}
                          >
                            {isActive ? "Đang hoạt động" : "Đã khóa"}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                            Đăng nhập: {user.lastLoginAt}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="block border-t border-slate-100 pt-2.5 md:table-cell md:whitespace-nowrap md:border-t-0 md:border-b md:border-slate-200 md:px-5 md:py-3.5 md:text-right md:align-middle">
                        <div className="flex flex-wrap items-center justify-end gap-1.5 md:inline-flex md:flex-nowrap">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(user)}
                            className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                          >
                            <Pencil className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span>Chỉnh sửa</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setResetTargetUser(user)}
                            title="Đặt lại mật khẩu"
                            aria-label="Đặt lại mật khẩu"
                            className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97]"
                          >
                            <KeyRound className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span>Đặt lại MK</span>
                          </button>

                          <button
                            type="button"
                            disabled={Boolean(user.isCurrentAdmin)}
                            title={
                              user.isCurrentAdmin
                                ? "Không thể tự khóa tài khoản Quản trị viên đang đăng nhập"
                                : isActive
                                  ? "Khóa tài khoản này"
                                  : "Mở khóa tài khoản này"
                            }
                            onClick={() => toggleUserLock(user.id)}
                            className={`inline-flex h-9 enabled:cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 ${
                              isActive
                                ? "border-pink-200 bg-pink-50/70 text-[#EC4899] hover:bg-pink-50"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70"
                            }`}
                          >
                            {isActive ? (
                              <>
                                <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                <span>Khóa</span>
                              </>
                            ) : (
                              <>
                                <Unlock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                <span>Mở khóa</span>
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <UserFormModal
        isOpen={isFormOpen}
        editingUser={editingUser}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
        onSave={saveUser}
      />

      <ResetPasswordConfirmModal
        user={resetTargetUser}
        onClose={() => setResetTargetUser(null)}
        onConfirm={resetUserPassword}
      />
    </div>
  );
}
